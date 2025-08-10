import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AppContext } from '../../context/AppProvider';

const PrivateRoute = ({ children }) => {
    const { user, userLoading } = useContext(AppContext);
    if(userLoading) {
        return <div className='h-screen w-full bg-[#121212] flex items-center justify-center'>Loading...</div>
    }
    console.log(user);
    return user ? children : <Navigate to="/auth/login" />;
};

export default PrivateRoute;