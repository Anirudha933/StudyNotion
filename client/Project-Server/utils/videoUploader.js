const cloudinary = require('cloudinary').v2;

exports.videoUploader=async(file,folder)=>{
    try{
        const options={folder}
        options.resource_type="video"
        // if(height){
        //     options.height=height
        // }
        // if(quality){
        //     options.quality=quality
        // }
        const result = await cloudinary.uploader.upload(file.tempFilePath,options)
        console.log("Cloudinary video upload: ",result);
        return result
    }
    catch(error){
        console.log(error.message);
    }
}