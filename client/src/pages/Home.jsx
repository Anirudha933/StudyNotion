import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from "react-icons/fa";
import HighLightText from '../Components/Core/HomePage/HighLightText';
import Button from '../Components/Core/HomePage/Button';
import Banner from "../assets/videos/banner.mp4"
import Codeblock from '../Components/Core/HomePage/Codeblock';
import TimeLineSection from '../Components/Core/HomePage/TimeLineSection';
import LearningLanguageSection from '../Components/Core/HomePage/LearningLanguageSection';
import instructor from "../assets/photos/instructor.jpg"
import Footer from '../Components/Footer';
import { cardData } from '../Components/data/cardData';


const tags = ["Free", "New To Coding", "Most Popular", "Skills Paths", "Career Paths"];
const Home = () => {

    const [activeTag, setActiveTag] = useState(tags[0]);
    const [cards, setCards] = useState(cardData[0].courses);
    const [activeCard, setActiveCard] = useState(cardData[0].courses[0].heading);

    const setActive = (tag) => {
        setActiveTag(tag);
        const matchTag = cardData.filter((data) => data.tag === tag);
        if (matchTag) {
            setCards(matchTag[0].courses);
        }
        setActiveCard(matchTag[0].courses[0].heading);
    };

   


    return (
        <div>
            {/* section-1 */}
            <div className="group relative mx-auto flex flex-col w-11/12 items-center justify-center">
                <Link to={"/signup"}>
                    <div className='p-1 mt-16 rounded-full bg-richblack-800 text-richblack-200 transition-all duration-200 hover:scale-90 w-fit'>
                        <div className='flex flex-row items-center justify-center gap-2 transition-all duration-200 rounded-full group-hover:bg-richblack-900,text-richblack-100 px-8 py-[5px] text-sm shadow shadow-white'>
                            <p>Become an Instructor</p>
                            <FaArrowRight />
                        </div>
                    </div>
                </Link>

                <div className="text-center font-semibold flex flex-row items-center justify-center text-white text-2xl mt-6">
                    <p>Empower your future with<HighLightText text={"Coding Skills"} /></p>
                </div>

                <div className='w-[50%] text-center text-richblack-300 text-sm mt-6'>
                    With our online coding courses, you can learn at your own pace, from anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from instructors.
                </div>

                <div className='flex flex-row items-center justify-center gap-6  mt-4'>
                    <Button className="shadow shadow-white" active={true} linkto={'/signup'}>
                        Learn More
                    </Button>
                    <Button active={false} linkto={'/login'}>
                        Book a Demo
                    </Button>
                </div>

                <div className="mt-6 w-[60%] overflow-hidden rounded-md shadow-[0_0_30px] shadow-richblack-400">
                    <div className='bg-gradient-to-b from-transparent via-transparent to-yellow-400/50 pointer-events-none'>
                        <video
                            muted
                            autoPlay
                            loop
                            playsinline   
                            className="rounded-md w-full"
                        >
                            <source src={Banner} type="video/mp4" />
                        </video>
                    </div>
                </div>

                <div className="mt-10 w-10/12 flex flex-col items-start justify-around gap-2">
                    <Codeblock position={"lg:flex-row"} heading={
                        <div className='font-semibold text-white text-2xl mt-2'>
                            Unlock your <HighLightText text={"Coding Potential"} /> with our online courses.
                        </div>
                    }
                        subHeading={
                            <div className='text-richblack-300 text-sm font-semibold mt-5'>Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with 1  you.</div>
                        }
                        btn1={{ active: true, linkto: "/signup", text: "Try it yourself" }}
                        btn2={{ active: false, linkto: '/login', text: "Learn More" }}
                        codeblock={"<!DOCTYPE html>\n<html>\n<head>\n<title>Example</title>\n<link rel=\"stylesheet\" href=\"styles.css\"></head>\n<body>\n<h1><a href=\"/\">Header</a></h1>\n<nav>\n<a href=\"one\">One</a>\n<a href=\"two\">Two</a>\n<a href=\"three\">Three</a>\n</nav>"}
                        codecolor={"text-yellow-50"}
                    />
                </div>
                <div className="mt-10 w-10/12 flex flex-col items-start justify-around gap-2">
                    <Codeblock position={"lg:flex-row-reverse"} heading={
                        <div className='font-semibold text-white text-2xl'>
                            Start <HighLightText text={"coding in seconds."} />
                        </div>
                    }
                        subHeading={
                            <div className='text-richblack-300 text-sm font-semibold flex flex-col mt-2'>Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with 1  you.</div>
                        }
                        btn1={{ active: true, linkto: "/signup", text: "Continue Lesson" }}
                        btn2={{ active: false, linkto: '/login', text: "Learn More" }}
                        codeblock={"<!DOCTYPE html>\n<html>\n<head>\n<title>Example</title>\n<link rel=\"stylesheet\" href=\"styles.css\"></head>\n<body>\n<h1><a href=\"/\">Header</a></h1>\n<nav>\n<a href=\"one\">One</a>\n<a href=\"two\">Two</a>\n<a href=\"three\">Three</a>\n</nav>"}
                        codecolor={"text-yellow-50"}
                    />
                </div>

                {/* cards */}
                <div className='w-11/12 flex flex-col items-center justify-center gap-4 mt-10'>
                    <div className='flex flex-col items-center justify-center gap-2 font-bold text-white text-3xl w-[70%]'>
                        <p>
                            Unlock The <HighLightText text={"Power Of Code"} />
                        </p>
                        <p className='text-sm text-richblack-400'>
                            Learn to Build anything you can Imagine
                        </p>
                    </div>

             <div className='flex flex-row items-center justify-center gap-4 bg-richblack-800 p-2 px-4 rounded-full'>
                        {
                            tags.map((tag, index) => {
                                return (
                                    <div
                                        key={index}
                                        className={`flex flex-row items-center justify-center gap-2 px-4 py-2 cursor-pointer
                                        ${activeTag === tag ? 'bg-richblack-900 text-white' : 'text-richblack-200'} 
                                        rounded-full transition-all duration-200 hover:bg-richblack-900 hover:text-white`}
                                        onClick={() => setActive(tag)}
                                    >
                                        {tag}
                                    </div>
                                )
                            })
                        }
                    </div>
                    <div className='flex flex-row items-center justify-center gap-4 flex-wrap'>
                        {cards.map((card, index) => (
                            <div key={index} className={`w-[360px] p-4 bg-richblack-800 cursor-pointer relative
                                ${activeCard === card.heading ? 
                                    "bg-white shadow-[0_0_30px] shadow-richblack-400" : 
                                    "hover:bg-richblack-700 transition-all duration-200"
                                }`}
                                onClick={() => setActiveCard(card.heading)}
                            >
                                <h3 className={`text-lg font-semibold mb-2
                                    ${activeCard === card.heading ? "text-richblack-800" : "text-white"}`
                                }>{card.heading}</h3>
                                <p className={`mb-2 ${activeCard === card.heading ? "text-richblack-500" : "text-richblack-300"}`}>
                                    {card.description}
                                </p>
                                <div className={`flex justify-between items-center text-sm border-t border-dashed pt-2
                                    ${activeCard === card.heading ? "border-richblack-200" : "border-richblack-300"}`
                                }>
                                    <span className={activeCard === card.heading ? "text-richblack-500" : "text-richblack-300"}>
                                        Level: {card.level}
                                    </span>
                                    <span className={activeCard === card.heading ? "text-blue-500" : "text-yellow-50"}>
                                        Lesson {card.lessonNumber}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
            {/* section-2 */}
            <div className='flex flex-col items-center justify-center gap-4 w-[100%] bg-white mt-5'>
                <div className='homeBg h-[313px] w-[100%]'>
                    <div className='h-[150px]'></div>
                    <div className='w-11/12 flex flex-row justify-center gap-4'>
                        <Button active={true} linkto={'/signup'}>
                            <div className='flex flex-row items-center justify-center gap-2'>
                                Explore Full Catalog
                                <FaArrowRight />
                            </div>
                        </Button>
                        <Button active={false} linkto={'/login'}>
                            <div>
                                Learn More
                            </div>
                        </Button>
                    </div>
                </div>

                <div className='flex flex-col items-center justify-center gap-4 w-11/12 p-2'>
                    <div className='flex flex-row items-center justify-center gap-5'>
                        <div className='w-[30%] text-3xl font-semibold'>
                            <p>Get the sills you need for a <HighLightText text={"job that is in demand"} /></p>
                        </div>

                        <div className='w-[45%] flex flex-col gap-3 items-center'>
                            <p>The modern StudyNotion is the dictates its own terms. Today, to be a competitive specialist requires more than professional skills.</p>
                            <div className='w-fit mb-12'>
                                <Button active={true} linkto={'/signup'}>
                                    Learn More
                                </Button>
                            </div>
                        </div>

                    </div>
                </div>

                <TimeLineSection />

                <LearningLanguageSection />
                <div className='h-[70px] w-screen bg-white'></div>

            </div>
            {/* section-3 */}
            <div className='flex flex-col items-center justify-center'>
                <div className='mt-16 w-11/12 mx-auto flex flex-row items-center justify-center gap-7 bg-richblack-900'>
                    <div className='w-[50%] flex flex-row relative'>
                        {/* Background layers */}
                        <div className='absolute top-0 left-0 w-full h-full bg-white translate-x-[-15px] translate-y-[-15px] z-[10]'></div>
                        {/* <div className='absolute top-0 left-0 w-full h-full bg-richblack-5 rounded-lg transform translate-x-2 translate-y-2 '></div> */}
                        {/* Main image container */}
                        <div className='w-full overflow-hidden z-[20] relative shadow-lg shadow-richblack-500'>
                            <img
                                src={instructor}
                                alt="Instructor"
                                className='w-full h-full object-cover'
                            />
                        </div>
                    </div>
                    <div className='w-[40%] flex flex-col gap-4'>
                        <div className='text-4xl font-semibold text-white'>
                            Become an <HighLightText text={"Instructor"} />
                        </div>
                        <p className='text-richblack-300 font-medium'>
                            Instructors from around the world teach millions of students on StudyNotion. We provide the tools and skills to teach what you love.
                        </p>
                        <div className='w-fit'>
                            <Button active={true} linkto={'/signup'}>
                                <div className='flex items-center gap-2'>
                                    Start Teaching Today
                                    <FaArrowRight />
                                </div>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
            {/* footer */}
            <div>
                <Footer />
            </div>
        </div>
    )
}

export default Home
