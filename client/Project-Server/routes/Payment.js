const express=require("express");
const router=express.Router();
const {auth,isStudent}=require("../Middlewares/auth");

const {payment,verifySignature}=require("../Controller/Payment");

router.post("/payment",auth,isStudent,payment);
router.post("/verifySignature",verifySignature);

module.exports=router