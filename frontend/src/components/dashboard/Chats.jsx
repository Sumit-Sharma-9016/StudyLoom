import { useState, useEffect, useContext, useRef } from 'react';
import EmojiPicker from 'emoji-picker-react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppProvider';
import api from '../../../api';
import AddMember from './AddMember';
import { socket } from '../../socket';

const Chats = ({ selectedGroup }) => {
  const [showPicker, setShowPicker] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [showAddMember, setShowAddMember] = useState(false); 
  const { user, setSelectedGroup, setCurrentSession } = useContext(AppContext);
  const navigate = useNavigate();
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!selectedGroup) return;

    const fetchMessages = async () => {
      try {
        const res = await api.get(`/messages/${selectedGroup._id}`);
        setMessages(res.data.messages);
        socket.emit('joinGroup', selectedGroup._id);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    fetchMessages();

    return () => {
      socket.emit('leaveGroup', selectedGroup._id);
    };
  }, [selectedGroup]);

 useEffect(() => {
    socket.on('newMessage', (newMsg) => {
      if (newMsg.groupId === selectedGroup?._id) {
        setMessages((prev) => {
          const alreadyExists = prev.some(msg => msg._id === newMsg._id);
          if (!alreadyExists) {
            return [...prev, newMsg];
          }
          return prev;
        });
      }
    });

    return () => socket.off('newMessage');
  }, [selectedGroup]);


  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleEmojiClick = (emojiData) => {
    setMessage((prev) => prev + emojiData.emoji);
  };

  const handleSendMessage = async () => {
  if (!message.trim() || !selectedGroup) return;

  try {
      const res = await api.post('/messages/send', {
        groupId: selectedGroup._id,
        content: message,
      });

      const fullMessage = {
        ...res.data.message,
        groupId: selectedGroup._id,
      };

      socket.emit('sendMessage', fullMessage);
      setMessages((prev) => [...prev, fullMessage]);
      setMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleStartSession = async (group) => {
    console.log('start session clicked');
    try {
      setSelectedGroup(group);
      localStorage.setItem('selectedGroup', JSON.stringify(group));

      const res = await api.post(`/sessions/${group._id}`, {}, { withCredentials: true });

      setCurrentSession(res.data.session);

      navigate("/study-dashboard");
    } catch (error) {
      console.error("Failed to start session:", error);
    }
  };



  if (!selectedGroup) {
    return (
      <div className="w-[70%] h-screen flex items-center justify-center text-gray-400 bg-black">
        Select a group to view messages
      </div>
    );
  }

  return (
    <div className="w-[70%] h-screen flex flex-col text-[#E0E0E0] bg-black">
      {/* Header */}
      <div className="w-full h-13 bg-[#252525] flex items-center justify-between px-4">
        <div className="w-[50%] flex gap-5 overflow-hidden">
          <div className="h-10 w-10 rounded-full overflow-hidden">
            <img
              className="object-cover h-full w-full"
              src={selectedGroup.icon || 'https://cdn-icons-png.flaticon.com/512/40/40515.png'}
              alt="group"
            />
          </div>
          <div className="text-[1rem] w-[80%] overflow-hidden">
            <h1 className="font-semibold truncate">{selectedGroup.name}</h1>
            <p className="text-[0.8rem] font-light truncate">{selectedGroup.description}</p>
          </div>
        </div>
        <div className="flex gap-5 items-center">
          <i
            id="add-member"
            onClick={() => setShowAddMember(true)}
            className="fa-solid fa-user-plus cursor-pointer text-[1.2rem] text-[#B0B0B0]"
          ></i>
          {selectedGroup.type === "group" && (
            <button
              onClick={() => handleStartSession(selectedGroup)}
              className="h-10 w-30 bg-[#303030] hover:bg-[#353535] rounded-md cursor-pointer"
            >
              Start Session
            </button>
          )}

        </div>
      </div>

      {/* Messages */}
      <div onClick={() => setShowPicker(false)} className="flex-grow h-full overflow-auto p-4 space-y-2 scrollable-container">
        {messages.map((msg) => {
          const isMe = msg.senderId?._id === user._id;
          return (
            <div
              key={msg._id}
              className={`px-4 py-2 rounded-xl text-sm break-words w-fit max-w-[60%] ${
                isMe ? 'bg-[#404040] self-end ml-auto text-right' : 'bg-[#2f2f2f]'
              }`}
            >
              <p className="font-semibold text-yellow-300">
                {isMe ? 'You' : msg.senderId?.username || 'User'}
              </p>
              <p>{msg.content}</p>
              <span className="text-[10px] text-gray-400">
                {new Date(msg.createdAt).toLocaleTimeString()}
              </span>
            </div>
          );
        })}
        <div ref={bottomRef}></div>
      </div>

      {/* Footer */}
      <div className="relative h-13 bg-[#252525] flex gap-4 items-center justify-between px-4">
        <i
          onClick={() => setShowPicker((prev) => !prev)}
          className="fa-regular fa-face-smile cursor-pointer text-[#B0B0B0] text-[1.4rem]"
        ></i>

        <input id="file-input" hidden type="file" />
        <label htmlFor="file-input">
          <i className="fa-solid fa-paperclip cursor-pointer text-[1.4rem] text-[#B0B0B0]"></i>
        </label>

        {showPicker && (
          <div className="absolute bottom-14 left-0.5 z-10">
            <EmojiPicker onEmojiClick={handleEmojiClick} theme="dark" />
          </div>
        )}

        <input
          className="h-full w-full outline-none text-[1.1rem] font-light bg-transparent"
          spellCheck={false}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          type="text"
          placeholder="Type a message..."
        />

        <i
          onClick={handleSendMessage}
          className="fa-regular fa-paper-plane cursor-pointer text-[1.4rem] text-[#B0B0B0]"
        ></i>
      </div>

      {/* Add Member Modal */}
      {showAddMember && (
        <AddMember
          groupId={selectedGroup._id}
          onClose={() => setShowAddMember(false)}
        />
      )}
    </div>
  );
};

export default Chats;
