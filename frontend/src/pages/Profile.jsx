import { useState } from "react";
import Navbar from "../components/Navbar";

function Profile() {

    const username = localStorage.getItem("username") || "User";

    const [message, setMessage] = useState("");

    function handleLogout() {

        localStorage.removeItem("token");
        localStorage.removeItem("username");

        window.location.href = "/login";
    }


    return (

        <div>

            <h1>Profile</h1>

            <h2>{username}</h2>

            <p>Level 1</p>

            <p>XP: 0</p>

            <hr />

            <h2>Statistics</h2>

            <p>
                Current Streak: 0 days
            </p>

            <p>
                Habits Completed: 0
            </p>

            <p>
                Achievements: 0
            </p>

            <hr />

            <h2>Account</h2>

            <p>
                Username: {username}
            </p>

            <button>
                Edit Profile
            </button>

            <button>
                Change Password
            </button>

            <br />

            <button onClick={handleLogout}>
                Logout
            </button>

            <p>{message}</p>

        </div>

    );
}

export default Profile;