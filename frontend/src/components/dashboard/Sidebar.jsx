import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { AppContext } from '../../context/AppProvider'

const Sidebar = ({setSearchBox, setCreateBox}) => {
  const {user} = useContext(AppContext);
  return (
    <div className='w-12 p-5 pt-2 h-full flex flex-col items-center justify-between text-[#B0B0B0] bg-[#181818] text-[1.2rem]'>
        <div className="upper flex flex-col gap-2">
            <div className='h-9 w-9 mb-2 flex items-center justify-center'>
            <img className='h-7 w-7 invert' src="https://cdn-icons-png.flaticon.com/512/40/40515.png" alt="logo" />
            </div>
            <NavLink to={'/'} className='h-9 w-9 bg-[#202020] hover:bg-[#262626] cursor-pointer flex items-center justify-center rounded-md'>
            <i className="fa-solid fa-user-group"></i>
            </NavLink>
            <NavLink to={'/communities'} className='h-9 w-9 bg-[#202020] hover:bg-[#262626] cursor-pointer flex items-center justify-center rounded-md'>
                <i className="fa-solid fa-group-arrows-rotate"></i>
            </NavLink>
        </div>
        <div className="lower flex flex-col gap-2">
            <div onClick={() => setSearchBox(true)} className='h-9 w-9 bg-[#202020] hover:bg-[#262626] cursor-pointer flex items-center justify-center rounded-md'>
            <i class="fa-solid fa-magnifying-glass"></i>
            </div>
            <div onClick={() => setCreateBox(true)} className='h-9 w-9 bg-[#202020] hover:bg-[#262626] cursor-pointer flex items-center justify-center rounded-md'>
            <i class="fa-solid fa-plus"></i>
            </div>
            
            <div className='h-9 w-9 overflow-hidden bg-[#202020] hover:bg-[#262626] cursor-pointer flex items-center justify-center rounded-md'>
            {user? <img className='rounded-full' src={user.avatar} alt="" /> : <i class="fa-regular fa-user"></i>}
            </div>
        </div>
    </div>
  )
}

export default Sidebar