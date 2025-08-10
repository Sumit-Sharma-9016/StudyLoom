import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.route.js';
import userRoutes from './routes/user.route.js';
import groupRoutes from './routes/group.route.js';
import messageRoutes from './routes/message.route.js';
import sessionRoutes from './routes/session.route.js';
import searchRoutes from './routes/search.routes.js';
import connectDB from './config/mongodb.config.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import StudySession from './models/session.model.js';

dotenv.config();
connectDB();

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/group', groupRoutes);
app.use('/api/messages', messageRoutes);
app.use("/api/search", searchRoutes);
app.use('/api/sessions', sessionRoutes);


const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    credentials: true
  }
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('joinGroup', (groupId) => {
    socket.join(groupId);
    console.log(`Socket ${socket.id} joined group ${groupId}`);
  });

  socket.on('sendMessage', (data) => {
    io.to(data.groupId).emit('newMessage', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });

  socket.on('joinStudySession', async (groupId) => {
    try {
      const id = typeof groupId === 'object' ? groupId.groupId : groupId;
      socket.join(id);
      console.log(`User joined study session ${id}`);
      const session = await StudySession.findOne({ groupId: id, isActive: true }).populate('participants', 'username');
      io.to(id).emit('sessionUpdated', session);
    } catch (error) {
      console.error('Error in joinStudySession:', error);
    }
  });


  socket.on('leaveStudySession', async (groupId) => {
    try {
      const id = typeof groupId === 'object' ? groupId.groupId : groupId;
      socket.leave(id);
      console.log(`User left study session ${id}`);
      const session = await StudySession.findOne({ groupId: id, isActive: true }).populate('participants', 'username');
      io.to(id).emit('sessionUpdated', session);
    } catch (error) {
      console.error('Error in leaveStudySession:', error);
    }
  });


  // WebRTC
  socket.on('ready-for-call', (groupId) => {
    socket.join(groupId);
    socket.to(groupId).emit('user-joined', { userId: socket.id, socketId: socket.id });
  });

  socket.on('call-user', ({ to, signal }) => {
    io.to(to).emit('receive-call', { signal, from: socket.id });
  });

  socket.on('answer-call', ({ to, signal }) => {
    io.to(to).emit('call-answered', { signal, from: socket.id });
  });

  socket.on('ice-candidate', ({ to, candidate }) => {
    io.to(to).emit('ice-candidate', { from: socket.id, candidate });
  });

  socket.on('play-video', ({ groupId, videoId }) => {
      console.log(`Playing video in group ${groupId}: ${videoId}`);
      io.to(groupId).emit('video-played', { videoId });
  });


});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
