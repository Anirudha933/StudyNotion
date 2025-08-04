const Lecture=require("../model/Lecture");
const Topic=require("../model/Topics");
const { videoUploader } = require("../utils/videoUploader");
require("dotenv").config();
const cloudinary = require('cloudinary').v2;

//create Lecture
exports.Lecture=async(req,res)=>{
    try{
        //data fetch
        const {title,topicId,timeDuration,description}=req.body;
        const video=req.files.videofile;
        //data validation
        if(!title||!topicId||!video||!timeDuration||!description){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            })
        }
        //upload video in cloudinary
        const uploadVideo=await videoUploader(video,process.env.FOLDER_NAME);
        console.log("uploadVideo: ",uploadVideo);
        //create a lecture
        const newLecture=await Lecture.create({title,videoURL:uploadVideo.secure_url,timeDuration,description,cloudinaryPublic_id:uploadVideo.public_id});
        //insert lectureId in topic
        const updateLecture=await Topic.findByIdAndUpdate(
            topicId,
            {
                $push:{lectures:newLecture._id}
            },
            {new:true}
        )
        .populate("lectures")
        .exec();
        return res.status(200).json({
            success:true,
            message:"Lecture created successfully",
            updateLecture,
            newLecture
        })
        
    }
    catch(error){
        console.error(error.message);
        return res.status(401).json({
            success:false,
            message:"Error in creating successfully"
        })
    }
}

//update Lecture
exports.updateLecture=async(req,res)=>{
    try{
          //data fetch
          const {title,timeDuration,description}=req.body;
          const video=req.files.videofile;
          const {LectureId}=req.body; 
          //data validation
          if(!title||!LectureId||!video||!timeDuration||!description){
              return res.status(400).json({
                  success:false,
                  message:"All fields are required"
              })
          }
          const getCloudinaryPublic_id=await Lecture.findById(LectureId);
          //delete video from cloudinary
          await cloudinary.uploader.destroy(getCloudinaryPublic_id.cloudinaryPublic_id, { resource_type: 'video' });
          //upload video in cloudinary
          const uploadVideo=await videoUploader(video,process.env.FOLDER_NAME);
               
          const lectureDetails=await Lecture.findByIdAndUpdate(LectureId,{
            title,videoURL:uploadVideo.secure_url,timeDuration,description,cloudinaryPublic_id:uploadVideo.public_id
          },{new:true});
          return res.status(200).json({
              success:true,
              message:"Lecture updated successfully",
              lectureDetails
          })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Error in updating successfully"
        })
    }
}



exports.deleteLecture=async(req,res)=>{
    try{
        //data fetch
       const {lectureId}=req.body;
       //delete from cloudinary?????
       const getLecture=await Lecture.findById(lectureId);
       await cloudinary.uploader.destroy(getLecture.cloudinaryPublic_id, { resource_type: 'video' });
       ;
       //delete from database
       await Lecture.findByIdAndDelete(lectureId);

       return res.status(200).json({
           success:true,
           message:"Lecture deleted successfully"
       })
    }
    catch(error){
        console.log(error.message);
    }
}