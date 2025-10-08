const route=require("express").Router()
const {generateShortURL,redirectURL,getallURLs}=require('../Controller/url.js')

route.get('/',(req,res)=>{
    res.send("Welcome to URL Shortner")
})
route.post('/url/shortURL',generateShortURL);
route.get("/url/getAll",getallURLs);
route.get("/:shortURL",redirectURL)

module.exports=route;