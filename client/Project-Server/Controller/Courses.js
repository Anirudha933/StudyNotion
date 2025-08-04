const Category=require("../model/categories.js"); 
const user=require("../model/User.js");
const course=require("../model/Courses.js");
const { imageUploader } = require("../utils/imageUploader.js");
require("dotenv").config()
exports.createCourse = async (req, res) => {
    try {
       
        //data fetcth
      const {
            title,
            whatYouWillLearn,
            description,
            language,
            price,
            category
        } = req.body;
        const {thumbnail}=req.files;
        console.log("thumbnailFile: ",thumbnail);
        console.log("title: ",title);
        console.log("whatYouWillLearn: ",whatYouWillLearn);
        console.log("description: ",description);
        console.log("language: ",language);
        console.log("price: ",price);
        console.log("category: ",category);
      
        //console.log(req.body)
        //console.log(req.files)
    
        //data validation
        // if(!title||!whatYouWillLearn||!description||!language||!price||!thumbnail||!category){
        //     return res.status(400).json({
        //         success:false,
        //         message:"All fields are required"
        //     })
        // }
        
        //finding instructor with the help of instructor id
        const user_id=req.user.id;
        // const instructorDetails=await user.findById(user_id);
        if(!user_id){
            return res.status(404).json({
                success:false,
                message:"Instructor details not found"
            })
        }
       //check if tag is valid or not
       const existingCategory=await Category.findById(category);
       if(!existingCategory){
        return res.status(404).json({
            success:false,
            message:"Category not found"
        })
    }
    //upload tag to cloudinary
    const thumbnailImage=await imageUploader(thumbnail,process.env.FOLDER_NAME)
    console.log("thumbnailImage: ",thumbnailImage);
    //creating new course
    const newCourse=await course.create({
        title,
        whatYouWillLearn,
        instructor:user_id,
        description,
        language,
        price,
        thumbnail: thumbnailImage.secure_url,
        category:category
    })
   
    //add course entry in user schema
    const newInstructor=await user.findByIdAndUpdate(user_id,{
        $push:{
            courses:newCourse._id
        }
    },
    {new:true})
    //add course entry in Category schema
    await Category.findByIdAndUpdate(category,{
        $push:{
            course:newCourse._id
        }
    },
    {new:true})

    return res.status(200).json({
        success:true,
        message:"Course created successfully",
        newCourse
    })

    }

    catch (error) {
        console.log(error);
        console.error(error.message);
        return res.status(401).json({
            success: false,
            message: error.message
        })
    }
}

exports.getAllCourses=async(req,res)=>{
    try{
        const courses=await course.find({},{
            title:true,
            instructor:true,
            ratingAndReview:true,
            thumbnail:true,
            price:true,
            studentsEnrolled:true,
            Topics:true
        })
        .populate("instructor")
        .populate(
            {
                path:"Topics",
                populate:{
                    path:"lectures"
                }
            }
        )
        .exec();

        return res.status(200).json({
            success:true,
            message:"All courses fetched successfully",
            courses
        })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:error.message
        })
    }
}

exports.getCourseDetails=async(req,res)=>{
    try{
        const {courseId}=req.body
        const courses=await course.findById(courseId,{
            title:true,
            instructor:true,
            // ratingAndReview:true,
            thumbnail:true,
            price:true,
            // studentsEnrolled:true,
            Topics:true
        })
        .populate(
            {
                path:"instructor",
                populate: {
                    path:"courses",
                    populate:{
                        path:"Topics"
                    }
                }
            }
        )
        .populate("studentsEnrolled")
        .populate("ratingAndReview")
        .populate(
            {
                path:"Topics",
                populate:{
                    path:"lectures"
                }
            }
        )
        .exec();
        if(!courses){
            return res.status(401).json({
                success:false,
                message:"Course details cannot be fetched"
            })
        }

        return res.status(200).json({
            success:true,
            message:"All courses fetched successfully",
            courses
        })
    }
    catch(error){
        console.log(error.message);
    }
}