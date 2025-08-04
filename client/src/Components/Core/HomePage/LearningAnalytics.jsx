import React from 'react'
import { FaHtml5 } from "react-icons/fa";

const LearningAnalytics = () => {
  return (
    <div className='flex flex-row items-center justify-center gap-10 mt-10 relative'>
        {/* Progress Card */}
        <div className='w-[300px] bg-white p-4 rounded-lg shadow-lg shadow-black transform rotate-6 translate-x-[50px] z-[10]'>
            <div className='flex flex-col gap-4'>
                <div className='flex items-center gap-2 bg-blue-500 p-2 font-bold'>Know Your Progress</div>
                <div className='flex items-center gap-2 '>
                    <FaHtml5 className='text-3xl text-orange-500'/>
                    <p className='text-lg font-semibold'>HTML</p>
                </div>
                <p className='text-sm text-gray-500'>Your Current league</p>
                <div className='flex justify-between items-center'>
                    <div>
                        <p className='text-3xl font-bold'>420</p>
                        <p className='text-sm text-gray-500'>XP earned</p>
                    </div>
                    <div>
                        <p className='text-3xl font-bold'>1254</p>
                        <p className='text-sm text-gray-500'>minutes in app</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Compare Card */}
        <div className='w-[300px] bg-white p-4 rounded-lg shadow-lg shadow-black z-[20] transform -rotate-12'>
            <div className='flex flex-col gap-4'>
                <h3 className='text-lg font-semibold flex p-2 items-center bg-pink-100'>Compare with others</h3>
                <div className='flex flex-col gap-3'>
                    {/* User List */}
                    {['Wade Warren', 'Jane Cooper', 'Eleanor Pena', 'Ralph Edwards'].map((name, index) => (
                        <div key={index} className='flex items-center gap-3'>
                            <div className='w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500'></div>
                            <p className='text-gray-700'>{name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Calendar Card */}
        <div className='w-[300px] bg-white p-4 rounded-lg shadow-lg transform rotate-12 shadow-black translate-x-[-50px] z-[30]'>
            <div className='flex flex-col gap-4'>
                <h3 className='text-lg font-semibold bg-yellow-50 p-2 flex items-center'>Plan your lessons</h3>
                <div className='calendar-container'>
                    <div className='flex justify-between items-center mb-4'>
                        <p className='text-gray-700 font-medium'>December 2022</p>
                        <div className='flex gap-2'>
                            <button className='text-gray-400'>{'<'}</button>
                            <button className='text-gray-400'>{'>'}</button>
                        </div>
                    </div>
                    <div className='grid grid-cols-7 gap-2 text-sm text-richblack-500'>
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day, index) => (
                            <div key={index} className='text-center'>{day}</div>
                        ))}
                        {Array(31).fill(null).map((_, index) => (
                            <div key={index} className='text-center py-1 hover:bg-gray-100 rounded-full cursor-pointer'>
                                {index + 1}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default LearningAnalytics 