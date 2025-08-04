import React from 'react'
import { FaFacebook, FaGithub, FaYoutube, FaTwitter } from "react-icons/fa";
import { Link } from 'react-router-dom';

const leftPart = [
    {
        title: "StudyNotion",
        links: []
    },
    {
        title: "Company",
        links: ["About", "Careers", "Affiliates"],
        socialLinks: [
            { icon: <FaFacebook />, link: "#" },
            { icon: <FaGithub />, link: "#" },
            { icon: <FaTwitter />, link: "#" },
            { icon: <FaYoutube />, link: "#" }
        ]
    },
    {
        title: "Resources",
        links: [
        "Articles",
        "Blog",
        "Chart Sheet",
        "Code challenges",
        "Docs",
        "Projects",
        "Videos",
        "Workspaces"
      ]
    },
    {
        title: "Support",
        links: ["Help Center"]
    },
    {
        title: "Plans",
        links: [
        "Paid memberships",
        "For students",
        "Business solutions"
      ]
    },
    {
        title: "Community",
        links: [
        "Forums",
        "Chapters",
        "Events"
      ]
    }
  ]

const LeftSection = () => {
  return (
        <div className='bg-richblack-800'>
            <div className='w-11/12 pt-14 grid grid-cols-3 gap-8'>
                {/* First Column - Logo + Company + Social */}
                <div className='flex flex-col gap-3'>
                    {/* Logo */}
                    <div className='flex flex-row gap-3 items-center'>
                        <div className='flex flex-row items-center justify-center h-[32px] w-[32px] bg-white rounded-full text-richblack-800 font-bold text-2xl p-2'>
                            S
                        </div>
                        <h1 className='font-bold text-2xl text-white'>StudyNotion</h1>
                    </div>

                    {/* Company Links + Social */}
                    {leftPart.slice(1, 2).map((section, index) => (
                        <div key={index} className='flex flex-col gap-2'>
                            <h2 className='text-richblack-50 font-semibold text-[16px]'>{section.title}</h2>
                            <div className='flex flex-col gap-2 text-[14px] text-richblack-400'>
                                {section.links.map((link, linkIndex) => (
                                    <Link 
                                        key={linkIndex} 
                                        to={`/${link.toLowerCase()}`}
                                        className="hover:text-richblack-50 transition-all duration-200"
                                    >
                                        {link}
                                    </Link>
                                ))}
                            </div>
                            {section.socialLinks && (
                                <div className='flex gap-3 text-lg text-richblack-400 mt-2'>
                                    {section.socialLinks.map((social, socialIndex) => (
                                        <Link 
                                            key={socialIndex} 
                                            to={social.link}
                                            className="hover:text-richblack-50 transition-all duration-200"
                                        >
                                            {social.icon}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Second Column - Resources + Support */}
                <div className='flex flex-col gap-7'>
                    {leftPart.slice(2, 4).map((section, index) => (
                        <div key={index} className='flex flex-col gap-2'>
                            <h2 className='text-richblack-50 font-semibold text-[16px]'>{section.title}</h2>
                            <div className='flex flex-col gap-2 text-[14px] text-richblack-400'>
                                {section.links.map((link, linkIndex) => (
                                    <Link 
                                        key={linkIndex} 
                                        to="#"
                                        className="hover:text-richblack-50 transition-all duration-200"
                                    >
                                        {link}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Third Column - Plans + Community */}
                <div className='flex flex-col gap-7'>
                    {leftPart.slice(4).map((section, index) => (
                        <div key={index} className='flex flex-col gap-2'>
                            <h2 className='text-richblack-50 font-semibold text-[16px]'>{section.title}</h2>
                            <div className='flex flex-col gap-2 text-[14px] text-richblack-400'>
                                {section.links.map((link, linkIndex) => (
                                    <Link 
                                        key={linkIndex} 
                                        to="#"
                                        className="hover:text-richblack-50 transition-all duration-200"
                                    >
                                        {link}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
  </div>
  )
}

export default LeftSection
