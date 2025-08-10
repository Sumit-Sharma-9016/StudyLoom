import {Routes, Route} from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import PrivateRoute from '../components/dashboard/PrivateRoute'
import StudyDashboard from '../pages/StudyDashboard'

function PageRouter() {
  return (
    <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/auth/:state' element={<Login/>}/>
        <Route path="/*" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path='/study-dashboard' element={<StudyDashboard/>}/>
    </Routes>
  )
}

export default PageRouter