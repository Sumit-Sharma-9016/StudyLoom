import { useState, useRef } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyCVY2nKgNQnYqWBlLNMVdVch_Xmu1xGKIs";
const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const Chatbot = ({ chatbot, setChatbot }) => {
  const [messages, setMessages] = useState([
    { text: "Hii there👋<br/>How can I help you today?", type: "incoming" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatBoxRef = useRef(null);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, type: "outgoing" }]);
    setInput("");
    setLoading(true);

    try {
      const result = await model.generateContent(userMessage);
      const response = await result.response;
      const text = cleanText(response.text());

      setMessages(prev => [...prev, { text, type: "incoming" }]);
    } catch (err) {
      setMessages(prev => [...prev, { text: "Error: Unable to fetch response.", type: "incoming" }]);
    }

    setLoading(false);
    setTimeout(() => {
      chatBoxRef.current?.scrollTo({ top: chatBoxRef.current.scrollHeight, behavior: 'smooth' });
    }, 100);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  const cleanText = (text) => {
    return text
      .replace(/######\s+(.*)/g, '<h6>$1</h6>')
      .replace(/#####\s+(.*)/g, '<h5>$1</h5>')
      .replace(/####\s+(.*)/g, '<h4>$1</h4>')
      .replace(/###\s+(.*)/g, '<h3>$1</h3>')
      .replace(/##\s+(.*)/g, '<h2>$1</h2>')
      .replace(/#\s+(.*)/g, '<h1>$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
      .replace(/__(.*?)__/g, '<b>$1</b>')
      .replace(/\*(.*?)\*/g, '<i>$1</i>')
      .replace(/_(.*?)_/g, '<i>$1</i>')
      .replace(/~~(.*?)~~/g, '<del>$1</del>')
      .replace(/`(.*?)`/g, '<code>$1</code>')
      .replace(/^>\s+(.*)/gm, '<blockquote>$1</blockquote>')
      .replace(/^\s*[-*+]\s+(.*)/gm, '<ul><li>$1</li></ul>')
      .replace(/^\s*\d+\.\s+(.*)/gm, '<ol><li>$1</li></ol>')
      .replace(/^---$/gm, '<hr>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\n/g, '<br>');
  };

  return (
    <div className={`absolute ${!chatbot ? 'hidden' : ''} search-box px-2 bg-[#212121] h-[96%] w-[29%] flex flex-col items-center top-3 right-[1%] rounded-sm shadow-black drop-shadow-2xl`}>
      <div className="header p-2 h-[6%] w-full text-[1.3rem] text-[#B0B0B0] border-b border-[#303030] flex items-center justify-center">Chatbot</div>
        <ul ref={chatBoxRef} className="chat-box ai-chats flex-grow h-screen w-full overflow-y-auto  scrollable-container">
        {messages.map((msg, index) => (
            <li key={index} className={msg.type} dangerouslySetInnerHTML={{ __html: `<p>${msg.text}</p>` }}></li>
        ))}
        </ul>
      <div className="chat-input h-[8%] bg-[#121212] flex items-center w-full rounded-sm">
        <input
          type="text"
          spellCheck={false}
          className='input h-full w-full outline-none p-4 pr-2 border-t border-[#303030]'
          placeholder='Type here...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <i onClick={handleSend} className="fa-regular fa-paper-plane p-5 text-[1.2rem] text-[#E0E0E0] cursor-pointer"></i>
      </div>
    </div>
  );
};

export default Chatbot;
