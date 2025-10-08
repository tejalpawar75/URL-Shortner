const mongoose = require("mongoose");
async function connectDB(){

  mongoose.connect("mongodb://localhost:27017/urlShortnerDB").then(()=>{
    console.log("Connection Successful");
}).catch((err)=>{
    console.log(err);
})
}
module.exports = connectDB;