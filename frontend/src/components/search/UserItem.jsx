const UserItem = ({ user, onAddFriend, currentUserFriends }) => {
  const isAlreadyFriend = currentUserFriends.includes(user._id);

  return (
    <div className='w-full h-14 hover:bg-[#303030] p-2 flex justify-between items-center text-[#E0E0E0]'>
      <div className='flex gap-3 items-center'>
        <div className='h-10 w-10 bg-amber-50 rounded-full overflow-hidden'>
          <img
            className='object-cover w-full h-full'
            src={user.avatar || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALIAAACUCAMAAAAAoYNxAAAAP1BMVEX6+vqPj4////+KioqsrKzz8/OHh4eDg4PU1NSmpqbr6+vCwsKZmZnw8PD29vaysrK8vLzd3d2goKDMzMzk5OQYiOKSAAADlElEQVR4nO2c0XKrIBCGYUEURVHx/Z/1YNJm2pNEgQpLZva76fTu686CyP6WMYIgCIIgCIIgCIIgagQApmbsPWOz/4LtcwpA3w1WG8O5MdoOXV+5NDCnDRce7rn9NLqrWXqcheL/I5QYxjqlYXTqWfiGEq6pUBq69Y3wTVov1TnDfO/fdwgx1OUMk26PhHdayyqShlEflvirOeyELfoDfdDGP5pDYns+gJAa3+tcSWvAHFTjndZV4QxdqPDOVoNzE9oWO0JWsARhON3eamuNMbiR7xhs4Zi1V02ZIxr5C2RlcNHKokN2lvFVxn2eQG+ijfnaoCpHPUa+QT06wxDfF1zg7hlzijLqYb9JWH1cWERjNq4pyhJz/Y0mRVljKvefp5xY5RFROeqs/FBG7eXEHQP1mG9TlGdM4w98+n3iGWNLOMkZzA3DE79lCIl7xE95K8G+tm3i1x+usC9z7M6s0O+ZYYy6efF9gSzMoi8ylMMWZpGnObEi73A3ojYN9EuMO2CDWwN/7X1zND77ZaxrMYbAdla6noFlmLNfetUY36Zop72h5FSRsXdu5LGzUHNNk8odYE4dNIcQHbbhC2CS78bYQlRX4i9gsea51EIZW8Xo7CXAtsG0P61F265uq7TEd4BNvdNeVHnaVuiuZzXndO7Antoa+23rPyPA9QA+ypYgPgq4gKK+bA92yj9hh2Us94iBzXL/jPsjquVzX8p5MJGBhncoU+jeNvztNEB6LuAMNvJ66Jg2/zs3LBfW+Oac/WDarNcac6EzG4O72NiT+wIpJRpwTO7gQFCENlI5c9ovJZhzppx5PpxDOfP9LSl/qnLmXk5K5pwoZ846JAUwTpRzZx1S0gwnypmzDklphhPlzGfmtDTDMZln2km51GNM7qRR8DckoYjs2WDoLj7iq/x3z3CtsTD5X/7AXfvuVyRQcuUDsMyXXrBcuQALTVGue5kSQxFhT0o49RUFx/DAL3EusVs8lLcr6lw2FBwaZzhC6bLBAZhCYyNvjct/yArzXxpacIzIDizn316/o5U4U22YXJvUHUp1aFNtYLM5/i7/GcGNQx3DQzPoF/9g4q2v4hr/nzhAs+yBhqCGaM2woAvvAJu2eY9hHAZ1dt+eVZTMAGi6Wa7mJvdrVLb/IWaVw1JhLgO8dr90bpitlVJ7pLR2Hly39FO9UYf7nHeamqnx+B+s/OiXIAiCIAiCIAiCIIgg/gF96SrENr2eawAAAABJRU5ErkJggg=="}
            alt={user.username}
          />
        </div>
        <h1>{user.username}</h1>
      </div>
      {isAlreadyFriend ? (
        <button
          className='h-10 px-4 bg-[#454545] text-gray-400 rounded cursor-not-allowed'
          disabled
        >
          Already Friend
        </button>
      ) : (
        <button
          className='h-10 px-4 bg-[#454545] cursor-pointer rounded'
          onClick={() => onAddFriend(user._id)}
        >
          Add Friend
        </button>
      )}
    </div>
  );
};

export default UserItem;
