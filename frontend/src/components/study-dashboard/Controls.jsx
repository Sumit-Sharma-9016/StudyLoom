import React, { useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppProvider';
import api from '../../../api';
import { toast } from 'react-toastify';
import YouTubeModal from './YoutubeModal';

const Controls = ({ chatbot, setChatbot, socket }) => {
    const navigate = useNavigate();
    const {
        user,
        currentSession,
        setCurrentSession,
        selectedGroup,
        setSelectedGroup
    } = useContext(AppContext);
    const [micOn, setMicOn] = useState(false); 
    const [speakerOn, setSpeakerOn] = useState(false);
    const localStreamRef = useRef(null);

    React.useEffect(() => {
    navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
        localStreamRef.current = stream;

        stream.getAudioTracks().forEach(track => track.enabled = false);
    });
    }, []);

    const toggleMic = () => {
    if (!localStreamRef.current) return;

    const enabled = !micOn;
    setMicOn(enabled);

    localStreamRef.current.getAudioTracks().forEach(track => {
        track.enabled = enabled;
    });
    };

    const toggleSpeaker = () => {
    setSpeakerOn(prev => {
        const updated = !prev;
        document.querySelectorAll('audio').forEach(audio => {
        audio.muted = !updated;
        });
        return updated;
    });
    };

    const handleExit = async () => {
    try {
      if (!currentSession || !selectedGroup || !user) return;

      await api.post(`/sessions/${selectedGroup._id}/leave`);

      socket.emit('leaveStudySession', selectedGroup._id);

      setCurrentSession(null);
      setSelectedGroup(null);
      toast.success('Exited session');

      navigate('/dashboard');
    } catch (err) {
      console.error("Exit failed", err);
      toast.error("Failed to exit session");
    }
    };

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [youtubeUrl, setYoutubeUrl] = useState("");

    const handlePlayVideo = () => {
    const match = youtubeUrl.match(
        /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([a-zA-Z0-9_-]{11})/
    );

    if (!match) return alert("Invalid YouTube URL");

    const videoId = match[1];

    socket.emit("play-video", {
        groupId: selectedGroup._id,
        videoId,
    });

    setYoutubeUrl("");  
    setIsModalOpen(false); 
    };

    return (
    <>
        <YouTubeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPlay={handlePlayVideo}
        url={youtubeUrl}
        setUrl={setYoutubeUrl}
        />
        <div className='h-[10%] w-full bg-[#212121] rounded-sm flex items-center px-4'>
        <div className="people w-[33%] flex h-full items-center gap-2 overflow-x-auto">
            {currentSession?.participants?.map((user) => (
            <div key={user._id} className='h-10 w-fit'>
                <div className='h-8 w-8 bg-[#313131] flex items-center justify-center rounded-full m-auto'>
                <i className="fa-solid fa-user text-[#B0B0B0] text-[1.1rem]"></i>
                </div>
                <p className='text-[0.8rem] text-[#B0B0B0] text-center'>{user.username}</p>
            </div>
            ))}
        </div>

        <div className="features w-[34%] flex justify-center gap-4">
            <div onClick={() => setIsModalOpen(true)} className='h-10 w-12 bg-[#313131] flex items-center justify-center rounded-lg cursor-pointer'>
            <i className="fa-brands fa-youtube text-[#B0B0B0] text-[1.2rem]"></i>
            </div>
            <div onClick={handleExit} className='h-10 w-15 bg-[#b61a1a] hover:bg-red-600 flex cursor-pointer items-center justify-center rounded-lg'>
            <i className="fa-solid fa-arrow-right-from-bracket text-[#B0B0B0] text-[1.2rem]"></i>
            </div>
        </div>

        <div className="right w-[33%] flex gap-3 justify-end">
            <div onClick={toggleMic} className='h-10 w-10 bg-[#313131] flex items-center justify-center rounded-lg cursor-pointer'>
            <i className={`fa-solid ${micOn ? "fa-microphone" : "fa-microphone-slash"} text-[#B0B0B0] text-[1.2rem]`}></i>
            </div>

            <div onClick={toggleSpeaker} className='h-10 w-10 bg-[#313131] flex items-center justify-center rounded-lg cursor-pointer'>
            <i className={`fa-solid ${speakerOn ? "fa-volume-high" : "fa-volume-xmark"} text-[#B0B0B0] text-[1.2rem]`}></i>
            </div>

            <div onClick={() => setChatbot((prev) => !prev)} className='h-10 w-20 bg-[#313131] hover:bg-[#404040] cursor-pointer select-none flex items-center justify-center rounded-lg'>
            <button className=" text-[#B0B0B0]">{!chatbot ? 'Ask AI' : 'Close'}</button>
            </div>
        </div>
        </div>
    </>
  );
};

export default Controls;
