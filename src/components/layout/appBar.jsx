import { FaBars ,FaSearch,FaSun , FaMoon , } from "react-icons/fa";
import { RiNotification4Fill } from "react-icons/ri";
import imgProfile from "../../assets/images/profile.png"
export default function AppBar(){
    return (
        <header className="fixed top-5 right-8 px-6 w-265 h-18 bg-[#15263a] flex justify-between 
                           border border-[#343f52] rounded-2xl text-[#b5c0d3]">
            <article className="w-70 flex items-center">
                <span className="font-black p-3 hover:bg-[#15263a] rounded-full 
                                 transition-colors duration-500 cursor-pointer">
                    < FaBars className="text-xl rounded-full" />
                </span>
            </article>
            <article className="w-160 flex items-center justify-evenly">
                <div className="w-52 h-10 flex items-center gap-4 border border-[#343f52] px-4 
                                py-2 rounded-full hover:bg-[#15263a] duration-500 cursor-pointer">
                    <span className="hover:bg-[#15263a] duration-500 cursor-pointer"><FaSearch/></span>
                    <input className="w-40 outline-none  " type="search" name="search" id="search" placeholder="search"/>
                </div>
                <span className="font-black p-3 hover:bg-[#15263a] rounded-full 
                                 transition-colors duration-500 cursor-pointer">
                     <FaSun className="text-xltext-xl rounded-full"/> 
                </span>
                <span className="font-black p-3 hover:bg-[#15263a] rounded-full 
                                 transition-colors duration-500 cursor-pointer">
                    <RiNotification4Fill className="text-xl rounded-full"/>
                </span>
                <div className="profile gap-4 flex items-center hover:bg-[#15263a]
                                duration-500 cursor-pointer px-3 rounded-full">
                    <img className=" w-10 h-10 rounded-full" src={imgProfile} alt="" />
                    <div className="identify  ">
                        <h2 className="name text-[#e2eaf4] font-semibold">Mohammed Chahed</h2>
                        <p className="role">Admin</p>
                    </div>
                </div>
            </article>
        </header>
    );
}