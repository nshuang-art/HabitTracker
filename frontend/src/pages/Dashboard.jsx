import { useEffect, useState } from "react";
import { getHabits, completeHabit } from "../api/api";
import Navbar from "../components/Navbar";


function Dashboard() {

    const [habits, setHabits] = useState([]);

    const username = localStorage.getItem("username");


    async function loadHabits() {

        const data = await getHabits();

        setHabits(data);

    }


    async function handleComplete(id) {

        await completeHabit(id);

        loadHabits();

    }


    useEffect(() => {

        loadHabits();

    }, []);



   return (

    <div>

        <Navbar />

            <h1>
                Welcome, {username}
            </h1>


            <h2>
                Your Habits
            </h2>


            {
                habits.length === 0 ?

                (
                    <p>
                        No habits created yet.
                    </p>
                )

                :

                habits.map((habit) => (

                    <div key={habit.habit_id}>

                        <h3>
                            {habit.title}
                        </h3>


                        <p>
                            {habit.description}
                        </p>


                        <p>
                            Difficulty: {habit.difficulty}
                        </p>


                        <button
                            onClick={() =>
                                handleComplete(
                                    habit.habit_id
                                )
                            }
                        >
                            Complete
                        </button>


                    </div>

                ))
            }


        </div>

    );

}


export default Dashboard;