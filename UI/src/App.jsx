import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Home from "./pages/home";
import Signup from "./pages/signup";
import { useState } from "react";
import Refreshhandler from "./refreshhandler";

function App() {

  const [isAuthenticated,setisAuthenticated] = useState(false);
  const PrivateRoute = ({element}) => {
    return isAuthenticated ? element : <Navigate to="/login"/>
  }

  return (
    <div className='App'>
      <Refreshhandler setisAuthenticated={setisAuthenticated} />
      <Routes>
        <Route path='/' element={<Navigate to="/login"/>} />
        <Route path='/login' element={<Login />} />
        <Route path='/home' element={<PrivateRoute element={<Home />}/>} />
        <Route path='/signup' element={<Signup />} />
      </Routes>
    </div>
  );
}

export default App;
