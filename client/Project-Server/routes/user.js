const express=require("express");
const router=express.Router();
const {sendOTP,signUP,LogIn,changePassword}=require("../Controller/Auth");
const {resetPasswordToken}=require("../Controller/ResetPassword");


router.post("/sendotp",sendOTP);
router.post("/signup",signUP);
router.post("/login",LogIn);
router.post("/changePassword",changePassword);
router.post("/resetpasswordtoken",resetPasswordToken);

module.exports=router