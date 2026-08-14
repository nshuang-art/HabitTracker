import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createHabit } from "../api/api";
import Navbar from "../components/Navbar";

function CreateHabit() {


    const navigate = useNavigate();


    const [habit, setHabit] = useState({

        title: "",
        description: "",
        category: "",
        difficulty: "",
        frequency: ""

    });



    function handleChange(e) {

        setHabit({

            ...habit,

            [e.target.name]: e.target.value

        });

    }



    async function handleSubmit(e) {

        e.preventDefault();


        const result = await createHabit(habit);


        console.log(result);


        navigate("/dashboard");

    }



    return (

        <div>

            <h1>
                Create Habit
            </h1>


            <form onSubmit={handleSubmit}>


                <input
                    name="title"
                    placeholder="Habit Name"
                    value={habit.title}
                    onChange={handleChange}
                />


                <br />


                <textarea

                    name="description"

                    placeholder="Description"

                    value={habit.description}

                    onChange={handleChange}

                />


                <br />


                <input

                    name="category"

                    placeholder="Category"

                    value={habit.category}

                    onChange={handleChange}

                />


                <br />


                <input

                    name="difficulty"

                    placeholder="Difficulty (Easy, Medium, Hard)"

                    value={habit.difficulty}

                    onChange={handleChange}

                />


                <br />


                <input

                    name="frequency"

                    placeholder="Frequency (Daily, Weekly)"

                    value={habit.frequency}

                    onChange={handleChange}

                />


                <br />


                <button type="submit">

                    Create Habit

                </button>


            </form>


        </div>

    );

}


export default CreateHabit;