const {instance}=require("../config/razorpay");
const Course=require("../model/Courses.js");
const User=require("../model/User.js");
const mailSender = require("../utils/mailSender.js");
exports.payment=async(req,res)=>{
    try{
        //fetch courseId and userId from request body
        const {courseId}=req.body;
        const userId=req.user.id;
        //data validation
        if(!courseId){
            return res.status(400).json({
                success:false,
                message:"CourseId not found"
            })
        }
        //checking if user has already purchased the course or not
        const studentsEnrolled=await Course.findById(courseId).studentsEnrolled;
        const useridToObject=new mongoose.Schema.Types.ObjectId(userId);
        if(studentsEnrolled
            .includes(useridToObject)
        ){
            return res.status(400).json({
                success:false,
                message:"You have already purchased this course"
            })
        }
        //create order
        const amount=Course.findById(courseId).price;
        const options={  
            amount:amount*100,
            currency:"INR",
            receipt:Math.random(Date.now()).toString(),
            notes:{
                courseId:courseId,
                userId:userId
            }}
      try{
        const paymentResponse=await instance.orders.create({
         options
        })
        // console.log("Payment response of creating order: ",paymentResponse);
        return res.status(200).json({
            success:true,
            message:"Order created successfully",
            order:paymentResponse,
            courseName:Course.findById(courseId).title,
            courseDescription:Course.findById(courseId).description,
            thumbnail:Course.findById(courseId).thumbnail,
            price:paymentResponse.amount,
            orderID:paymentResponse.id,
            currency:paymentResponse.currency
        })
      }catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Payment couldn't be initiated"
        })
      }
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:error.message
        })
    }
}

exports.verifySignature=async(req,res)=>{
    try{
        const webhookSecret=process.env.RAZORPAY_WEBHOOK_SECRET;
        const signature=req.headers["x-razorpay-signature"];
        const shaHash=await createHmac("sha256",webhookSecret).update(JSON.stringify(req.body)).digest("hex");
        if(shaHash!==signature){
            return res.status(400).json({
                success:false,
                message:"Invalid signature received"
            })
        }
        //data entry of studentEnrolled in courses and user in Users collection
        const {courseId,userId}=req.body.payload.payment.entity.notes;
        const studentEnrolled=await Course.findByIdAndUpdate({courseId},
            {
                $push:{studentsEnrolled:userId}
            },
            {new:true}
        );
        if(!studentEnrolled){
            return res.status(400).json({
                success:false,
                message:"Course not found"
            })
        }
        const updateUser=await User.findByIdAndUpdate(userId,
            {
                $push:{courses:courseId}
            },
            {new:true}
        )
        const sendMail=await mailSender(updateUser.email,"Course Purchased Successfully",`You have successfully purchased the course ${Course.findById(courseId).title}`);
        return res.status(200).json({
            success:true,
            message:"Payment verified successfully"
        })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Payment couldn't be verified"
        })
    }
}