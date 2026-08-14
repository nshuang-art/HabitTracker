import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";


function Navbar() {

    const navigate = useNavigate();


    function logout() {

        localStorage.removeItem("token");
        localStorage.removeItem("username");

        navigate("/login");

    }


    return (

    <nav className="navbar">

        <h2>
            Habit Tracker
        </h2>


        <div className="navbar-links">

            <Link to="/dashboard">
                Dashboard
            </Link>


            <Link to="/create-habit">
                Create Habit
            </Link>


            <Link to="/profile">
                Profile
            </Link>


            <button onClick={logout}>
                Logout
            </button>

        </div>

    </nav>

    );

}


export default Navbar;