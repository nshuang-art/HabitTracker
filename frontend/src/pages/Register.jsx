import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/api";


function Register() {


    const navigate = useNavigate();


    const [user, setUser] = useState({

        username: "",
        email: "",
        password: ""

    });



    function handleChange(e) {

        setUser({

            ...user,

            [e.target.name]: e.target.value

        });

    }



    async function handleSubmit(e) {

        e.preventDefault();


        const result = await registerUser(user);


        console.log(result);


        if (result.message) {

            navigate("/login");

        }

    }



    return (

        <div>

            <h1>
                Create Account
            </h1>


            <form onSubmit={handleSubmit}>


                <input

                    name="username"

                    placeholder="Username"

                    value={user.username}

                    onChange={handleChange}

                />


                <br />


                <input

                    name="email"

                    placeholder="Email"

                    type="email"

                    value={user.email}

                    onChange={handleChange}

                />


                <br />


                <input

                    name="password"

                    placeholder="Password"

                    type="password"

                    value={user.password}

                    onChange={handleChange}

                />


                <br />


                <button type="submit">

                    Register

                </button>


            </form>


        </div>

    );

}


export default Register;