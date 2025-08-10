import { useEffect, useState } from 'react';
import GroupItem from './GroupItem';
import api from '../../../api';

const Groups = ({ type = 'group', onGroupSelect }) => {
  const [searchInput, setSearchInput] = useState('');
  const [searchInputBox, setSearchInputBox] = useState(false);
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await api.get('/group/get');
        const filtered = type === 'group' ? res.data.userGroups : res.data.userCommunities;
        setGroups(filtered || []);
      } catch (err) {
        console.error('Error fetching groups:', err.response?.data || err.message);
      }
    };

    fetchGroups();
  }, [type]);

  const filteredGroups = groups.filter(g =>
    g.name.toLowerCase().includes(searchInput.toLowerCase())
  );

  return (
    <div className="h-full w-[30%] bg-[#252525] p-2 border-r border-[#121212] select-none">
      <div className="header flex justify-between items-center text-[1.3rem] px-2 text-[#B0B0B0]">
        <h1>{type === 'group' ? 'Groups' : 'Communities'}</h1>
        <div
          onClick={() => setSearchInputBox((prev) => !prev)}
          className="h-9 w-9 flex items-center justify-center hover:bg-[#353535] rounded-md cursor-pointer"
        >
          <i className="fa-solid fa-magnifying-glass text-[1.2rem]"></i>
        </div>
      </div>

      {searchInputBox && (
        <div className="mt-2 flex border-b border-b-[#B0B0B0] items-center pr-2 rounded-md">
          <input
            value={searchInput}
            autoFocus
            placeholder="Search here..."
            onChange={(e) => setSearchInput(e.target.value)}
            className="h-8 w-full p-2 outline-none"
            type="text"
          />
          <div
            onClick={() => {
              setSearchInputBox(false);
              setSearchInput('');
            }}
            className="h-7 w-7 flex items-center justify-center hover:bg-[#353535] rounded-full cursor-pointer"
          >
            <i className="fa-solid fa-xmark text-[#B0B0B0] text-[1.2rem]"></i>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-1 mt-3">
        {filteredGroups.length === 0 ? (
          <p className="text-center text-gray-400 italic mt-4">
            No {type === 'group' ? 'groups' : 'communities'} found.
          </p>
        ) : (
          filteredGroups.map((group) => (
            <GroupItem key={group._id} group={group} onSelect={onGroupSelect} />
          ))
        )}
      </div>
    </div>
  );
};

export default Groups;
