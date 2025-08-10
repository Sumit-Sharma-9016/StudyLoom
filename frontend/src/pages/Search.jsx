import { useEffect, useState } from 'react';
import UserItem from '../components/search/UserItem';
import CommunityItem from '../components/search/CommunityItem';
import api from '../../api';
import { AppContext } from '../context/AppProvider';
import { useContext } from 'react';
import { toast, ToastContainer, Bounce } from 'react-toastify';

const Search = ({ searchBox, setSearchBox }) => {
    const { user } = useContext(AppContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);


  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchSearchResults();
    }, 400);
    return () => clearTimeout(delayDebounce);
    }, [searchQuery]);

    useEffect(() => {
      fetchSearchResults();
    }, [user]);

    const fetchSearchResults = async () => {
    try {
        const [userRes, communityRes] = await Promise.all([
        api.get(`/search/users?q=${searchQuery}`),
        api.get(`/search/communities?q=${searchQuery}`),
        ]);

        console.log("Users:", userRes.data);
        console.log("Communities:", communityRes.data);

        if (user) {
        setUsers(userRes.data.filter((u) => u._id !== user._id));
        } else {
        setUsers(userRes.data);
        }
        setCommunities(communityRes.data);
    } catch (error) {
        console.error("Search fetch error:", error);
    }
    };

    const handleAddFriend = async (userId) => {
    try {
        const res = await api.post("/user/add-friend", { friendId: userId });
        console.log(res.data.message);
        toast("Friend added");
    } catch (err) {
        console.error(err);
        toast(err.response?.data?.message || "Failed to add friend");
    }
    };


    const handleJoinCommunity = async (communityId) => {
    try {
        const res = await api.post("/user/join-community", { communityId });
        console.log(res.data.message);
        toast("Joined community");
    } catch (err) {
        console.error(err);
        toast(err.response?.data?.message || "Failed to join community");
    }
    };



  return (
    <>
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
    <div className={`absolute ${!searchBox ? 'hidden' : ''} h-full w-full bg-transparent backdrop-blur-xs`}>
    
      <div className={`absolute search-box bg-[#303030] h-[95%] w-[70%] flex flex-col items-center left-1/2 right-1/2 transform -translate-x-1/2 top-5 rounded-md shadow-black drop-shadow-2xl`}>
        <div onClick={() => setSearchBox(false)} className='absolute cursor-pointer top-2 right-2 w-10 h-10 flex items-center justify-center hover:bg-[#404040] rounded-md'>
          <i className="fa-solid fa-xmark text-2xl text-[#E0E0E0]"></i>
        </div>
        <div className='p-5 w-[65%] flex gap-2'>
          <input
            spellCheck={false}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className='h-10 w-[90%] p-2 outline-none border-b-2 border-[#B0B0B0] font-light'
            type="text"
            placeholder='username or community'
          />
          <button onClick={() => setSearchQuery('')} className='h-10 w-[10%] bg-[#383838] active:bg-[#404040] rounded-md cursor-pointer'>Clear</button>
        </div>

        <div className='h-full w-full p-4 flex gap-4 justify-center overflow-hidden'>
          <div className='w-[50%] bg-[#404040] flex flex-col rounded-md'>
            <div className="header h-10 flex items-center justify-center rounded-md bg-[#383838]">
              <h1 className='text-[1.2rem] text-center text-[#E0E0E0]'>Users</h1>
            </div>
            <div className='flex flex-col h-full gap-2 p-2 overflow-auto scrollable-container'>
              {loading ? (
                <p className="text-center text-white">Loading...</p>
              ) : users.length === 0 ? (
                <p className="text-center text-white">No users found</p>
              ) : (
                users.map((user, index) => (
                  user._id !== currentUserId && <UserItem
                    key={index}
                    user={user}
                    onAddFriend={handleAddFriend}
                    currentUserFriends={user.friends}
                    />
                ))
              )}
            </div>
          </div>

          <div className='h-full w-[50%] bg-[#404040] flex flex-col rounded-md'>
            <div className="header h-10 flex items-center justify-center rounded-md bg-[#383838]">
              <h1 className='text-[1.2rem] text-center text-[#E0E0E0]'>Communities</h1>
            </div>
            <div className='flex flex-col h-full gap-2 p-2 overflow-auto scrollable-container'>
              {loading ? (
                <p className="text-center text-white">Loading...</p>
              ) : communities.length === 0 ? (
                <p className="text-center text-white">No communities found</p>
              ) : (
                communities.map((comm, index) => (
                  <CommunityItem
                  key={index}
                    community={comm}
                    onJoin={handleJoinCommunity}
                    joinedCommunityIds={user.joinedCommunities}
                    />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Search;
