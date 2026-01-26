import { NavLink , Link } from "react-router-dom";
import { MdSpaceDashboard } from "react-icons/md";
import { FaUser , FaSignOutAlt, FaChevronUp  } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa6";
import { IoCarSport } from "react-icons/io5";
import { RiReservedFill } from "react-icons/ri";
import { PiCityFill } from "react-icons/pi";
import imgProfile from "../../assets/images/profile.png"
import { useState } from "react";

export default function SideBar(){

    const [openUser , setOpenUser] = useState(false)
    return(
        <aside className="fixed top-5 left-5  bg-[#15263a] h-[calc(100vh-2.5rem)]
                          w-60 rounded-2xl text-[#d3d8e3] border border-[#343f52]
                          flex flex-col overflow-hidden ">
            <h1 className=" relative mt-5 text-center  font-bold text-2xl">CarRental Admin</h1>
            <div className="home mt-6 flex-1 overflow-y-auto  space-y-2 ">
                <Link  className="flex items-center gap-2 text-xl text-[#9cbad7] px-6 py-2 
                                relative overflow-hidden rounded-full
                                before:absolute before:top-0 before:left-0 
                                before:w-0 before:h-full before:bg-[#253662]/30 
                                before:transition-all before:duration-500 
                                hover:before:w-full hover:text-[#3172b2] rounded-l-xl">
                    <MdSpaceDashboard/>
                    Dashboard
                </Link>
                <div 
                    onClick={() => setOpenUser(prev => !prev)}
                    className="flex justify-between items-center  text-xl text-[#9cbad7] px-6 py-2 
                                relative overflow-hidden rounded-full
                                before:absolute before:top-0 before:left-0 
                                before:w-0 before:h-full before:bg-[#253662]/30 
                                before:transition-all before:duration-500 
                                hover:before:w-full hover:text-[#3172b2] rounded-l-xl">
                    <span className="flex gap-2">
                        <FaUser/>
                        Users
                    </span>
                    <span>
                        {openUser ? <FaChevronUp/> : <FaChevronDown/>}
                    </span>
                </div>
                {openUser && 
                    (<div className="ml-20 flex flex-col gap-2 mt-2">
                        <Link to="/users/clients" className="text-[#9cbad7] hover:text-[#3172b2]">
                            Clients
                        </Link>
                        <Link to="/users/agencies" className="text-[#9cbad7] hover:text-[#3172b2]">
                            Agencies
                        </Link>
                    </div>)
                }
                <Link to="/cars" className="flex items-center gap-2 text-xl text-[#9cbad7] px-6 py-2 
                                relative overflow-hidden rounded-full
                                before:absolute before:top-0 before:left-0 
                                before:w-0 before:h-full before:bg-[#253662]/30 
                                before:transition-all before:duration-500 
                                hover:before:w-full hover:text-[#3172b2] rounded-l-xl">
                    <IoCarSport/>
                    Cars
                </Link>
                <Link className="flex items-center gap-2 text-xl text-[#9cbad7] px-6 py-2 
                                relative overflow-hidden rounded-full
                                before:absolute before:top-0 before:left-0 
                                before:w-0 before:h-full before:bg-[#253662]/30 
                                before:transition-all before:duration-500 
                                hover:before:w-full hover:text-[#3172b2] rounded-l-xl">
                    <RiReservedFill/>
                    Reservations
                </Link>
                <Link className="flex items-center gap-2 text-xl text-[#9cbad7] px-6 py-2 
                                relative overflow-hidden rounded-full
                                before:absolute before:top-0 before:left-0 
                                before:w-0 before:h-full before:bg-[#253662]/30 
                                before:transition-all before:duration-500 
                                hover:before:w-full hover:text-[#3172b2] rounded-l-xl">
                    <PiCityFill/>
                    Cities
                </Link>
                
            </div>
            <div className="go-out flex items-center justify-around  
                            h-20 bg-[#253662] w-50 rounded-xl mx-3 mb-3">
                    <img className=" w-10 h-10 rounded-full" src={imgProfile} alt="" />
                    <div className="identify  ">
                        <h2 className="name text-[#e2eaf4] font-semibold"> Chahed</h2>
                        <p className="role">Admin</p>
                    </div>
                    <FaSignOutAlt className=" cursor-pointer text-[#166db3] "/>
            </div>
        </aside>
    );
    
}