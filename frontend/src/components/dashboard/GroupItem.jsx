const GroupItem = ({ group, onSelect, isSelected }) => {
  const latestMsg = group.messages?.[0];

  return (
    <div
      onClick={() => onSelect(group)}
      title={group.name}
      className={`flex items-center gap-2 p-2 cursor-pointer rounded-md transition-all ${
        isSelected ? 'bg-[#404040]' : 'hover:bg-[#353535]'
      }`}
    >
      <img
        src={group.icon || 'https://cdn-icons-png.flaticon.com/512/40/40515.png'}
        alt="group"
        className="h-10 w-10 rounded-full object-cover"
      />
      <div className="text-[#B0B0B0] text-sm flex flex-col">
        <p className="font-semibold truncate max-w-[180px]">{group.name}</p>
        {latestMsg ? (
          <p className="text-xs truncate max-w-[180px] text-gray-400">
            {latestMsg.senderId?.username || 'You'}: {latestMsg.content}
          </p>
        ) : (
          <p className="text-xs italic text-gray-500">No messages yet</p>
        )}
      </div>
    </div>
  );
};

export default GroupItem;
