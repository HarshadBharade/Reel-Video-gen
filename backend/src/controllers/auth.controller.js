const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const foodPartnerModel = require("../models/foodpartner.model");

async function registerUser(req, res) {
  console.log("Body Received from Postman:", req.body);

  const { fullName, email, password } = req.body;

  const isUserAlreadyExists = await userModel.findOne({
    email,
  });

  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "User already exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    fullName,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user Created Successfully",
    user: {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
    },
  });
}

async function loginUser(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({
    email,
  });

  if (!user) {
    return res.status(404).json({
      message: " Incorrect email or password",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(404).json({
      message: "Inavalid email or password",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "user login successfully",
    user: {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
    },
  });
}

function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "Your user has logged out",
  });
}

async function registerFoodPartner(req, res) {
  const { name, email, password } = req.body;

  const isAccountAlreadyExists = await foodPartnerModel.findOne({
    email,
  });
  if (isAccountAlreadyExists) {
    return res.status(400).json({
      message: "User Already exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const foodpartner = await foodPartnerModel.create({
    name,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign(
    {
      id: foodpartner._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user created successfully",
    foodpartner: {
      _id: foodpartner._id,
      email: foodpartner._email,
      name: foodpartner._name,
    },
  });
}

async function loginFoodPartner(req,res){
  const{email, password} = req.body;
  const foodpartner = await foodPartnerModel.findOne({
    email
  });
  if(!foodpartner){
    return res.status(404).json({
message:"user not found",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, foodpartner.password);

  if(!isPasswordValid){
    return res.status(404).json({
      message:"Password is incorrect",
    });
  }

  const token = jwt.sign(
    {
      id: foodpartner._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "user login successfully",
    user: {
      _id: foodpartner._id,
      email: foodpartner.email,
      fullName: foodpartner.fullName,
    },
  });

}

function logoutFoodPartner(req,res){
  res.clearCookie("token");
  res.status(202).json({
    message:"User Logout successfully",
  });
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner
};
