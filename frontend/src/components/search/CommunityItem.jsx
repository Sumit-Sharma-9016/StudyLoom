const CommunityItem = ({ community, onJoin, joinedCommunityIds = [] }) => {
  const isJoined = joinedCommunityIds.includes(community._id);

  return (
    <div className='w-full h-14 hover:bg-[#303030] p-2 flex justify-between items-center text-[#E0E0E0]'>
      <div className='flex gap-3 items-center'>
        <div className='h-10 w-10 bg-amber-50 rounded-full overflow-hidden'>
          <img
            className='object-cover w-full h-full'
            src={community.icon || "https://c8.alamy.com/comp/2K7NN3N/user-group-network-corporate-team-group-community-member-icon-business-team-work-activity-community-social-people-discussion-2K7NN3N.jpg"}
            alt={community.name}
          />
        </div>
        <h1>{community.name}</h1>
      </div>
      {isJoined ? (
        <button
          className='h-10 px-4 bg-[#454545] text-gray-400 rounded cursor-not-allowed'
          disabled
        >
          Joined
        </button>
      ) : (
        <button
          className='h-10 px-4 bg-[#454545] cursor-pointer rounded'
          onClick={() => onJoin(community._id)}
        >
          Join
        </button>
      )}
    </div>
  );
};

export default CommunityItem;
