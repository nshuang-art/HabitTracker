import { useState } from "react";
import { forgotPassword } from "../api/api";


function ForgotPassword() {

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [resetLink, setResetLink] = useState("");


    async function handleSubmit(e) {

        e.preventDefault();


        const data = await forgotPassword({
            email
        });


        setMessage(data.message || data.error);


        if (data.resetLink) {
            setResetLink(data.resetLink);
        }

    }


    return (

        <div>

            <h1>
                Forgot Password
            </h1>


            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />


                <br />


                <button type="submit">
                    Send Reset Link
                </button>


            </form>


            <p> 
                {message}
            </p>

            {resetLink && (
                <a href={resetLink}>

                    <button>
                        Reset Password
                    </button>
                </a>
            )}

        </div>

    );

}


export default ForgotPassword;