import React from 'react'
import { FaFacebook, FaGithub, FaYoutube, FaTv } from "react-icons/fa";

const rightPart = [
    {
        title: "Subjects",
        links: [
            "AI",
            "Cloud Computing",
            "Code Foundations",
            "Computer Science",
            "Cybersecurity",
            "Data Analytics",
            "Data Science",
            "Data Visualization",
            "Developer Tools",
            "DevOps",
            "Game Development",
            "IT",
            "Machine Learning",
            "Math",
            "Mobile Development",
            "Web Design",
            "Web Development"
        ]
    },
    {
        title: "Languages",
        links: [
            "Bash",
            "C++",
            "C#",
            "Go",
            "HTML & CSS",
            "Java",
            "JavaScript",
            "Kotlin",
            "PHP",
            "Python",
            "R",
            "Ruby",
            "SQL",
            "Swift"
        ]
    },
    {
        title: "Career builder",
        links: [
            "Career paths",
            "Career services",
            "Interview prep",
            "Professional certification",
            "-",
            "Full Catalog",
            "Beta Content"
        ]
    },
    {
        title: "Company",
        links: [
            "About",
            "Careers",
            "Affiliates"
        ],
        socialLinks: [
            {
                icon: <FaFacebook />,
                link: "#"
            },
            {
                icon: <FaGithub />,
                link: "#"
            },
            {
                icon: <FaYoutube />,
                link: "#"
            },
            {
                icon: <FaTv />,
                link: "#"
            }
        ]
    }
]

const RightSection = () => {
    return (
        <div className='bg-richblack-800'>
            <div className='w-11/12 max-w-maxContent mx-auto flex flex-row justify-between gap-8 p-8'>
                {rightPart.map((section, index) => (
                    <div key={index} className='flex flex-col gap-3'>
                        <h3 className='font-semibold text-lg text-richblack-50'>
                            {section.title}
                        </h3>
                        <div className='flex flex-col gap-2'>
                            {section.links.map((link, linkIndex) => (
                                <p key={linkIndex} className='text-sm text-richblack-300 hover:text-richblack-50 cursor-pointer'>
                                    {link}
                                </p>
                            ))}
                            {section.socialLinks && (
                                <div className='flex gap-3 text-lg text-richblack-300'>
                                    {section.socialLinks.map((social, socialIndex) => (
                                        <a 
                                            key={socialIndex} 
                                            href={social.link}
                                            className='hover:text-richblack-50 transition-all duration-200'
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RightSection
