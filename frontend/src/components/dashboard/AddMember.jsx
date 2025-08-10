import { useEffect, useState} from 'react';
import api from '../../../api';
import { toast , ToastContainer, Bounce} from 'react-toastify';

const AddMember = ({ groupId, onClose }) => {
  const [friends, setFriends] = useState([]);

  useEffect(() => {
    const fetchFriends = async () => {
      try {
        const res = await api.get(`/user/me`);
        const userData = res.data.user;
        const allUsersRes = await api.get(`/search/users`);
        const filtered = allUsersRes.data.filter(u => userData.friends.includes(u._id));
        setFriends(filtered);
      } catch (err) {
        console.error(err);
      }
    };
    fetchFriends();
  }, []);

  const handleAddToGroup = async (friendId) => {
    try {
      await api.post(`group/${groupId}/add-member`, { memberId: friendId });
      toast.success("Member added!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add member.");
    }
  };

  return (
    <div className="fixed top-0 left-0 z-50 h-screen w-screen bg-transparent backdrop-blur-xs flex items-center justify-center">
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <div className="bg-[#1E1E1E] w-100 p-5 rounded-xl space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg text-white font-semibold">Add Members</h2>
          <button onClick={onClose} className="text-white text-[1.5rem] cursor-pointer">&times;</button>
        </div>

        <div className="space-y-3 max-h-60 overflow-y-auto px-2 scrollable-container">
          {friends.map((friend) => (
            <div key={friend._id} className="flex justify-between items-center text-[#E0E0E0]">
              <div className="flex items-center gap-3">
                <img
                  className="h-8 w-8 rounded-full object-cover"
                  src={friend.avatar || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALIAAACUCAMAAAAAoYNxAAAAP1BMVEX6+vqPj4////+KioqsrKzz8/OHh4eDg4PU1NSmpqbr6+vCwsKZmZnw8PD29vaysrK8vLzd3d2goKDMzMzk5OQYiOKSAAADlElEQVR4nO2c0XKrIBCGYUEURVHx/Z/1YNJm2pNEgQpLZva76fTu686CyP6WMYIgCIIgCIIgCIIgagQApmbsPWOz/4LtcwpA3w1WG8O5MdoOXV+5NDCnDRce7rn9NLqrWXqcheL/I5QYxjqlYXTqWfiGEq6pUBq69Y3wTVov1TnDfO/fdwgx1OUMk26PhHdayyqShlEflvirOeyELfoDfdDGP5pDYns+gJAa3+tcSWvAHFTjndZV4QxdqPDOVoNzE9oWO0JWsARhON3eamuNMbiR7xhs4Zi1V02ZIxr5C2RlcNHKokN2lvFVxn2eQG+ijfnaoCpHPUa+QT06wxDfF1zg7hlzijLqYb9JWH1cWERjNq4pyhJz/Y0mRVljKvefp5xY5RFROeqs/FBG7eXEHQP1mG9TlGdM4w98+n3iGWNLOMkZzA3DE79lCIl7xE95K8G+tm3i1x+usC9z7M6s0O+ZYYy6efF9gSzMoi8ylMMWZpGnObEi73A3ojYN9EuMO2CDWwN/7X1zND77ZaxrMYbAdla6noFlmLNfetUY36Zop72h5FSRsXdu5LGzUHNNk8odYE4dNIcQHbbhC2CS78bYQlRX4i9gsea51EIZW8Xo7CXAtsG0P61F265uq7TEd4BNvdNeVHnaVuiuZzXndO7Antoa+23rPyPA9QA+ypYgPgq4gKK+bA92yj9hh2Us94iBzXL/jPsjquVzX8p5MJGBhncoU+jeNvztNEB6LuAMNvJ66Jg2/zs3LBfW+Oac/WDarNcac6EzG4O72NiT+wIpJRpwTO7gQFCENlI5c9ovJZhzppx5PpxDOfP9LSl/qnLmXk5K5pwoZ846JAUwTpRzZx1S0gwnypmzDklphhPlzGfmtDTDMZln2km51GNM7qRR8DckoYjs2WDoLj7iq/x3z3CtsTD5X/7AXfvuVyRQcuUDsMyXXrBcuQALTVGue5kSQxFhT0o49RUFx/DAL3EusVs8lLcr6lw2FBwaZzhC6bLBAZhCYyNvjct/yArzXxpacIzIDizn316/o5U4U22YXJvUHUp1aFNtYLM5/i7/GcGNQx3DQzPoF/9g4q2v4hr/nzhAs+yBhqCGaM2woAvvAJu2eY9hHAZ1dt+eVZTMAGi6Wa7mJvdrVLb/IWaVw1JhLgO8dr90bpitlVJ7pLR2Hly39FO9UYf7nHeamqnx+B+s/OiXIAiCIAiCIAiCIIgg/gF96SrENr2eawAAAABJRU5ErkJggg=="}
                  alt={friend.username}
                />
                <span>{friend.username}</span>
              </div>
              <button
                onClick={() => handleAddToGroup(friend._id)}
                className="bg-[#454545] px-3 py-1 rounded hover:bg-[#505050]"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AddMember;
