import { useState } from 'react';
import { ToastContainer } from 'react-toastify'
import { handleError, handleSuccess } from '../utile';
import { useNavigate } from 'react-router-dom';

function Login() {

    const [LoginInfo, setLoginInfo] = useState({
        email: '',
        password: ''
    })

    const navigate = useNavigate();

    const handlechange = (e) => {
        const { name, value } = e.target;
        console.log(name, value);
        const copyLoginInfo = {...LoginInfo};
        copyLoginInfo[name] = value;
        setLoginInfo(copyLoginInfo);
    }

    console.log('copyLoginInfo -> ',LoginInfo);

    const handleLogin = async (e) => {
        e.preventDefault();
        const {name,email,password} = LoginInfo;
        if(!email || !password) {
            return handleError('email and password are required');
        }
        try{
            const url = "http://localhost:3000/auth/login";
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(LoginInfo)
            });
            const result = await response.json();
            const  {success,message,jwttkn,name,console,error} = result;
            if(success){
                handleSuccess(message);
                localStorage.setItem('token',jwttkn);
                localStorage.setItem('loggedInUser',name);
                setTimeout(()=>{navigate('/home')},1000)
            }
            else if(error){
                const details = error?.details[0].message;
                handleError(details);
            }
            else if(!success){
                const details = error?.details[0].message;
                handleError(details);
            }
            console.log(result);
        }
        catch(err){
            handleError(err);
        }
    }

    return (
        <div className='container'>
            <h1>Login</h1>
            <form onSubmit={handleLogin}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        onChange={handlechange}

                        type="email"
                        name='email'
                        placeholder='Enter your Email...'
                        value={LoginInfo.email}
                    />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        onChange={handlechange}

                        type="password"
                        name='password'
                        placeholder='Enter your Password...'
                        value={LoginInfo.password}
                    />
                </div>
                <button>Login</button>
                <span>New User ?
                    <a href="/signup">Signup</a>
                </span>
            </form>
            <ToastContainer />
        </div>
    );
}

export default Login;