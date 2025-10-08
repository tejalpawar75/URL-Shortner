const express=require('express');
const dotenv=require('dotenv');
const cors=require('cors');
const connectDB=require('./connection')
const Router =require('./Routes/url')
dotenv.config();

const app=express();
app.use(express.json());
app.use(cors());

app.use('/',Router)

const port=process.env.PORT;

connectDB();

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});  
