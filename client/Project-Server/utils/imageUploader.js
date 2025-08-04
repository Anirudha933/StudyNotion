const cloudinary = require('cloudinary').v2;

exports.imageUploader=async(file,folder,heigth,quality)=>{
    try{
        const options={folder}
        options.resource_type="image"
        if(height){
            options.height=height
        }
        if(quality){
            options.quality=quality
        }
        const result = await cloudinary.uploader.upload(file.tempFilePath,options)
        console.log("Cloudinary thumbnail upload: ",result);
        return result
    }
    catch(error){
        console.log(error.message);
       
    }
}