import React, { useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useResume } from "../context/ResumeContext";
import { TEMPLATES } from "../utils/templates";
import toast from "react-hot-toast";
import { FaArrowLeft, FaBookOpen, FaBriefcase, FaEnvelope, FaFilePdf, FaPhone, FaPlus, FaRegSave, FaRocket, FaSpinner, FaTrash, FaTrophy } from "react-icons/fa";
import { FiBriefcase, FiCode, FiUser } from "react-icons/fi";
import {useReactToPrint} from 'react-to-print';

const EditorPrintComponent = React.forwardRef(
    ({resumeData, selectedTemplate}, ref ) => {
    const currentStyle = TEMPLATES[selectedTemplate] || TEMPLATES['modern']
    const skillsArray = resumeData.skills ? 
    resumeData.skills.split(",").map((s) => s.trim()).filter((s) => s !== "") 
    : [];

    return (
        <div ref={ref} className="resume-print-wrapper" style={{width : "210mm", minHeight : "297mm", background : "white", padding : "0", margin : "0 auto",}}>
            <style>
                {`
                    @media print {
                        body : {
                            margin : 0;
                            padding : 0;
                            background : white;
                        }
                        .resume-print-wrapper {
                            width : 100%;
                            min-height : 100vh;
                            box-shadow : none !important;
                        }
                        * {
                            -webkit-print-color-adjust: exact !important;
                            print-color-adjust: exact !important;
                            color-adjust: exact !important;
                        }
                        .border, border-t, border-b, border-l, border-r {        
                            print-color-adjust: exact !important;
                        }
                    }
                    .resume-print-wrapper {
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                        color-adjust: exact !important;
                    }
                `}
            </style>
            <div className={currentStyle.canvasClass || ""} style={{display : "flex", flexDirection : "column", width : "100%", minHeight : "100%", padding : currentStyle.canvasClass?.includes("p-[") ? "" : "15mm"}}>
                <div className={currentStyle.headerClass || "" } >
                        <h3 className={currentStyle.nameClass || "text-2xl font-bold "}>
                            {resumeData.personalInfo.fullname || "Your Name"}
                        </h3>
                        <p className={currentStyle.roleClass || "text-lg"}>
                            {resumeData.personalInfo.role || "Professional Title"}
                        </p>
                        <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600 mt-2 print:text-slate-600">
                            {resumeData.personalInfo.email && (
                                <span className="flex justify-center align-center gap-2">
                                    <FaEnvelope /> {resumeData.personalInfo.email}
                                </span>
                            )}
                            {resumeData.personalInfo.phone && (
                                <span className="flex justify-center align-center gap-2">
                                    <FaPhone /> {resumeData.personalInfo.phone}
                                </span>
                            )}
                        </div>
                    </div>

                    {
                        resumeData.personalInfo.about && (
                            <div className="mt-2">
                                <h2 className={currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>About Me</h2>
                                <p className="text-xs text-slate-600 mt-1 leading-relaxed whitespace-pre-line">
                                    {resumeData.personalInfo.about}
                                </p>
                            </div>
                        )
                    }
                    {
                      skillsArray.length > 0 && (
                        <div className="mt-2 ">
                            <h2 className={ currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>Skills</h2>
                            <div className={currentStyle.skillContainer || "flex flex-wrap gap-1"}>
                                {skillsArray.map((skill, index) => (
                                    <span key = {index} className={currentStyle.skillBadge || "bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs"}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                      )  
                    }

                    {
                        resumeData.experience && resumeData.experience.length > 0 && (
                            <div className="mt-2 ">
                                <h2 className={currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>
                                    Experience
                                </h2>
                                <div className="space-y-3 ">
                                    {resumeData.experience.map((exp) => (
                                        <div key={exp._id || exp.id} className="text-sm">
                                            <div className="flex justify-between font-bold text-slate-800">
                                                <span>
                                                    {exp.role || "Role"}{" "}
                                                    <span className="font-normal text-slate-400 ">@</span>
                                                    {exp.company || "Company"}
                                                </span>
                                                <span className="text-xs font-normal text-slate-500">{exp.duration}</span>
                                            </div>
                                            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed whitespace-pre-line">{exp.summary}</p>
                                        </div>
                                    ))
                                    }
                                </div>
                            </div>
                        )
                    }
                    {
                        resumeData.projects && resumeData.projects.length > 0 && (
                            <div className="mt-2">
                                <h2 className={currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>Projects</h2>
                                <div className="space-y-3 ">
                                    {resumeData.projects.map((prj) => (
                                        <div key={prj._id || prj.id} className="text-sm">
                                            <div className="flex justify-between font-bold text-slate-800">
                                                <span>
                                                    {prj.title || "Title"}{" "}
                                                    <span className="font-normal text-slate-400 ">
                                                        {prj.tech || "tech"}
                                                    </span>
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed whitespace-pre-line">{prj.details}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    }

                    {
                        resumeData.education && resumeData.education.length > 0 && (
                            <div className="mt-2">
                                <h2 className={currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>Education</h2>
                                <div className="space-y-3 ">
                                    {resumeData.education.map((edu) => (
                                        <div key={edu._id || edu.id} className="text-sm flex justify-between items-start">
                                            <div className="">
                                                <div className="font-bold text-slate-800">
                                                    {edu.degree || "Degree"}
                                                </div>
                                                <div className="text-xs text-slate-500">
                                                    {edu.school || "Institute"}
                                                </div>
                                            </div>
                                            <span className="text-xs text-slate-500 ">
                                                {edu.duration || ""}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    }
                    {
                        resumeData.achievements && resumeData.achievements.length > 0 && (
                            <div className="mt-2">
                                <h2 className={currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>Achievements</h2>
                                <div className="space-y-3 ">
                                    {resumeData.achievements.map((ach) => (
                                        <div key={ach._id || ach.id} className="text-sm flex justify-between items-start">
                                            <div className="">
                                                <div className="font-bold text-slate-800">
                                                    {ach.award || "Award"}
                                                </div>
                                                <div className="text-xs text-slate-500">
                                                    {ach.about || "About"}
                                                </div>
                                            </div>
                                            <span className="text-xs text-slate-500 ">
                                                {ach.rank || ""}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    }
            </div>
        </div>
    )
})

const Editor = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const {id} = useParams();
    const {isAuthenticated, currentResume, setCurrentResume, createResume, updateResume, fetchResume, loading} = useResume();

    const templateParam = searchParams.get("template");

    const [selectedTemplate, setSelectedTemplate] = useState(templateParam || "modern");

    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isNewResume, setIsNewResume] = useState(!id);
    const [isPrinting, setIsPrinting] = useState(false);
    const printRef = useRef();

    const [resumeData, setResumeData] = useState({
        personalInfo : {
            fullname : "",
            role : "",
            email : "",
            phone : "",
            about : "",
        },
        experience : [],
        education : [],
        projects : [],
        achievements : [],
        skills : "",
    });

    useState(()=>{
        const loadResume = async() => {
            if(id){
                setIsLoading(true);
                try {
                    const data = await fetchResume(id)
                    if(data){
                        setResumeData({
                            personalInfo : data.personalInfo || {
                                fullname : "",
                                role : "",
                                email : "",
                                phone : "",
                                about : "",
                            },
                            experience : data.experience || [],
                            education : data.education || [],
                            projects : data.projects || [],
                            skills : data.skills || "",
                            achievements : data.achievements || [],
                        });

                        if(TEMPLATES(data.templateId)){
                            setSelectedTemplate(data.templateId)
                        } else {
                            console.warn(`Template ${data.templateId} not found, using modern`);
                            setSelectedTemplate("modern");
                        }
                    }
                } catch (error) {
                    console.log("Resumes Fetching Error : ", error)
                } finally {
                    setIsLoading(false)
                }
            }
        }

        if(id && isAuthenticated){
            loadResume()
        } 
        // else {
        //     setIsLoading(false)
        // }

    },[id, isAuthenticated])

    useState(() => {
        if(isNewResume){
            setCurrentResume(null)
        }
    }, [isNewResume, setCurrentResume]);

    const currentStyle = TEMPLATES[selectedTemplate] || TEMPLATES["modern"] || {
        canvasClass : "",
        headerClass : "",
        nameClass : "text-2xl font-bold",
        roleClass : "text-lg",
        headingClass : "text-sm font-bold border-b border-slate-200 pb-1 mb-1",
        skillContainer : "flex flex-wrap gap-1",
        skillBadge : "bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs"
    };

    const skillsArray = resumeData.skills ? 
    resumeData.skills.split(",").map((s) => s.trim()).filter((s) => s !== "") 
    : [];

    const handleInputChange = (section, field, value) => {
        setResumeData((prev) =>({
            ...prev,
            [section] : {...prev[section], [field] : value},
        }))
    }

    const handleListChange = (section, itemId, field, value) => {
        setResumeData((prev) =>({
            ...prev,
            [section] : prev[section].map((item) => item._id === itemId || item.id === itemId ? {...item, [field] : value} : item)
        }))
    }
    
    const addListItem = (section, emptyObject) => {
        setResumeData((prev) =>({
            ...prev,
            [section] : [...prev[section] ,{id : Date.now(), ...emptyObject}]
        }))
    }
    
    const removeListItem = (section, itemId) => {
        setResumeData((prev) =>({
            ...prev,
            [section] : prev[section].filter((item) => item._id !== itemId && item.id !== itemId)
        }))
    }

    const handleSave = async() => {
        setIsSaving(true);
        const dataToSave = {
            ...resumeData,
            templateId : selectedTemplate,
            title : resumeData.personalInfo.fullname || "Untitled Resume",

        };

        let result;
        if(id){
            result = await updateResume(id, dataToSave);
        } else if (currentResume?._id && !isNewResume) {
            result = await updateResume(currentResume?._id, dataToSave);
        } else {
            result = await createResume(dataToSave);
        }

        setIsSaving(false)
        if(result){
            setCurrentResume(result);
            if(isNewResume){
                setCurrentResume(false);
                navigate(`/editor/${result._id}`, {replace : true})
            }
            // toast.success("Resume save Success")
        }
    }

    const handleBack = () => {
        if(id){
            navigate("/my-resumes")
        } else {
            navigate("/templates")
        }
    }

    const handlePrint = useReactToPrint({
        contentRef : printRef,
        documentTitle : resumeData.personalInfo.fullname || "Resume",
        onBeforeGetContent : () => {
            setIsPrinting(true);
        },
        onAfterPrint : () => {
            setIsPrinting(false);
        },
        onPrintError : (err) => {
            console.error("Print Error : ", err );
            toast.error("Print : Failed, try again.");
            setIsPrinting(false);
        },
        pageStyle : `
            @page {
                margin : 0;
                size : A4;
            }
            * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
                color-adjust: exact !important;
            }
        `,
    })

    const handlePrintResume = () => {
        setTimeout(()=>{
            handlePrint()
        }, 100)
    }

    if(isLoading){
        return (<div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
            <div className="text-center">
                <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4"/>
                <p className="text-slate-500">Loading Resume...</p>
            </div>
        </div>)
    }

    return (<div className="min-h-screen bg-slate-50">
        <div className="" style={{position : "absolute", left : "-9999px", top : "-9999px"}}>
            {/* Print */}
            <EditorPrintComponent ref={printRef} resumeData = {resumeData} selectedTemplate = {selectedTemplate}/>
        </div>

        {/* Editor */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200/80 p-4 flex flex-col md:flex-row justify-between items-center gap-4 print:hidden sticky top-0 z-40 shadow-sm">
            <div className="flex items-center gap-4 w-full md:w-auto flex-wrap ">
                <button onCanPlay={handleBack} className="flex items-center gap-2 bg-slate-100 text-slate-600 px-4 py-2.5 rounded-xl hover:bg-slate-200 font-semibold text-sm transition-all duration-200">
                    <FaArrowLeft  />
                    Back
                </button>
                <div className="flex items-center gap-2 ">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider ">
                            Template :
                        </span>
                        <select value={selectedTemplate} onChange={(e) => setSelectedTemplate(e.target.value)} className="px-3 py-2 text-sm font-semibold border border-slate-200 rounded-xl bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer min-w-40 ">
                            {
                                Object.keys(TEMPLATES).map((key => (
                                    <option key = {key} value = {key}>
                                        {TEMPLATES[key].name || key}
                                    </option>
                                )))
                            }
                        </select>
                </div>
                {(id && <span className="text-xs text-slate-400 bg-slate-100 px-3 px-3 py-1 rounded-full ">
                    Editing : {resumeData?.personalInfo?.fullname || "Untitled"}
                </span>)}
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
                {/* <button onClick={handleSave} disabled = {isSaving} className="flex-1 md:flex-none bg-green-600 text-white px-6 py-2.5 rounded-xl shadow-md hover:bg-green-700 font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed " >
                    {isSaving ? (<>
                        <FaSpinner className="animate-spin" />
                        Saving...
                    </> 
                    ): (<>
                        <FaRegSave />
                        Save
                    </>)}
                </button> */}
                <button disabled={isPrinting} onClick={handlePrintResume} className="flex-1 md:flex-none bg-blue-600 text-white px-6 py-2.5 rounded-xl shadow-md hover:bg-blue-700 font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 ">
                    {isPrinting ? (<>
                        <FaSpinner className="animate-spin" />
                        Printing...
                    </> 
                   ) : (<>
                        <FaFilePdf />
                        Downlaod PDF
                    </>)}

                </button>
            </div>
        </header>

        {/* Editor */}
        <main className="grid grid-cols-1 xl:grid-cols-12 gap-6 p-6 max-w-[1600px] mx-auto w-full ">
            {/* Editor Panel */}
            <div className="xl:col-span-5 space-y-6 print:hidden ">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 max-h-[calc(100vh-220px)] overflow-y-auto">
                {/* Personal Details */}
                <div className="space-y-4 pt-3">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <FiUser className="text-blue-600"/>
                        Personal Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 ">
                        <input type="text" placeholder="Full Name" value={resumeData.personalInfo.fullname || ""}
                        onChange={
                            (e) => {handleInputChange("personalInfo", "fullname", e.target.value)}
                            
                        } className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none w-full transition-all" />
                        <input type="text" placeholder="Professional Title" value={resumeData.personalInfo.role || ""}
                        onChange={
                            (e) => {handleInputChange("personalInfo", "role", e.target.value)}
                            
                        } className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none w-full transition-all" />
                        <input type="email" placeholder="Email" value={resumeData.personalInfo.email || ""}
                        onChange={
                            (e) => {handleInputChange("personalInfo", "email", e.target.value)}
                            
                        } className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none w-full transition-all" />
                        <input type="tel" placeholder="Phone" value={resumeData.personalInfo.phone || ""}
                        onChange={
                            (e) => {handleInputChange("personalInfo", "phone", e.target.value)}
                            
                        } className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none w-full transition-all" />
                    </div>
                    <textarea rows={6} value={resumeData.personalInfo.about || ""} placeholder="Professional Summary..." onChange={
                        (e)=> handleInputChange("personalInfo", "about", e.target.value)
                    } className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none w-full resize-none transition-all" />
                </div>
                <hr className="hr-6 border-slate-200 p-2"/>
                <div className="">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-3">
                        <FiCode className="text-blue-600"/>
                        Skills
                    </h3>
                    <input type="text" value={resumeData.skills || ""} onChange={(e) => setResumeData((prev) => ({...prev, skills : e.target.value}))}
                        placeholder="React, Node, AWS..."
                        className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none w-full transition-all"                     
                     />
                     <p className="text-xs text-slate-400 mt-1.5 ">Separate Skills with commas</p>
                </div>
                <hr className="hr-6 border-slate-200 p-2"/>
                <div className="">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <FiBriefcase className="text-blue-600" />
                            Work Experience
                        </h3>
                        <button onClick={()=> addListItem("experience", {
                            company : "",
                            role : "",
                            duration : "",
                            summary : "",
                        })} className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-xl font-bold hover:bg-blue-500 transition-all flex items-center gap-1">
                            <FaPlus className="text-[10px]" /> Add
                        </button>
                    </div>
                    
                    {!resumeData.experience || resumeData.experience.length === 0 ? (<div className="text-center py-8 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 ">
                        <FaBriefcase className="text-4xl text-slate-300 mx-auto mb-2"/>
                        <p className="text-sm text-slate-400">No experience added yet</p>
                        <p className="text-xs text-slate-400">Click "Add" to start building your experience</p>
                    </div>) : (resumeData.experience.map((exp) => (
                        <div key={exp._id || exp.id } className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-3 space-y-3 relative group">
                            <button onClick={()=> removeListItem("experience", exp._id || exp.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                <FaTrash />
                            </button>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 ">
                                <input type="text" placeholder="Company" value={exp.company || ""} onChange={(e) => handleListChange('experience', exp._id || exp.id , "company", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                                <input type="text" placeholder="Role" value={exp.role || ""} onChange={(e) => handleListChange('experience', exp._id || exp.id , "role", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                                <input type="text" placeholder="Duration" value={exp.duration || ""} onChange={(e) => handleListChange('experience', exp._id || exp.id , "duration", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                                <textarea rows = "2" type="text" placeholder="Key responsibilities & achievements.." value={exp.summary || ""} onChange={(e) => handleListChange('experience', exp._id || exp.id , "summary", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none w-full resize-none transition-all" />
                            </div>
                        </div>
                    )))}
                </div>
                <hr className="hr-6 border-slate-200 p-2"/>
                <div className="">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <FaRocket className="text-blue-600" />
                            Projects
                        </h3>
                        <button onClick={()=> addListItem("projects", {
                            title : "",
                            tech : "",
                            details : "",
                        })} className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-xl font-bold hover:bg-blue-500 transition-all flex items-center gap-1">
                            <FaPlus className="text-[10px]" /> Add
                        </button>
                    </div>
                    {!resumeData.projects || resumeData.projects.length === 0 ? (<div className="text-center py-8 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 ">
                        <FaRocket className="text-4xl text-slate-300 mx-auto mb-2"/>
                        <p className="text-sm text-slate-400">No projects added yet</p>
                        <p className="text-xs text-slate-400">Click "Add" to showcase your projects</p>
                    </div>) : (resumeData.projects.map((prj) => (
                        <div key={prj._id || prj.id } className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-3 space-y-3 relative group">
                            <button onClick={()=> removeListItem("projects", prj._id || prj.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                <FaTrash />
                            </button>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 ">
                                <input type="text" placeholder="Title" value={prj.title || ""} onChange={(e) => handleListChange('projects', prj._id || prj.id , "title", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                                <input type="text" placeholder="Tech" value={prj.tech || ""} onChange={(e) => handleListChange('projects', prj._id || prj.id , "tech", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                                <textarea type="text" placeholder="Technologies used" value={prj.details || ""} onChange={(e) => handleListChange('projects', prj._id || prj.id , "details", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none w-full transition-all" />
                            </div>
                        </div>
                    )))}
                </div>
                <hr className="hr-6 border-slate-200 p-2"/>
                <div className="">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <FaBookOpen className="text-blue-600" />
                            Education
                        </h3>
                        <button onClick={()=> addListItem("education", {
                            school : "",
                            degree : "",
                            duration : "",
                        })} className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-xl font-bold hover:bg-blue-500 transition-all flex items-center gap-1">
                            <FaPlus className="text-[10px]" /> Add
                        </button>
                    </div>
                    {!resumeData.education || resumeData.education.length === 0 ? (<div className="text-center py-8 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 ">
                        <FaBookOpen className="text-4xl text-slate-300 mx-auto mb-2"/>
                        <p className="text-sm text-slate-400">No education added yet</p>
                        <p className="text-xs text-slate-400">Click "Add" to add your qualifications</p>
                    </div>) : (resumeData.education.map((edu) => (
                        <div key={edu._id || edu.id } className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-3 space-y-3 relative group">
                            <button onClick={()=> removeListItem("education", edu._id || edu.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                <FaTrash />
                            </button>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 ">
                                <input type="text" placeholder="Instituion" value={edu.school || ""} onChange={(e) => handleListChange('education', edu._id || edu.id , "school", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                                <input type="text" placeholder="Degree" value={edu.degree || ""} onChange={(e) => handleListChange('education', edu._id || edu.id , "degree", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                                <input type="text" placeholder="Duration" value={edu.duration || ""} onChange={(e) => handleListChange('education', edu._id || edu.id , "duration", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none w-full transition-all" />
                            </div>
                        </div>
                    )))}
                </div>
                <div className=""></div>
                <hr className="hr-6 border-slate-200 p-2"/>
                <div className="">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <FaTrophy className="text-blue-600" />
                            Acheivements
                        </h3>
                        <button onClick={()=> addListItem("achievements", {
                            award : "",
                            about : "",
                            rank : "",
                        })} className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-xl font-bold hover:bg-blue-500 transition-all flex items-center gap-1">
                            <FaPlus className="text-[10px]" /> Add
                        </button>
                    </div>
                    {!resumeData.achievements || resumeData.achievements.length === 0 ? (<div className="text-center py-8 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 ">
                        <FaBookOpen className="text-4xl text-slate-300 mx-auto mb-2"/>
                        <p className="text-sm text-slate-400">No achievements added yet</p>
                        <p className="text-xs text-slate-400">Click "Add" to add your achievements</p>
                    </div>) : (resumeData.achievements.map((ach) => (
                        <div key={ach._id || ach.id } className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-3 space-y-3 relative group">
                            <button onClick={()=> removeListItem("achievements", ach._id || ach.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                <FaTrash />
                            </button>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 ">
                                <input type="text" placeholder="Award" value={ach.award || ""} onChange={(e) => handleListChange('achievements', ach._id || ach.id , "award", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                                <input type="text" placeholder="About" value={ach.about || ""} onChange={(e) => handleListChange('achievements', ach._id || ach.id , "about", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" />
                                <input type="text" placeholder="Rank" value={ach.rank || ""} onChange={(e) => handleListChange('achievements', ach._id || ach.id , "rank", e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none w-full transition-all" />
                            </div>
                        </div>
                    )))}
                    </div>
                 </div>
            </div>
                

            {/* Preview */}
            <div className="xl:col-span-7 flex justify-center items-start overflow-x-hidden">
                <div className= {`bg-white w-[210mm] min-h-[297mm] shadow-xl border border-slate-200/80 print:shadow-none print:border-none print:p-0 ${currentStyle.canvasClass || ""}`} >
                    <div className={currentStyle.headerClass || "" } >
                        <h3 className={currentStyle.nameClass || "text-2xl font-bold "}>
                            {resumeData.personalInfo.fullname || "Your Name"}
                        </h3>
                        <p className={currentStyle.roleClass || "text-lg"}>
                            {resumeData.personalInfo.role || "Professional Title"}
                        </p>
                        <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600 mt-2 print:text-slate-600">
                            {resumeData.personalInfo.email && (
                                <span className="flex justify-center align-center gap-2">
                                    <FaEnvelope /> {resumeData.personalInfo.email}
                                </span>
                            )}
                            {resumeData.personalInfo.phone && (
                                <span className="flex justify-center align-center gap-2">
                                    <FaPhone /> {resumeData.personalInfo.phone}
                                </span>
                            )}
                        </div>
                    </div>

                    {
                        resumeData.personalInfo.about && (
                            <div className="mt-2">
                                <h2 className={currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>About Me</h2>
                                <p className="text-xs text-slate-600 mt-1 leading-relaxed whitespace-pre-line">
                                    {resumeData.personalInfo.about}
                                </p>
                            </div>
                        )
                    }
                    {
                      skillsArray.length > 0 && (
                        <div className="mt-2 ">
                            <h2 className={ currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>Skills</h2>
                            <div className={currentStyle.skillContainer || "flex flex-wrap gap-1"}>
                                {skillsArray.map((skill, index) => (
                                    <span key = {index} className={currentStyle.skillBadge || "bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs"}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                      )  
                    }

                    {
                        resumeData.experience && resumeData.experience.length > 0 && (
                            <div className="mt-2 ">
                                <h2 className={currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>
                                    Experience
                                </h2>
                                <div className="space-y-3 ">
                                    {resumeData.experience.map((exp) => (
                                        <div key={exp._id || exp.id} className="text-sm">
                                            <div className="flex justify-between font-bold text-slate-800">
                                                <span>
                                                    {exp.role || "Role"}{" "}
                                                    <span className="font-normal text-slate-400 ">@</span>
                                                    {exp.company || "Company"}
                                                </span>
                                                <span className="text-xs font-normal text-slate-500">{exp.duration}</span>
                                            </div>
                                            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed whitespace-pre-line">{exp.summary}</p>
                                        </div>
                                    ))
                                    }
                                </div>
                            </div>
                        )
                    }
                    {
                        resumeData.projects && resumeData.projects.length > 0 && (
                            <div className="mt-2">
                                <h2 className={currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>Projects</h2>
                                <div className="space-y-3 ">
                                    {resumeData.projects.map((prj) => (
                                        <div key={prj._id || prj.id} className="text-sm">
                                            <div className="flex justify-between font-bold text-slate-800">
                                                <span>
                                                    {prj.title || "Title"}{" "}
                                                    <span className="font-normal text-slate-400 ">
                                                        {prj.tech || "tech"}
                                                    </span>
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed whitespace-pre-line">{prj.details}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    }

                    {
                        resumeData.education && resumeData.education.length > 0 && (
                            <div className="mt-2">
                                <h2 className={currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>Education</h2>
                                <div className="space-y-3 ">
                                    {resumeData.education.map((edu) => (
                                        <div key={edu._id || edu.id} className="text-sm flex justify-between items-start">
                                            <div className="">
                                                <div className="font-bold text-slate-800">
                                                    {edu.degree || "Degree"}
                                                </div>
                                                <div className="text-xs text-slate-500">
                                                    {edu.school || "Institute"}
                                                </div>
                                            </div>
                                            <span className="text-xs text-slate-500 ">
                                                {edu.duration || ""}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    }
                    {
                        resumeData.achievements && resumeData.achievements.length > 0 && (
                            <div className="mt-2">
                                <h2 className={currentStyle.headingClass || "text-sm font-bold border-b border-slate-200 pb-1 mb-1"}>Achievements</h2>
                                <div className="space-y-3 ">
                                    {resumeData.achievements.map((ach) => (
                                        <div key={ach._id || ach.id} className="text-sm flex justify-between items-start">
                                            <div className="">
                                                <div className="font-bold text-slate-800">
                                                    {ach.award || "Award"}
                                                </div>
                                                <div className="text-xs text-slate-500">
                                                    {ach.about || "About"}
                                                </div>
                                            </div>
                                            <span className="text-xs text-slate-500 ">
                                                {ach.rank || ""}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </main>
    </div>)
};

export default Editor;