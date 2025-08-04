import React from 'react'
import LeftSection from './Core/HomePage/LeftSection'
import RightSection from './Core/HomePage/RightSection'


const Footer = () => {
   
  return (
    <div className='bg-richblack-800 mt-12 flex flex-col gap-4 p-3'>
    <div className='flex flex-row justify-center' >
    
       <div >
       {/* left footer */}
      <LeftSection/>
       </div>
        <div className='border-l-[1px] border-richblack-600'>
        {/* right footer */}
        <RightSection/>
        </div>
    </div>
    <div>
            <div className='flex flex-row gap-4 text-richblack-600 text-sm'>
                <a>Privacy Policy</a>
                <a>Cookie Policy</a>
                <a>Terms</a>
            </div>
        </div>
    </div>
  )
}

export default Footer
