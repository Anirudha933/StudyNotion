import React, { useEffect, useState } from 'react'
import { FaStudiovinari } from "react-icons/fa";
import { Link, matchPath } from 'react-router-dom';
import { NavLink } from '../data/NavLinks';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaShoppingCart } from "react-icons/fa";
import { apiconnector } from '../../Services/apiConnector';
import {categories} from "../../Services/apis";
import { IoIosArrowDown } from "react-icons/io";
const Navbar = () => {
  const token = useSelector((state) => state.auth.token);
  const user = useSelector((state) => state.profile.user);
  const totalItems = useSelector((state) => state.cart.totalItems);

  const location = useLocation();
  const matchRoute = (link) => {
    return matchPath({ path: link }, location.pathname);
  }
  const [subLinks,setSubLinks]=useState([]);

  // const subLinks = [
  //   {
  //     title: "Python",
  //     link: "/courses/python"
  //   },
  //   {
  //     title: "Web Development",
  //     link: "/courses/webdevelopment"
  //   }
  // ]
  const fetchCatalog=async()=>{
    try{
      const result=await apiconnector("get",categories.CATEGORIES_API);
      console.log("Catalog data fetched: ",result);
      setSubLinks(result.data.tags);
  }
  catch(err){
    console.log("Catalog data couldnt be fetched",err);
  }
  }

  useEffect(() => {
    fetchCatalog();
  }, []);

  return (
    <div className='flex border-b-[1px] border-richblack-600 p-2'>
      <div className='flex flex-row w-11/12 items-center justify-around gap-3'>
        {/* logo */}
        <div className='flex flex-row items-center justify-center cursor-pointer'>
          <Link to={"/"}>
            <div className='flex flex-row items-center justify-center gap-3 text-white'>
              <FaStudiovinari />
              <div className='font-bold text-2xl text-white'>StudyNotion</div>
            </div>

          </Link>
        </div>
        {/* navbar */}
        <div className='flex flex-row items-center justify-center gap-3'>
          <ul className='flex flex-row items-center justify-center gap-3'>
            {
              NavLink.map((item, index) => {
                return (
                  <li key={index} className='list-none font-semibold text-white'>
                    {
                      item.title !== "Catalog" ? (
                        <Link to={item?.link}
                          className={`${matchRoute(item?.link) ? "text-yellow-50" : "text-white"}`}
                        >
                          {item.title}
                        </Link>
                      ) : (
                        <div className='relative group flex flex-row items-center justify-center'>
                          <div className='flex flex-row items-center gap-2'>
                            <p>{item.title}</p>
                            <IoIosArrowDown />
                          </div>
                          <div className="invisible absolute left-[50%] translate-x-[-37%] translate-y-[60%] 
                              flex-col rounded-md bg-richblack-5 p-4 text-richblack-900 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 lg:w-[300px] z-[9999]">

                            <div className="absolute left-[50%] top-0 translate-x-[-80%] translate-y-[-45%] 
                                h-6 w-6 rotate-45 rounded bg-richblack-5">
                            </div>
                            <div className='flex flex-col gap-2'>
                              {
                                subLinks.length ? (
                                  subLinks.map((subLink, index) => (
                                    <Link to={`/courses/${subLink.name}`} key={index}>
                                      <p className='p-2 bg-richblack-400 cursor-pointer rounded-md'>{subLink.name}</p>
                                    </Link>
                                  ))
                                ) : (
                                  <div></div>
                                )
                              }
                            </div>
                          </div>
                        </div>
                      )
                    }
                  </li>
                )
              })
            }
          </ul>
        </div>
        {/* logIn/SignUp */}
        <div className='flex flex-row items-center justify-center gap-3'>
          {
            token === null && <Link to="/login">
              <div className='font-semibold p-1 rounded-md bg-richblack-800 text-richblack-300 border-[1px] border-richblack-600'>LogIn</div>
            </Link>
          }
          {
            token === null && <Link to="/signup">
              <div className='font-semibold p-1 rounded-md bg-richblack-800 text-richblack-300 border-[1px] border-richblack-600'>SignUp</div>
            </Link>
          }
          {
            user !== 0 && user?.accType !== "Instructor" && user?.accType !== "Admin" &&
            (
              <Link to="/cart" className='relative'>
                <FaShoppingCart />
                {
                  totalItems > 0 && (
                    <span className='text-xs absolute top-[-10px] right-[-10px] bg-sky-700 text-white rounded-full p-2 w-4 h-4'>
                      {totalItems}
                    </span>
                  )
                }
              </Link>
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Navbar
