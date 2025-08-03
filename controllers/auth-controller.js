const bcrypt = require('bcryptjs');
const User = require("../models/user");

const registerUser = async (req, res) => {
  try {
    //user information for request body
    const { username, email, password, role } = req.body;
    //check if the user already exists
    const existingUser = await User.findOne({ $or: [{ username, email } ]});
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
        
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //create a new user
    const newlyCreatedUser = await User.create({
      username,
      email,
      password: hashedPassword,
      role: role || "user",
    });

    await newlyCreatedUser.save();
    if (newlyCreatedUser) {
      res.status(200).json({
        success: true,
        message: "User registered successfully!",
      });
    } else {
      res.status(400).json({
        success: false,
        message: "Unable to register user! please try again.",
      });
    }
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const loginUser = async (req, res) => {};
const changePassword = async (req, res) => {};

module.exports = {
  registerUser,
  loginUser,
  changePassword,
};
