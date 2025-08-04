const express=require("express");
const router=express.Router();
const {auth,isStudent,isAdmin,isInstructor}=require("../Middlewares/auth");
const {createCategory,getAllCategories,categoryPageDetails}=require("../Controller/Category")
const {createCourse,getAllCourses,getCourseDetails}=require("../Controller/Courses")
const {createRatingAndReview,averageRating,getAllRatings}=require("../Controller/ratingAndreview")
const {createTopic,updateTopic,deleteTopic}=require("../Controller/Topics")
const {Lecture,updateLecture,deleteLecture}=require("../Controller/Lecture")

router.post("/createCategory",auth,isAdmin,createCategory)
router.get("/getAllCategories",getAllCategories)
router.post("/categoryPageDetails",categoryPageDetails)

router.post("/createCourse",auth,isInstructor,createCourse)
router.post("/addTopic",createTopic)
router.post("/topicUpdate",updateTopic)
router.delete("/topicDelete",deleteTopic)
router.post("/addLecture",Lecture)
router.post("/lectureUpdate",updateLecture)
router.delete("/lectureDelete",deleteLecture)
router.get("/getAllCourses",getAllCourses)
router.get("/getCourseDetails",getCourseDetails)

router.post("/createRatingAndReview",auth,isStudent,createRatingAndReview)
router.get("/averageRating",averageRating)
router.get("/getAllRatings",getAllRatings)

module.exports=router