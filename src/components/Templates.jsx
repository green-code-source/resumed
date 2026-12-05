import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useResume } from "../context/ResumeContext";
import { TEMPLATES } from "../utils/templates";
import { FaArrowRight, FaPalette } from "react-icons/fa";

const Templates = () => {
    const navigate = useNavigate();
    const {templates, isAutheticated, fetchTemplates} = useResume();

    const [activeFilter, setActiveFilter] = useState("All");

    const categories = ["All", "Corporate", "Executive", "Tech", "Creative"];

    const templateList = templates.length > 0 ? templates : Object.values(TEMPLATES);

    const filterTemplates = activeFilter === "All" ?
    templateList : 
    templateList.filter((t) => t.category === activeFilter);

    const handleTemplateSelect = (templateId) => {
        // if (isAutheticated){
            navigate(`/editor/new?template=${templateId}`);
        // } else {
        //     navigate("/login");
        // }
    }

    // useEffect(()=> {
    //     const loadTemplates = async() => {
    //         if (templates.length === 0){
                // await fetchTemplates();
            // }
        // };
    //     loadTemplates();
    // }, [fetchTemplates, templates.length]);

    return ( 
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center max-w-2xl mx-auto mb-10 ">
            <h2 className="text-4xl font-black text-slate-900 traking-tight flex items-center justify-center gap-3">
                <FaPalette className="text-purple-500 "/>
                Select your Template
            </h2>
            <p className="text-slate-500 mt-2">{filterTemplates.length} Templates available. Select any to start editing</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
            {
                categories.map((cat) => (<button key = {cat} onClick = {()=> setActiveFilter(cat)} className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${activeFilter === cat 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"}`} >
                    {cat}
                </button>))
            }
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {
                filterTemplates.map((t) => (
                    <div key = {t.id} onclick ={() => handleTemplateSelect(t.id)} className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all dutarion-300 cursor-pointer hover:-translate-y-1">
                        <div className="relative aspect-[1/1.35] bg-slate-100 p-4 overflow-hidden">
                            <div className={`w-full h-full rounded-lg shadow-md bg-white overflow-hidden ${t.canvasClass}`} style={{padding : "12px", fontSize : "5px", lineHeight : "1.3"}} >
                                <div className={t.headerClass} 
                                style={{margin : t.id === "creative" || t.id === "charcoal" ? "-12px -12px 8px -12px" : "0 0 6px 0",
                                    padding : t.id === "creative" || t.id === "charcoal" ? "10px 12px" : "0 0 4px 0",
                                }}>
                                    <div className="h-2.5 w-20 bg-current rounded-sm opacity-85 mb-1"></div>
                                    <div className="h-1.5 w-12 bg-current rounded-sm opacity-40"></div>
                                </div>
                                <div className="space-y-1.5 mt-2">
                                    <div className="h-1.5 w-8 bg-current opacity-60 rounded-sm"></div>
                                    <div className="h-1 w-full bg-slate-200 rounded-sm"></div>
                                    <div className="h-1 w-11/12 bg-slate-200 rounded-sm"></div>
                                </div>
                                <div className="mt-3 space-y-1.5">
                                    <div className="h-1.5 w-10 bg-current opacity-60 rounded-sm"></div>
                                    <div className="flex justify-between">
                                        <div className="h-1 w-16 bg-slate-400 rounded-sm"></div>
                                        <div className="h-1 w-6 bg-slate-300 rounded-sm"></div>
                                    </div>
                                    <div className="h-1 w-full bg-slate-200 rounded-sm"></div>
                                </div>
                                <div className="mt-3">
                                    <div className="h-1.5 w-8 bg-current opacity-60 rounded-sm mb-1">
                                        <div className="h-1.5 w-6 bg-slate-100 border border border-slate-200 rounded-sm"></div>
                                        <div className="h-1.5 w-8 bg-slate-100 border border border-slate-200 rounded-sm"></div>
                                        <div className="h-1.5 w-5 bg-slate-100 border border border-slate-200 rounded-sm"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute top-3 right-3">
                                <span className="bg-white/90 backdrop-blur-sm text-slate-700 text-[10px] font-bold px-3 py-1 rounded-full shadow-sm border border-slate-200/50">{t.category}</span>
                            </div>
                            <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                                <button onClick={() => navigate(`/editor/new?template=${t.id}`)} className="bg-white text-slate-900 font-bold text-xs px-6 py-3 rounded-xl shadow-lg hover:bg-blue-50 hover:text-blue-600 transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 flex items-center gap-2" >
                                    Use Template
                                    <FaArrowRight className="text-xs" />
                                </button>
                            </div>
                        </div>
                        <div className="p-4 ">
                            <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">{t.icon}</span>
                                    <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors text-sm sm:text-base">{t.name}</h3>
                                </div>
                            </div>
                            <p className="text-xs text-slate-500 line-clamp-2">{t.description}</p>
                            <div className="flex flex-wrap gap-1 mt-2">
                                {t.tags?.slice(0, 2).map((tag, index) => (
                                    <span key = {index} className = "text-[8px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full" >{tag}</span>
                                ))}
                                {t.tags?.length > 2 && (
                                    <span className="text-[8px] text-slate-400" >+{t.tags.length - 2}</span>)}
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>

        {
            filterTemplates.length === 0 && (
            <div className="text-center py-12">
                <div className="text-6xl mb-4"><FaPalette/></div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">No Templates Found...</h3>
                <p className="text-slate-500">Try selecting a different category.</p>
            </div> 
        )}
    </div>
    );
};

export default Templates;