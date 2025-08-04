const Category=require("../model/categories");
const Course=require("../model/Courses");
//create category
exports.createCategory=async(req,res)=>{
try{
    const {name,description}=req.body;
    if(!name||!description){
        return res.status(400).json({
            success:false,
            message:"All fields are required"
        })
    }
    const newCategory=await Category.create({name,description});
    res.status(200).json({
        success:true,
        message:"Category created successfully"
    })
}
catch(error){
    // console.log(error.message);
    return res.status(401).json({
        success:false,
        message:error.message
    })
}

}

//all categories
exports.getAllCategories=async(req,res)=>{
try{
    const tags=await Category.find({},{name:true,description:true});
    return res.status(200).json({
        success:true,
        tags
             })
}
catch(error){
    return res.status(401).json({
        success:false,
        message:error.message
    })
}

}

//category page details
exports.categoryPageDetails=async(req,res)=>{
    try{
        //fetch categoryid
        const {categoryId}=req.body;
        //validation
        const coursesOfCategory=await Category.findById(categoryId)
                                            .populate("course")
                                            .exec();
                                            
        if(!coursesOfCategory){
            return res.status(400).json({
                success:false,
                message:"Category does not exist"
            })
        }
        //courses for different categories

        //top selling courses-->no of students enrolled max && rating max
        const category=await Category.findById(categoryId)
                                    .populate({
                                        path:"course",
                                        select:"studentsEnrolled,ratingAndReview",
                                        populate:{
                                            path:"ratingAndReview",
                                            select:"averageRating"
                                        }
                                    })
                                    .exec();
        const topSellingCourses=coursesOfCategory.aggregate([
           { 
            $sort: {
                $max:"studentsEnrolled.length",
                $max:"ratingAndReview.averageRating"
            }
                }
                                     ])
                
        // different categories
        const diffCategories=await Category.find({
            _id:{$ne:categoryId}
        })
        .populate("course")
        .exec();

        return res.status(200).json({
            success:true,
            message:"Category page details fetched successfully",
            data: { 
            coursesOfCategory,
            topSellingCourses,
            diffCategories
                 }
        })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Couldn't fetch all category details"
        })
    }
}