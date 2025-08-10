import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { toast, ToastContainer, Bounce } from 'react-toastify';
import api from '../../api';

const Login = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [currentState, setCurrentState] = useState(params.state || 'login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = async() => {
    try {
      if(currentState === "signup") {
        if(!username || !email || !password) {
          return toast.info('All fields are required!')
        }
      } else {
        if(!email || !password) {
          return toast.info("All fields are required!")
        }
      }
      let result;
      if(currentState === "signup") {
        result = await api.post('/auth/signup', {username, email, password});
      } else {
        result = await api.post('/auth/login', {email, password});
      }
      toast.success(result.data.message) ;
      setUsername('');
      setEmail('');
      setPassword('');
      navigate('/dashboard');
    } catch (error) {
      if (error.response) {
        console.log("Response Error:", error.response.data);
        toast.error(error.response.data.message);
      } else {
        console.log("Error:", error.message);
      }
    }
  }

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
    
    <div className='w-[50%] h-[80vh] relative flex items-center bg-white m-auto mt-15 rounded-lg text-[#121212]'>
      
      <img onClick={() => navigate('/home')} className='h-8 w-8 absolute top-3 left-3 cursor-pointer' src="https://cdn-icons-png.flaticon.com/512/40/40515.png" alt="logo" />
      <div className="login w-[50%] p-5">
        <h1 className='text-2xl mb-2 text-center font-semibold'>{currentState === 'signup'? 'Register': 'LogIn'}</h1>
        <div className='flex flex-col m-auto h-fit gap-2 w-[80%]'>
          {currentState === 'signup' && <div>
            <label htmlFor="username" className='text-[0.9rem] font-semibold'>Username</label>
            <input spellCheck={false} autoComplete='off' id='username' value={username} onChange={(e) => setUsername(e.target.value)} className='h-8 w-full p-2 outline-none border border-[#B0B0B0] rounded-md' type="text"/>
          </div>}
          <div>
            <label htmlFor="email" className='text-[0.9rem] font-semibold'>Email</label>
            <input spellCheck={false} autoComplete='off' id='email' value={email} onChange={(e) => setEmail(e.target.value)} className='h-8 w-full p-2 outline-none border border-[#B0B0B0] rounded-md' type="email"/>
          </div>
          <div>
            <label htmlFor="password" className='text-[0.9rem] font-semibold'>Password</label>
            <input spellCheck={false} autoComplete='off' id='password' value={password} onChange={(e) => setPassword(e.target.value)} className='h-8 w-full p-2 outline-none border border-[#B0B0B0] rounded-md' type="password"/>
          </div>
          <div className='flex flex-col gap-2 items-center'>
            <button onClick={submitHandler} className='w-full h-8 bg-[#121212] rounded-md mt-2 text-white cursor-pointer'>{currentState}</button>
            <p>or</p>
            <button className='w-full border h-8 rounded-md border-[#B0B0B0] cursor-pointer'><i class="fa-brands fa-google text-[0.9rem]"></i> &nbsp;{currentState} with google</button>
          </div>
          {currentState === 'login'? <p className='text-[0.9rem] text-center mt-2'>Don't have an account? <b className='cursor-pointer' onClick={() => setCurrentState('signup')}>SignUp</b></p>:
          <p className='text-[0.9rem] text-center mt-2'>Already have an account? <b className='cursor-pointer' onClick={() => setCurrentState('login')}>LogIn</b></p>}
        </div>
      </div>
      <div className="right w-[50%] p-2">
        <img className='rounded-lg' src="https://media.istockphoto.com/id/638237036/photo/stack-of-hands-symbolizing-trust-and-cooperation.jpg?s=612x612&w=0&k=20&c=sj0zbFE0B0GhH9cxP6QDPVAYlBznNvQz6AiAwaeAi04=" alt="" />
      </div> 
    </div>
    </>
  )
}

export default Login