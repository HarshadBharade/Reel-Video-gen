const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');


async function registerUser(req, res) {
  console.log("Body Received from Postman:", req.body);

  const { fullName, email, password } = req.body;

  const isUserAlreadyExists = await userModel.findOne({
    email,
  })

  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "User already exists",
    })
  }

  const hashedPassword = await bcrypt.hash(password,10);

  const user = await userModel.create({
    fullName,
    email,
    password:hashedPassword
  })


  const token = jwt.sign({
    id: user._id,
  },process.env.JWT_SECRET)

  res.cookie("token", token)

  res.status(201).json({
    message:"user Created Successfully",
    user:{
      _id: user._id,
      email: user.email,
      fullName: user.fullName
    }
  })

}

async function loginUser(req,res){

const {email, password} = req.body;

const user = await userModel.findOne({
  email
})

if(!user){
  return res.status(404).json({
    message:" Incorrect email or password"
  })
}

const isPasswordValid = await bcrypt.compare(password, user.password);

if(!isPasswordValid){
  return res.status(404).json({
    message:"Inavalid email or password"
  })
}

const token = jwt.sign({
  id: user._id,
}, process.env.JWT_SECRET)

res.cookie("token", token)

res.status(200).json({
  message:"user login successfully",
  user:{
    _id: user._id,
    email: user.email,
    fullName: user.fullName
  }
})

}

function logoutUser(req,res){
  res.clearCookie("token");
  res.status(200).json({
      message: "Your user has logged out"
  });
}

module.exports ={
  registerUser,
  loginUser,
  logoutUser
}
