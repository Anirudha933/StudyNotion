import React from 'react'
import { Link } from 'react-router-dom'

const Button = ({children,active,linkto}) => {
  return (
    <Link to={linkto}>
        <div className={`rounded-md transition-all duration-200 hover:scale-90 text-center px-3 py-[5px] shadow shadow-richblack-500 
        ${active?"bg-yellow-100 text-richblack-900":"bg-richblack-800 text-richblack-50" }`}>
            {children}
        </div>
    </Link>
  )
}

export default Button
