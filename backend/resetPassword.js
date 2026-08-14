const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function resetPassword() {

    const newPassword = "mypassword123";

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.users.update({
        where: {
            email: "nathan@test.com"
        },
        data: {
            password_hash: hashedPassword
        }
    });

    console.log("Password updated!");

}

resetPassword();