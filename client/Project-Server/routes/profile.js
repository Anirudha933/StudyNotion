const express=require("express");
const router=express.Router();
const {auth,isStudent}=require("../Middlewares/auth");
const {updateProfile,deleteUser,getUser,updateProfilePic}=require("../Controller/profile")
const {resetPasswordToken,resetPassword}=require("../Controller/ResetPassword");

router.post("/updateProfile",auth,updateProfile);
router.put("/updateProfilePic",auth,updateProfilePic);
router.get("/getUser",auth,getUser);
router.delete("/deleteUser",auth,deleteUser);
router.post("/resetpasswordtoken",auth,resetPasswordToken);
router.post("/resetpassword",resetPassword);

module.exports=router