import { useState } from 'react';
import api from '../../api';

const Create = ({ createBox, setCreateBox }) => {
  const [form, setForm] = useState({
    name: '',
    type: 'group',
    description: '',
    icon: '',
  });

  const handleCreate = async () => {
    if (!form.name || !form.type) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const res = await api.post('/group/create', form);
      alert('Group created successfully');
      setForm({ name: '', type: 'group', description: '', icon: '' });
      setCreateBox(false);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className={`absolute ${!createBox ? 'hidden' : ''} h-full w-full bg-transparent backdrop-blur-xs`}>
      <div className="absolute search-box bg-[#303030] h-[95%] w-[50%] flex flex-col gap-4 px-10 py-6 left-1/2 transform -translate-x-1/2 top-5 rounded-md shadow-black drop-shadow-2xl text-[#E0E0E0]">
        <div onClick={() => setCreateBox(false)} className="absolute cursor-pointer top-2 right-2 w-10 h-10 flex items-center justify-center hover:bg-[#404040] rounded-md">
          <i className="fa-solid fa-xmark text-2xl text-[#E0E0E0]"></i>
        </div>

        <h2 className="text-2xl font-semibold text-center mb-4">Create New Group / Community</h2>

        <input
          type="text"
          placeholder="Group/Community Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-2 rounded-md bg-[#404040] outline-none text-white placeholder:text-gray-400"
        />

        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="w-full px-4 py-2 rounded-md bg-[#404040] outline-none text-white"
        >
          <option value="group">Group</option>
          <option value="community">Community</option>
        </select>

        <textarea
          placeholder="Description (optional)"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows="3"
          className="w-full px-4 py-2 rounded-md bg-[#404040] outline-none text-white placeholder:text-gray-400 resize-none"
        />

        <input
          type="text"
          placeholder="Icon URL (optional)"
          value={form.icon}
          onChange={(e) => setForm({ ...form, icon: e.target.value })}
          className="w-full px-4 py-2 rounded-md bg-[#404040] outline-none text-white placeholder:text-gray-400"
        />

        <button
          onClick={handleCreate}
          className="w-full py-2 bg-[#5050ff] hover:bg-[#3f3fff] transition-all duration-150 rounded-md font-medium"
        >
          Create
        </button>
      </div>
    </div>
  );
};

export default Create;
