import React from 'react'
import { FaGraduationCap } from "react-icons/fa";
import { IoDiamond } from "react-icons/io5";
import { FaFistRaised } from "react-icons/fa";
import { FaLightbulb } from "react-icons/fa";
import timeLineImage from "../../../assets/photos/timeLineSection.jpg"

const timeLine=
[
    {
      logo: <FaFistRaised />,
      title: 'Leadership',
      description: 'Fully committed to the success company'
    },
    {
      logo: <FaGraduationCap />,
      title: 'Responsibility',
      description: 'Students will always be our top priority'
    },
    {
      logo: <IoDiamond />,
      title: 'Flexibility',
      description: 'The ability to switch is an important skill'
    },
    {
      logo: <FaLightbulb />,
      title: 'Solve the problem',
      description: 'Code your way to a solution'
    }
  ]
const TimeLineSection = () => {
   
  return (
    
    <div className='flex flex-row justify-center items-center mt-12'>
        <div className='w-11/12 flex flex-row items-center justify-center gap-6'>
            <div className='flex flex-col gap-3 w-[50%]'>
               {
                timeLine.map((item,index)=>{
                    return(
                        <div className='flex flex-row gap-4 items-center' key={index}>
                            <div className='text-2xl bg-richblack-500 rounded-full p-2'>{item.logo}</div>
                            <div className='w-[80%] flex flex-col justify-center gap-1'>
                                <div className='font-bold text-2xl'>{item.title}</div>
                                <div className='text-base'>{item.description}</div>
                            </div>
                        </div>
                    )
                })
               }
            </div>

            <div className='relative flex flex-col'>
               <div className="relative">
                   <div className="absolute rounded-lg z-10"></div>
                   <img height={700} width={600} src={timeLineImage} className='shadow-lg shadow-black rounded-lg'/>
               </div>
               <div className='flex flex-row absolute bottom-[-10%] left-[10%] bg-green-800 h-[80px] gap-3 p-2'>
                    <div className='flex flex-row items-center justify-center gap-4'>
                        <div className='font-bold text-3xl text-white'>10</div>
                        <p className='text-green-400 font-semibold'>Years of Experience</p>
                    </div>
                    <div className='flex flex-row items-center justify-center gap-4 border-l-4 border-green-500 p-2'>
                    <div className='font-bold text-3xl text-white'>25</div>
                    <p className='text-green-400 font-semibold'>Type Of Courses</p>
                    </div>
               </div>
            </div>

        </div>
    </div>
  )
}

export default TimeLineSection
