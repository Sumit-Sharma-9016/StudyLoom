import { useEffect, useState, useContext } from 'react';
import Screen from '../components/study-dashboard/Screen';
import Controls from '../components/study-dashboard/Controls';
import StudyChats from '../components/study-dashboard/StudyChats';
import Chatbot from '../components/study-dashboard/Chatbot';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppProvider';
import api from '../../api';
import { createPeer, addPeer } from '../../webrtc.utils.js';
import { socket } from '../socket.js';

const StudyDashboard = () => {
  const [chatbot, setChatbot] = useState(false);
  const [loading, setLoading] = useState(true);
  const {
    selectedGroup,
    setCurrentSession,
    currentSession,
    localStream,
    setLocalStream,
    peers,
    setPeers
  } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentSession) {
      navigate('/dashboard');
    }
  }, [currentSession, navigate]);

  if (!currentSession) return null;

  useEffect(() => {
    const initSession = async () => {
      if (!selectedGroup?._id) {
        navigate('/dashboard');
        return;
      }

      try {
        const res = await api.post(`/sessions/${selectedGroup._id}`);
        const session = res.data.session;

        setCurrentSession(session);

        socket.emit('joinStudySession', { groupId: selectedGroup._id, userId: session.userId });
      } catch (err) {
        console.error('Error joining session:', err.message);
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    initSession();

    return () => {
      if (selectedGroup?._id) {
        socket.emit('leaveStudySession', selectedGroup._id);
      }
    };
  }, [selectedGroup]);

  useEffect(() => {
    const startVoice = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setLocalStream(stream);
        socket.emit('ready-for-call', { groupId: selectedGroup._id });
      } catch (error) {
        console.error('Mic access denied or error:', error);
      }
    };

    if (selectedGroup?._id) startVoice();
  }, [selectedGroup]);

  useEffect(() => {
    socket.on('user-ready', (socketId) => {
      if (!peers[socketId]) {
        const peer = createPeer(socketId, socket, localStream);
        setPeers((prev) => ({ ...prev, [socketId]: peer }));
      }
    });

    socket.on('receive-call', ({ signal, from }) => {
      const peer = addPeer(signal, from, socket, localStream);
      setPeers((prev) => ({ ...prev, [from]: peer }));
    });

    socket.on('call-accepted', ({ from, signal }) => {
      peers[from]?.signal(signal);
    });

    socket.on('ice-candidate', ({ from, candidate }) => {
      peers[from]?.addIceCandidate(new RTCIceCandidate(candidate));
    });

    return () => {
      socket.off('user-ready');
      socket.off('receive-call');
      socket.off('call-accepted');
      socket.off('ice-candidate');
    };
  }, [socket, localStream, peers]);

  if (loading) return <div className="text-center mt-10 text-xl">Joining session...</div>;

  return (
    <div className='h-screen w-full flex select-none'>
      <div className="main flex flex-col gap-3 h-full w-[70%] p-3">
        <Screen socket={socket} />
        <Controls setChatbot={setChatbot} chatbot={chatbot} socket={socket} />
      </div>
      <div className="right w-[30%] p-3 pl-0">
        <StudyChats socket={socket} />
      </div>
      <Chatbot setChatbot={setChatbot} chatbot={chatbot} />
    </div>
  );
};

export default StudyDashboard;
