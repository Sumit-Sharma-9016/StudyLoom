import { Routes, Route } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react'
import Sidebar from '../components/dashboard/sidebar'
import { useNavigate } from 'react-router-dom'
import Chats from '../components/dashboard/Chats'
import Search from './Search'
import Create from './Create'
import { AppContext } from '../context/AppProvider'
import Groups from '../components/dashboard/Groups'

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchBox, setSearchBox] = useState(false);
  const [createBox, setCreateBox] = useState(false);
  const { selectedGroup, setSelectedGroup } = useContext(AppContext);

  const { user } = useContext(AppContext);

  useEffect(() => {
    if (!user) navigate('/auth/login');
  }, [user]);

  return (
    <div className='h-screen w-full bg-[#121212] flex relative'>
      <Sidebar setSearchBox={setSearchBox} setCreateBox={setCreateBox} />

{/* Left panel */}
      <Routes>
        <Route
          path="/"
          element={
            <Groups
              type="group"
              selectedGroup={selectedGroup}
              onGroupSelect={setSelectedGroup}
            />
          }
        />
        <Route
          path="/communities"
          element={
            <Groups
              type="community"
              selectedGroup={selectedGroup}
              onGroupSelect={setSelectedGroup}
            />
          }
        />
      </Routes>


      {/* Messages */}
      <Chats selectedGroup={selectedGroup} />

      {/* Overlays */}
      <Search searchBox={searchBox} setSearchBox={setSearchBox} />
      <Create createBox={createBox} setCreateBox={setCreateBox} />
    </div>
  );
};

export default Dashboard;
