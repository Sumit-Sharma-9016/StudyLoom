const YouTubeModal = ({ isOpen, onClose, onPlay, url, setUrl }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-transparent backdrop-blur-xs flex items-center justify-center z-50">
      <div className="bg-[#1C1C1C] w-[90%] max-w-md rounded-lg shadow-lg p-6 border border-[#303030]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[#E0E0E0] text-xl font-medium">Enter YouTube Link</h2>
          <button onClick={onClose} className="text-[#B0B0B0] hover:text-white text-3xl">&times;</button>
        </div>
        <input
          type="text"
          className="w-full p-3 rounded bg-[#2A2A2A] text-[#E0E0E0] border border-[#3A3A3A] outline-none mb-4"
          placeholder="Paste YouTube video URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          onClick={onPlay}
          className="w-full bg-[#3D5AFE] hover:bg-[#304FFE] text-white py-2 px-4 rounded text-sm"
        >
          Play
        </button>
      </div>
    </div>
  );
};

export default YouTubeModal;
