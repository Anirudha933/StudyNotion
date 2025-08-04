const jwt=require("jsonwebtoken");
require("dotenv").config();
//middleware for authentication
exports.auth=async(req,res,next)=>{

    //extract token from header
    const token=req.body.token||req.cookies.token||req.header("Authorization")?.replace("Bearer ","");

    if(!token){
        return res.status(401).json(
            {
                success:false,
                message:"Please login first"
            }
        );
    }
    console.log("token: ",token);

    //verify if token is valid or not
    try{
        //here using jwt for authentication
        const decode=jwt.verify(token,process.env.JWT_SECRET);
        console.log("decode: ",decode);
        //we are inserting decoded token inside req because it will be helpfull in authorisation
        req.user=decode
        next()
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Token is invalid"});
        }
}


//isStudent

//middleware for authorisation
exports.isStudent=async(req,res,next)=>{
    try{
        const role=req.user.role;
        if(role!=="Student"){
            res.status(403).json({
                success:false,
                message:"This is the route for student"
            })
        }
        next();
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Role of the user couldn't be idenytified"
        })
    }
}

//isAdmin
exports.isAdmin=async(req,res,next)=>{
    try{
        const role=req.user.role;
        if(role!=="Admin"){
            res.status(500).json({
                success:true,
                message:"This is route is only for admins"
            })
        }
        next();
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Role of the user couldn't be identified"
            
        })
    }
}
//isInstructor
exports.isInstructor=async(req,res,next)=>{
    try{
        const role=req.user.role;
        if(role!=="Instructor"){
            res.status(202).json({
                success:true,
                message:"This is the route for instructors"
            })
        }
        next();
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Role of the user couldn't be idenytified"
        })
    }
}