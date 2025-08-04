const Topic=require("../model/Topics");
const course=require("../model/Courses");

exports.createTopic=async(req,res)=>{
    try{
        //data fetch
        const {title,courseId}=req.body;
        //data validation
        if(!title||!courseId){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            })
        }
        //create a topic
        const newTopic=await Topic.create({title});
        //insert topicId in course
        const courseUpdate=await course.findByIdAndUpdate(courseId,
            {
                $push:{Topics:newTopic._id}
            },
            {new:true}
        ).
        populate("Topics")
        .populate("Topics.lectures")
        .exec();
        //populate the topic and also lectures if present
       
        return res.status(202).json({
            success:true,
            message:"Topic created successfully",
            courseUpdate
        })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Error in creating a topic"
        })
    }
}

//update topic
exports.updateTopic=async(req,res)=>{
    try{
           //data fetch
           const {title,topicId}=req.body;
           //data validation
           if(!title||!topicId){
               return res.status(400).json({
                   success:false,
                   message:"All fields are required"
               })
           }
        //update data in topic
        const courseUpdate=await Topic.findByIdAndUpdate(topicId,{
            title
        },
        {new:true}
    )   
           return res.status(202).json({
               success:true,
               message:"Topic updated successfully",
               courseUpdate
           })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Error in updating a topic"
        })
    }
}

exports.deleteTopic=async(req,res)=>{
    try{
        //get ID -getting id in params
        const {topicId}=req.body;
        console.log("topicId: ",topicId);
         ;
        await Topic.findByIdAndDelete(topicId);
        //do we need to delete from course schema??????
        return res.status(202).json({   
            success:true,
            message:"Topic deleted successfully"
        })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Error in deleting a topic"
        })
    }
}