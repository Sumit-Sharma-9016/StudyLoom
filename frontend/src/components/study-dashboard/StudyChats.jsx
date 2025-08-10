import { useState, useEffect, useContext, useRef } from 'react';
import { AppContext } from '../../context/AppProvider';

const StudyChats = ({ socket }) => {
  const { user, selectedGroup } = useContext(AppContext);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!socket || !selectedGroup?._id) return;

    socket.emit('joinGroup', selectedGroup._id);

    socket.on('newMessage', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off('newMessage');
    };
  }, [socket, selectedGroup]);

  const sendMessage = () => {
    if (!input.trim() || !user) return;

    const newMsg = {
      sender: user.username,
      message: input.trim(),
      groupId: selectedGroup._id
    };

    socket.emit('sendMessage', newMsg);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <div className='w-full h-full bg-[#212121] rounded-sm'>
      <div className="header p-2 h-[6%] w-full text-[1.3rem] text-[#B0B0B0] border-b border-[#303030] flex items-center justify-center text-center">
        Chats
      </div>

      <div className="chats h-[86%] p-3 overflow-auto scrollable-container">
        {messages.map((msg, index) => (
          <div key={index} className="chat min-h-7 h-fit w-full">
            <p className='text-[#B0B0B0] font-light'>
              <span className="font-medium text-[#999]">{msg.sender}:</span> {msg.message}
            </p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input h-[8%] flex items-center">
        <input
          type="text"
          className='h-full w-full outline-none p-4 border-t border-[#303030] bg-transparent text-[#E0E0E0]'
          placeholder='type here...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <i
          className="fa-regular fa-paper-plane p-5 text-[1.2rem] text-[#E0E0E0] cursor-pointer"
          onClick={sendMessage}
        ></i>
      </div>
    </div>
  );
};

export default StudyChats;
