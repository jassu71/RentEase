require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const User = require("./models/User");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function resetPassword() {
  try {
    const password = await new Promise((resolve) => {
      rl.question("Enter your new admin password: ", resolve);
    });

    if (password.length < 8) {
      console.log("Password must contain at least 8 characters.");
      return;
    }

    await mongoose.connect(process.env.MONGO_URI);

    const user = await User.findOne({
      email: "jaswanth@example.com",
    });

    if (!user) {
      console.log("Admin account not found.");
      return;
    }

    user.role = "admin";
    user.password = await bcrypt.hash(password, 12);

    await user.save();

    console.log("Admin role corrected successfully!");
    console.log("Admin password reset successfully!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
}

resetPassword();