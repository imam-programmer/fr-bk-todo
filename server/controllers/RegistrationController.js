const User = require("../models/UserModel");
const RegistrationController = async (req, res) => {
  const { fullName, email, password, confirmPassword } = req.body;
  if (!fullName || !email || !password || !confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "all filds are required",
    });
  }
  
  let data = new User({
    fullName: fullName,
    email: email,
    password: password,
  }).save();
  res.status(201).json({
    success: true,
    message: "Registration done",
  });
};
module.exports = RegistrationController;
