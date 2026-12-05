import React from "react";
import {Link, useNavigate} from "react-router-dom";
import { useResume } from "../context/ResumeContext";
import {FaHome, FaPalette, FaUserCircle, FaFileAlt, FaEdit, FaUser, FaSignOutAlt} from "react-icons/fa"

const Navbar = () => {
    const navigate = useNavigate();
    const {logout, isAutheticated, user} = useResume();

    const handleLogout = async() => {
        await logout();
        navigate("/login");
    }

    return <nav className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <Link to = "/" className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-linear-to-br from-red-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform duartion-200">
                    <span className="text-white font-black text-xl">R</span>
                </div>
                <span className="text-xl font-black text-slate-800 traking-tight">
                    Resume<span className="text-blue-600">D</span>
                </span>
            </Link>
            <div className="items-center flex gap-1 md:gap-2">
                <Link to="/" className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200">
                    <FaHome className="text-lg"/>
                    <span className="hidden sm:inline">Home</span>
                </Link>
                <Link to="/templates" className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200">
                    <FaPalette className="text-lg"/>
                    <span className="hidden sm:inline">Templates</span>
                </Link>
                {/* {isAutheticated && ( 
                <>
                    <Link to="my-resume" className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200">
                        <FaFileAlt className="text-lg"/>
                        <span className="hidden sm:inline">My Resumes</span>
                    </Link>
                    <Link to="/editor/new" className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200">
                        <FaEdit className="text-lg"/>
                        <span className="hidden sm:inline">New Resume</span>
                    </Link>
                </>
                )} */}

                <Link to = "/editor" className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl font-semibold text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200">
                    <FaEdit className = "text-lg" />
                    <div className="hidden sm:inline">Editor</div>
                </Link>

                {/* {isAutheticated ? <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 text-slate-600">
                        <FaUserCircle className = "text-lg"/>
                        <span className="hidden md:inline text-sm font-medium">{{user} || "User"}</span>
                    </div> 

                <button onClick={handleLogout} className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl font-semibold text-sm text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200">
                    <FaSignOutAlt className = "text-lg" />
                    <div className="hidden sm:inline">Logout</div>
                </button>
                </div>

                :
                <Link to = "/login" className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl font-semibold text-sm bg-slate-500 text-white hover:bg-slate-900 transition-all duration-200">
                    <FaUser className = "text-lg" />
                    <div className="hidden sm:inline">Login</div>
                </Link>
                } */}
            </div>
        </div>
    </nav>
};

export default Navbar;