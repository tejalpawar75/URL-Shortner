//controller will have function that gets reurned to the routes file
//it will have the logic of what to do when a particular route is hit
const {nanoid}=require("nanoid")
const mongoose =require("mongoose")

const URL=require("../Model/url")


async function generateShortURL(req,res){
    try{

if(!req.body.longURL){
    return res.status(400).send("URL is Missing !!! ");
}


const {longURL}=req.body;

  let existing = await URL.findOne({ longURL });
    if (existing) {
      return res.json({ shortURL: existing.shortURL });
    }


const newURL=new URL({
    shortURL:nanoid(7),
    longURL
})
await newURL.save()
res.send(newURL);
}
catch(err){
    console.log(err)
    res.status(500).send("Something went wrong")
}
}

async function redirectURL(req,res){
    try{
        
        const shortURL=req.params.shortURL;

        const redirectedURL=await URL.findOneAndUpdate(
            {
                shortURL
            },{
               $inc:{totalClicks:1},
                timestamp:Date.now()
            }
        )
        if(!redirectedURL){
            return res.status(400).send("No matching URL Found !!! ");
        }

         res.redirect(redirectedURL.longURL);
    }
    catch(err){
        return res.send(err)
    }
}

async function getallURLs(req,res){
    try{
        res.send(await URL.find({}));
    }
    catch(err){
        res.status(500).send("Failed to fetch all URLs")
    }
}
module.exports={generateShortURL,redirectURL,getallURLs};