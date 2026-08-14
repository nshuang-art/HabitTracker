import { useState } from "react";
import { loginUser } from "../api/api";
import { Link } from "react-router-dom";


function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");


    async function handleLogin(e) {

        e.preventDefault();


        const data = await loginUser({
            email,
            password
        });


        if (data.token) {

            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "username",
                data.username
            );


            setMessage("Login successful!");

            // Temporary redirect
            window.location.href = "/dashboard";

        } else {

            setMessage(data.message);

        }

    }


    return (
        <div>

            <h1>HabitTracker</h1>

            <h2>Login</h2>


            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />


                <br />


                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />


                <br />


                <button type="submit">
                    Login
                </button>


            </form>


            <p>{message}</p>

            <p>
                <Link to="/forgot-password">
                    Forgot Password?
                </Link>
            </p>

            <p>
                Don't have an account?{" "}
                <Link to="/register">
                    Register here
                </Link>
            </p>

        </div>
    );
}


export default Login;