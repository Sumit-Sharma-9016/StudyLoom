import FeatureBox from '../components/home/FeatureBox'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate();
  
  return (
    <div className='h-screen w-[100%] py-10 select-none'>
        <div className='navbar w-[50%] h-12 flex justify-between items-center p-5 bg-white m-auto rounded-full'>
            <div className="logo flex gap-2 items-center">
                <img className='h-7 w-7' src="https://cdn-icons-png.flaticon.com/512/40/40515.png" alt="logo" />
                <h1 className='title text-2xl font-semibold text-[#121212]'>StudyLoom</h1>
            </div>
            <div className='rounded-full text-black'>
              <button onClick={() => navigate('/auth/signup')} className='py-2 px-5 h-10 rounded-full rounded-r-none text-[1.1rem] hover:bg-gray-100 active:bg-gray-200 cursor-pointer'>SignUp</button>
              <button onClick={() => navigate('/auth/login')} className='py-2 px-5 h-10 rounded-full rounded-l-none text-[1.1rem] hover:bg-gray-100 active:bg-gray-200 cursor-pointer'>LogIn</button>
            </div>
        </div>

        <div className="hero-section w-full h-50 flex flex-col items-center justify-center gap-2 mt-20 ">
          <h1 className='text-6xl font-bold'>StudyLoom</h1>
          <p>"Together we learn, together we grow - the future of study collaboration"</p>
          <button onClick={() => navigate('/auth/signup')} className='h-10 w-35 px-4 py-2 mt-2 bg-white text-[#121212] rounded-full cursor-pointer'>Get Started &nbsp;<i class="fa-solid fa-arrow-right"></i></button>
        </div>

        <div className="introduction h-90 mt-10 bg-[#444444] flex items-center justify-center">
          <img className='h-[95%]' src="https://cdni.iconscout.com/illustration/premium/thumb/online-group-study-illustration-download-in-svg-png-gif-file-formats--work-lecture-boy-using-laptop-education-course-pack-e-learning-illustrations-3626456.png" alt="" />
          <p className='w-[50%]'>This platform allows you to collaborate with fellow students, share resources, and engage in group study sessions seamlessly. With features like live chat, AI-powered learning assistance, and a shared material hub, StudyLoom empowers students to learn together, stay organized, and achieve academic success. Whether you prefer solo study or group discussions, our platform adapts to your needs and enhances your learning experience.</p>
        </div>

        <div className="features mt-10 w-[80%] m-auto">
          <h1 className='text-2xl text-center font-semibold'> Our Features</h1>
          <div className="feature-box grid place-items-center gap-y-10 grid-cols-2 mt-10">
            <FeatureBox icon={"fa-brands fa-youtube"} title={"Collaborative Video Learning"} description={"Watch YouTube videos together in real-time with your study group. Synchronize playback to discuss and learn from the content simultaneously, enhancing collaborative learning."}/>
            <FeatureBox icon={"fa-solid fa-microphone-lines"} title={"Seamless Voice Communication"} description={"Engage in real-time voice conversations with group members. Voice chat allows for instant discussions, making group study sessions more interactive and efficient."}/>
            <FeatureBox icon={"fa-solid fa-message"} title={"Instant Messaging"} description={"Stay connected with your study group through text messaging. Share thoughts, ask questions, and provide feedback instantly, creating an open channel for collaboration."}/>
            <FeatureBox icon={"fa-solid fa-display"} title={"Interactive Screen Sharing"} description={"Share your screen with group members for a more interactive study experience. Whether you're presenting materials or troubleshooting, screen sharing fosters collaboration and understanding."}/>
            <FeatureBox icon={"fa-solid fa-robot"} title={"AI-Powered Learning Assistance"} description={"Get instant answers and support from our AI chatbot. Whether you need clarification on a topic or study tips, the AI assistant is here to enhance your learning experience."}/>
            <FeatureBox icon={"fa-solid fa-square-share-nodes"} title={"Effortless File Sharing"} description={"Easily share documents, presentations, and study materials with your group. File sharing ensures that everyone has access to the resources they need for effective collaboration."}/>
          </div>
        </div>

        <div className="footer flex justify-between items-center h-20 mt-20 bg-white p-5">
          <h1 className='title text-3xl font-semibold text-[#121212] flex items-center gap-2'>StudyLoom</h1>
          <p className='text-[#121212]'>&copy; All rights reserved</p>
          <div className="social flex gap-5 text-2xl text-[#121212]">
            <i class="fa-brands fa-instagram"></i>
            <i class="fa-brands fa-x-twitter"></i>
            <i class="fa-brands fa-facebook"></i>
            <i class="fa-brands fa-youtube"></i>
          </div>
        </div>
    </div>
  )
}

export default Home