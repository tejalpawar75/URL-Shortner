const mongoose = require('mongoose');

const URLSchema=new mongoose.Schema(
    {
    longURL:{
        type:String,
        required:true,
        unique:true
    },
    shortURL:{
        type:String,
        // required:true
    },
    timestamp:{
        type:Date,
        default:Date.now
    },
    totalClicks:{
        type:Number,
        default:0
    }
}
)

const URL=mongoose.model('URL',URLSchema);
module.exports=URL;