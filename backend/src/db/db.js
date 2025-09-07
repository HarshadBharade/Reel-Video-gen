const mongoose = require('mongoose')


function connectDB(){
  mongoose.connect(process.env.MONGODB_URI)
  .then(()=>{
    console.log("database is connected");
  })
  .catch((err)=>{
    console.log("database is not connected", err);
  })
}

module.exports = connectDB; 