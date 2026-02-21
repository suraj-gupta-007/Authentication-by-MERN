import { useState } from "react";

function AuthForm() {
    const [islogin,setislogin] = useState(true);
    return (
        <div className="container">
            <div className="form-container">
                <div className="form-toggle">
                    <button className={islogin ? 'active' : ""} onClick={() => setislogin(true)}>Login</button>
                    <button className={!islogin ? 'active' : ""} onClick={() => setislogin(false)}>Signup</button>
                </div>
                {islogin ? <>
                <div className="form">
                    <h2>Login form</h2>
                    <input type="email" placeholder="Email" />
                    <input type="password" placeholder="Password"/>
                    <a href="">Forgot Password ?</a>
                    <button>Login</button>
                    <p>New User <a href="#" onClick={() => setislogin(false)}>Signup now</a></p>
                    </div>
                </> : <>
                <div className="form">
                    <h2>Signup form</h2>
                    <input type="email" placeholder="Email" />
                    <input type="password" placeholder="Password"/>
                    <input type="password" placeholder="Confirm Password"/>
                    <button>SignUp</button>
                </div>
                </>}
            </div>
        </div>
    )
}

export default AuthForm;