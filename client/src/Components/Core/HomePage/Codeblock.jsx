import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import Button from './Button';
import { TypeAnimation } from 'react-type-animation';
const Codeblock = ({position,heading,subHeading,btn1,btn2,codeblock,codecolor}) => {
  return (
   <div className={`flex ${position} justify-between items-center mt-1 w-[100%] gap-4`}>

    {/* section-1 */}
        <div className='w-[100%] flex flex-col gap-5'>
            <div className='flex flex-col'>
            {heading}
            {subHeading}
            </div>
        
        <div className='flex flex-row mt-4 gap-4'>
            <Button active={btn1.active} linkto={btn1.linkto} >
                <div className="flex flex-row items-center justify-center gap-2">
                    {btn1.text}
                    <FaArrowRight />
                </div>
            </Button>
            <Button active={btn2.active} linkto={btn2.linkto} >
                    {btn2.text}
            </Button>
        </div>
        </div>

        {/* section-2 */}
        <div className='border-2 border-richblue-400 h-fit flex flex-row gap-1 w-[100%] bg-gradient-to-br from-richblack-800 via-richblack-900 to-richblack-800 p-2 rounded-md shadow-lg' >
            <div className='flex flex-col w-[10%] text-richblack-300 font-[7px]'>
                <p>1</p>
                <p>2</p>
                <p>3</p>
                <p>4</p>
                <p>5</p>
                <p>6</p>
                <p>7</p>
                <p>8</p>
                <p>9</p>
                <p>10</p>
                <p>11</p>
            </div>
            <div className={`w-[90%] ${codecolor}`}>
                <div className="text-left">
                    <pre style={{
                        margin: 0,
                        padding: 0,
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '14px',
                        lineHeight: '1.5',
                        whiteSpace: 'pre'
                    }}>
                        <TypeAnimation 
                        sequence={[codeblock, 5000,""]} 
                        repeat={Infinity}
                        cursor={true} 
                        omitDeletionAnimation={true}
                        style={{
                            display: 'inline',
                            textAlign: 'left'
                        }} 
                        />
                    </pre>
                </div>
            </div>
        </div>
   </div>
    
  )
}

export default Codeblock
