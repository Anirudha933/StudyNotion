const express=require("express");
const app=express();
const cookieParser=require("cookie-parser");
const cors=require("cors");
const fileUpload=require("express-fileupload");
require("dotenv").config();
port=process.env.PORT||5000;
//middlewares
//data parser
app.use(express.json());
//cookieParser
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

//these middleware is used so that we can run frontend on backend
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use(fileUpload({
    useTempFiles:true,
    tempFileDir:"/tmp/"
}))

//connect to cloudinary
const {cloudinaryConnect}=require("./config/Cloudinary");
cloudinaryConnect();
//connect to database

const db=require("./config/db");
db();
//connect to routes
const courseRoutes=require("./routes/Courses");
const userRoutes=require("./routes/user");
const paymentRoutes=require("./routes/Payment");
const profileRoutes=require("./routes/profile");

app.use("/api/v1/courses",courseRoutes);
app.use("/api/v1/auth",userRoutes);
app.use("/api/v1/payment",paymentRoutes);
app.use("/api/v1/profile",profileRoutes);



//default route
app.get("/",(req,res)=>{
return res.json({
    success:true,
    message:"Server is running"
})
})

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})

