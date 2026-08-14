const API_URL = "http://localhost:3000";


export async function registerUser(userData) {

    const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    return response.json();
}

export async function loginUser(userData) {

    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    return response.json();
}

export async function getHabits() {

    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/habits`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    return response.json();
}

export async function completeHabit(habitId) {

    const token = localStorage.getItem("token");

    const response = await fetch(
        `${API_URL}/habits/${habitId}/complete`,
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    );

    return response.json();
}

export async function createHabit(habitData) {

    const token = localStorage.getItem("token");


    const response = await fetch(
        "http://localhost:3000/habits",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify(habitData)
        }
    );


    return await response.json();

}

export async function forgotPassword(data) {

    const response = await fetch(
        `${API_URL}/forgot-password`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)
        }
    );


    return response.json();

}

export async function resetPassword(data) {

    const response = await fetch(
        `${API_URL}/reset-password`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)
        }
    );


    return response.json();

}