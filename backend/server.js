const express = require("express");
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const authenticateToken = require("./middleware/auth");


const app = express();
const prisma = new PrismaClient();


app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("DisciplineOS Backend Running");
});

app.get("/users", async (req, res) => {
    try {
        const users = await prisma.users.findMany();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/habits", authenticateToken, async (req, res) => {
    try {
        const habits = await prisma.habits.findMany({
            where: {
                user_id: req.user.user_id
            }
        });

        res.json(habits);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.post("/habits", authenticateToken, async (req, res) => {
    try {
        const {
        title,
        description,
        category,
        difficulty,
        frequency
    } = req.body;

        const habit = await prisma.habits.create({
            data: {
                user_id: req.user.user_id,
                title,
                description,
                category,
                difficulty,
                frequency
            }
        });

        res.json(habit);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.put("/habits/:id", authenticateToken, async (req, res) => {
    try {
        const habitId = Number(req.params.id);

        const {
            title,
            description,
            category,
            difficulty,
            frequency
        } = req.body;

        const updatedHabit = await prisma.habits.update({
            where: {
                habit_id: habitId,
                user_id: req.user.user_id
            },
            data: {
                title,
                description,
                category,
                difficulty,
                frequency
            }
        });

        res.json(updatedHabit);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.delete("/habits/:id", authenticateToken, async (req, res) => {
    try {
        const habitId = Number(req.params.id);

        const deletedHabit = await prisma.habits.delete({
            where: {
                habit_id: habitId,
                user_id: req.user.user_id
            }
        });

        res.json({
            message: "Habit deleted successfully",
            habit: deletedHabit
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.post("/register", async (req, res) => {
    try {
        const {
            username,
            email,
            password
        } = req.body;

        const existingUser = await prisma.users.findUnique({
            where: {
                email: email
            }
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.users.create({
            data: {
                username,
                email,
                password_hash: hashedPassword
            }
        });

        res.json({
            message: "User created successfully",
            user_id: user.user_id
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.post("/login", async (req, res) => {
    try {
        const {
            email,
            password
        } = req.body;

        const user = await prisma.users.findUnique({
            where: {
                email: email
            }
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                user_id: user.user_id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "24h"
            }
        );

        res.json({
            message: "Login successful",
            token: token,
            user_id: user.user_id,
            username: user.username
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.post("/habits/:id/complete", authenticateToken, async (req, res) => {
    try {
        const habitId = Number(req.params.id);

        const habit = await prisma.habits.findFirst({
            where: {
                habit_id: habitId,
                user_id: req.user.user_id
            }
        });

        if (!habit) {
            return res.status(404).json({
                message: "Habit not found"
            });
        }

        const log = await prisma.habit_logs.create({
            data: {
                habit_id: habitId,
                completed: true
            }
        });

        res.json({
            message: "Habit completed!",
            log
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.post("/forgot-password", async (req, res) => {

    try {

        const { email } = req.body;

        const user = await prisma.users.findUnique({
            where:{
                email: email
            }
        });

        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }

        const resetToken = jwt.sign(
            {
                user_id:user.user_id
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"15m"
            }
        );

        await prisma.users.update({
            where:{
                user_id:user.user_id
            },
            data:{
                reset_token:resetToken,
                reset_token_expiry:new Date(Date.now()+15*60*1000)
            }
        });

        res.json({
            message:"Password reset token created",
            resetLink: `http://localhost:5173/reset-password?token=${resetToken}`,
            token:resetToken
        });

    } catch(error){
        res.status(500).json({
            error:error.message
        });
    }

});

app.post("/reset-password", async(req,res)=>{
   
    try{

        const {
            token,
            newPassword
        } = req.body;

        const user = await prisma.users.findFirst({
            where:{
                reset_token:token
            }
        });

        if(!user){
            return res.status(400).json({
                message:"Invalid token"
            });
        }

        if(!newPassword){
            return res.status(400).json({
                message:"Password is required"
            });
        }

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        await prisma.users.update({
            where:{
                user_id:user.user_id
            },
            data:{
                password_hash:hashedPassword,
                reset_token:null,
                reset_token_expiry:null
            }
        });

        res.json({
            message:"Password updated successfully"
        });

    }catch(error){
        res.status(500).json({
            error:error.message
        });
    }
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});