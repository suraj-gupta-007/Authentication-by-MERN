import { useState } from 'react';
import { ToastContainer } from 'react-toastify'
import { handleError, handleSuccess } from '../utile';
import { useNavigate } from 'react-router-dom';

function Signup() {

    const [SignupInfo, setSignupInfo] = useState({
        name: '',
        email: '',
        password: ''
    })

    const navigate = useNavigate();

    const handlechange = (e) => {
        const { name, value } = e.target;
        console.log(name, value);
        const copySignupInfo = {...SignupInfo};
        copySignupInfo[name] = value;
        setSignupInfo(copySignupInfo);
    }

    console.log('copySignupInfo -> ',SignupInfo);

    const handleSignup = async (e) => {
        e.preventDefault();
        const {name,email,password} = SignupInfo;
        if(!name || !email || !password) {
            return handleError('name, email and password are required');
        }
        try{
            const url = "http://localhost:3000/auth/signup";
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(SignupInfo)
            });
            const result = await response.json();
            const  {success,message,console,error} = result;
            if(response.status === 409) {
                return handleError(result.message);
            }
            if(success){
                handleSuccess(message);
                setTimeout(()=>{navigate('/login')},1000)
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
            <h1>Sign Up</h1>
            <form onSubmit={handleSignup}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input
                        onChange={handlechange}
                        type="text"
                        name='name'
                        autoFocus
                        placeholder='Enter your name...'
                        value={SignupInfo.name}
                    />
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        onChange={handlechange}

                        type="email"
                        name='email'
                        placeholder='Enter your Email...'
                        value={SignupInfo.email}
                    />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        onChange={handlechange}

                        type="password"
                        name='password'
                        placeholder='Enter your Password...'
                        value={SignupInfo.password}
                    />
                </div>
                <button>Signup</button>
                <span>already registered ?
                    <a href="/login">Login</a>
                </span>
            </form>
            <ToastContainer />
        </div>
    );
}

export default Signup;
