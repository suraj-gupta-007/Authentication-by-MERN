import { useEffect, useState } from "react";
import {useNavigate} from 'react-router-dom';
import {handleSuccess} from '../utile'
import { ToastContainer } from "react-toastify";

function Home() {
  const [loggedInUser,setLoggedInUser] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setLoggedInUser(localStorage.getItem('loggedInUser'))
  }, [])

  const handlelogout = (e) => {
    localStorage.removeItem('token');
    localStorage.removeItem('loggedInUser');
    handleSuccess('user logged out');
    setTimeout(() => {
      navigate('/login');
    },1000)
  }


  return (
    <div>
      <h2 id="h2h">{ loggedInUser }</h2>
      <button onClick={handlelogout}>LogOut</button>
      <ToastContainer />
    </div>
  )
}

export default Home;
