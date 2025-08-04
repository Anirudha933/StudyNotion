const cloudinary = require('cloudinary').v2;
require('dotenv').config();
exports.cloudinaryConnect=()=>{
    try{
        cloudinary.config({ 
            cloud_name: process.env.CLOUD_NAME, 
            api_key: process.env.API_KEY, 
            api_secret:process.env.API_SECRET
          });
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Couldn't connect to cloudinary"
        })
    }
}