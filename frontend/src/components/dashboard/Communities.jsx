import { useState } from 'react'
import GroupItem from './GroupItem';

const Communities = () => {
    const [searchInput, setSearchInput] = useState('');
    const [searchBox, setSearchBox] = useState(false);
  return (
    <div className='h-full w-[30%] bg-[#252525] p-2 border-r border-[#121212] select-none'>
        <div className="header flex justify-between items-center text-[1.3rem] px-2 text-[#B0B0B0] select-none">
            <h1>Communities</h1>
            <div onClick={() => setSearchBox((prev) => !prev)} className='h-9 w-9 flex items-center justify-center hover:bg-[#353535] rounded-md cursor-pointer'>
                <i className="fa-solid fa-magnifying-glass text-[1.2rem]"></i>
            </div>
        </div>
        {searchBox && <div className={`mt-2 flex border-b border-b-[#B0B0B0] items-center pr-2 rounded-md`}>
            <input value={searchInput} autoFocus placeholder='search here...' onChange={(e) => setSearchInput(e.target.value)} className='h-8 w-full p-2 outline-none' type="text" />
            <div onClick={() => {setSearchBox(false); setSearchInput('')}} className='h-7 w-7 flex items-center justify-center hover:bg-[#353535] rounded-full cursor-pointer'>
                <i className="fa-solid fa-xmark text-[#B0B0B0] text-[1.2rem]"></i>
            </div>
        </div>}

        <div className='flex flex-col gap-1 mt-3'>
            <GroupItem/>
            <GroupItem/>
            <GroupItem/>
        </div>
    </div>
  )
}

export default Communities