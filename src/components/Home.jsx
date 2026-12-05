import React from "react";
import { useNavigate } from "react-router-dom";
import { useResume } from "../context/ResumeContext";
import { FaArrowRight, FaBolt, FaCheckCircle, FaPalette, FaPallet, FaPlus, FaPrint, FaRocket, FaStar } from "react-icons/fa";

const Home = () => {
    const navigate = useNavigate();
    const {isAutheticated} = useResume();

    const handleCreateNew = async() => {
        if(isAutheticated){
            navigate("/editor/new");
        } else {
            navigate("/login");
        }
        await logout();
    }
    return <div className="min-h[calc(100vh-4rem)] flex-col items-center px-4 py-8 md:py-12 max-w-7xl mx-auto">
                <div className="flex flex-col items-center text-center max-w-5xl mx-auto w-full space-y-6 md:space-y-8">
                    <div className="inline-flex item-center gap-2 bg-blue-50 border-blue-200 px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-all duration-300">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                        </span>
                        <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">
                            Live preview
                        </span>
                    </div> 
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.1]">
                        Build professional <br className="hidden sm:block"/>
                        <span className="bg-linear-to-r from-red-600 via-indigo-600 to-pink-600 bg-clip-text text-transparent">
                            resumes instantly
                        </span>
                    </h1>
                    <p className="text-slate-500 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Choose from professionally designed templates, edit your content in real-time, & download print-ready PDFs in a single click
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 md:gap-4 pt-4">
                        <button onClick={() => navigate("/templates")} className="group bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 md:px-8 py-3.5   rounded-xl shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 transition-all duration-300 flex items-center gap-2 text-sm md:text-base">
                            <FaPalette className="text-lg" />
                            Browse Templates
                            <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300"/>
                        </button>

                        {/* <button onClick={handleCreateNew} className = "group bg-linear-to-r from-red-600 to-pink-600 hover:from-blue-700 hover:to-indigo text-white font-bold px-6 md:px-8 py-3.5 md:py-4 rounded-xl shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all duration-300 flex items-center gap-2 text-sm md:text-base"> */}
                        <button onClick={()=>navigate("/editor/new")} className = "group bg-linear-to-r from-red-600 to-pink-600 hover:from-blue-700 hover:to-indigo text-white font-bold px-6 md:px-8 py-3.5 md:py-4 rounded-xl shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all duration-300 flex items-center gap-2 text-sm md:text-base">
                            <FaPlus className="text-lg group-hover:rotate-90 transition-transform duration-300"/>
                            Create new Resume
                        </button>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 pt-4 text-sm text-slate-500">
                        <div className="flex items-center gap-2">
                            <FaCheckCircle className="text-green-500" />
                            <span>10+ Templates</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaCheckCircle className="text-green-500" />
                            <span>Real-Time Editing</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaCheckCircle className="text-green-500" />
                            <span>PDF Export</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaCheckCircle className="text-green-500" />
                            <span>Free to Use</span>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-3 md:grid-col-3 gap-6 pt-12 md:pt-16 w-full max-w-6xl">
                    <div className="group bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                        <div className="w-14 h-14 bg-linear-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                            <FaPalette className="text-pink-400 text-2xl"/>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2 text-lg">10+ Unique Templates</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">Professionally Designed layouts for every industry & career level.</p>
                    </div>
                    <div className="group bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                        <div className="w-14 h-14 bg-linear-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                            <FaBolt className="text-yellow-400 text-2xl"/>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2 text-lg">Real-time Editing</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">See your changes instantly. No refreshing needed.</p>
                    </div>
                    <div className="group bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                        <div className="w-14 h-14 bg-linear-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                            <FaPrint className="text-red-400 text-2xl "/>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2 text-lg ">PDF Ready</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">Print-optimized layouts for perfect A4 pages.</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6  max-w-4xl mt-12 md:mt-16 mx-auto">
                    <div className="bg-white p-4 md:p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-md transition-shadow duration-300">
                        <div className="text-2xl md:text-3xl font-black text-blue-600">10+</div>
                        <div className="text-xs md:text-sm text-slate-500 mt-1">Templates</div>
                    </div>
                    <div className="bg-white p-4 md:p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-md transition-shadow duration-300">
                        <div className="text-2xl md:text-3xl font-black text-blue-600">100%</div>
                        <div className="text-xs md:text-sm text-slate-500 mt-1">Free to Use</div>
                    </div>
                    <div className="bg-white p-4 md:p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-md transition-shadow duration-300">
                        <div className="text-2xl md:text-3xl font-black text-blue-600">Instant</div>
                        <div className="text-xs md:text-sm text-slate-500 mt-1">PDF Export</div>
                    </div>
                    <div className="bg-white p-4 md:p-6 rounded-xl border border-slate-200 shadow-sm text-center hover:shadow-md transition-shadow duration-300">
                        <div className="text-2xl md:text-3xl font-black text-blue-600">Live</div>
                        <div className="text-xs md:text-sm text-slate-500 mt-1">Preview</div>
                    </div>
                </div>

                <div className="mt-12 md:mt-16 w-full max-w-4xl mx-auto">
                    <div className="bg-linear-to-r from-blue-50/50 via-indigo-50/50 to-purple-50/50 rounded-2xl md:rounded-3xl p-6 md:p-8 text-center border border-blue-100/50 hover:shadow-xl transition-all duration-300">
                        <div className="flex items-center justify-center gap-1 md:gap-2 mb-3">
                            {[...Array(5)].map((_, i) => (
                                <FaStar key = {i} className="text-yellow-400 text-xl md:text-2xl"/>
                            ))}
                        </div>
                        <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">Ready to build your professional Resume?</h2>
                        <p className="text-slate-500 text-sm md:text-base mb-5 md:mb-6 max-w-md mx-auto">
                            Join professionals who created resumes from ResumeD.
                        </p>
                        {/* <button onClick={handleCreateNew} className="inline-flex items-center gap-2 bg-linear-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white font-bold px-6 md:px-8 py-3 md:py-3.5 rounded-xl shadow-lg shadow-blue-200 hover-shadow-blue-300 transition-all duration-300 text-sm md:text-base"> */}
                        <button onClick={() => navigate("/templates")} className="inline-flex items-center gap-2 bg-linear-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white font-bold px-6 md:px-8 py-3 md:py-3.5 rounded-xl shadow-lg shadow-blue-200 hover-shadow-blue-300 transition-all duration-300 text-sm md:text-base">
                            <FaRocket className="text-base md:text-lg"/>
                            Get Started Now
                        </button>
                        <p className="text-xs text-slate-400 mt-3">
                            Free Forever
                        </p>
                    </div>
                </div>
           </div>
};

export default Home;