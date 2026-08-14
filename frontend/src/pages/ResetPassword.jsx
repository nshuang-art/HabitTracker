import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { resetPassword } from "../api/api";


function ResetPassword() {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token");


    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");



    async function handleSubmit(e) {

        e.preventDefault();


        const result = await resetPassword({
            token,
            newPassword: password
        });


        setMessage(result.message || result.error);


        if(result.message) {

            setTimeout(() => {

                navigate("/login");

            }, 2000);

        }

    }



    return (

        <div>

            <h1>
                Reset Password
            </h1>


            <form onSubmit={handleSubmit}>


                <input
                    type="password"
                    placeholder="New Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />


                <button type="submit">
                    Update Password
                </button>


            </form>


            <p>
                {message}
            </p>


        </div>

    );

}


export default ResetPassword;