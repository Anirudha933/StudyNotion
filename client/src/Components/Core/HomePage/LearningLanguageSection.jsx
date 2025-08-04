import React from 'react'
import HighLightText from './HighLightText'
import LearningAnalytics from './LearningAnalytics'
import Button from './Button'

const LearningLanguageSection = () => {
  return (
    <div className='w-11/12'>
        <div className='flex flex-col mt-14 items-center justify-center'>
            <div>
                <h1 className='font-bold text-3xl'>Your Swiss Knife for <HighLightText text={"Learning any Language"} /></h1>
            </div>
            <div className=' flex flex-col items-center justify-center'>
              <div className='font-semibold text-sm text-richblack-600 mt-3'style={{whiteSpace:"pre"}}>
                <pre>
              {"Using spin making learning multiple languages easy, with 20+ languages realistic voice-over,\n                    progress tracking, custom schedule and more"}
                </pre>
              </div>
            </div>
            
          <LearningAnalytics/>
            <div className='mt-12'>
                 <Button active={true} linkto={"/signup"} >
                     Learn More
                   </Button>
            </div>
        </div>
      
    </div>
  ) 
}

export default LearningLanguageSection
