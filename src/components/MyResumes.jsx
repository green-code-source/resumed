import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useResume } from "../context/ResumeContext";
import { TEMPLATES as LOCAL_TEMPLATES } from "../utils/templates";
import {useReactToPrint} from "react-to-print"
import { FaBriefcase, FaCalendarAlt, FaEdit, FaFileAlt, FaFilePdf, FaPage4, FaPlus, FaSpinner, FaTrash, FaUser } from "react-icons/fa";

const MyResumes = () => {
    const navigate = useNavigate();
    const [
        isAuthenticated, resumes, loading, fetchResumes, deleteResume, templates
    ] = useResume();

    const [deleting, setDeleting] = useState(null);
    const [printing, setPrinting] = useState(null);
    const [selectedResume, setSelectedResume] = useState(null);
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const printRef = useRef();

    useEffect(() => {
        if(isAuthenticated){
            fetchResumes();
        }
    }, [isAuthenticated])

    const handleDelete = async(id) => {
        if(window.confirm("Delete this Resume?")){
            setDeleting(id);
            await deleteResume();
            setDeleting(null);
        }
    }

    const handleEdit = (id) => {
        navigate(`/editor/${id}`)
    }

    const handleNewCreate = (id) => {
        navigate(`/editor/new`)
    }

    const getTemplate = (templateId) => {
        if(templates && templates.length > 0){
            const backedTemplate = templates.find((t) => t.id === templateId || t._id === templateId);
            if(backedTemplate){
                return backedTemplate;
            }
        }
        return LOCAL_TEMPLATES[templateId] || LOCAL_TEMPLATES['modern'] || null;
    }
    
    const handlePrint = useReactToPrint({
            contentRef : printRef,
            documentTitle : "Resume",
            onBeforeGetContent : () => {
                setPrinting(selectedResume?._id || true);
            },
            onAfterPrint : () => {
                setPrinting(null);
                setSelectedResume(null);
                setSelectedTemplate(null);
            },
            onPrintError : (err) => {
                console.error("Print Error : ", err );
                toast.error("Print : Failed, try again.");
                setPrinting(null);
                setSelectedResume(null);
                setSelectedTemplate(null);
                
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
    
        });
    
    const handlePrintResume = (resume) => {
        const template = getTemplate(resume.templateId);
        setSelectedResume(resume);
        setSelectedTemplate(template);
        setPrinting(resume._id);
        setTimeout(()=>{
            handlePrint();
        },100)
    }    
    
    if(loading){
        return (<div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
            <div className="text-center">
                <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4"/>
                <p className="text-slate-500">Loading Resume...</p>
            </div>
        </div>)
    }

    return (<div className="mx-w-7xl mx-auto px-4 sm:px-6 py-8 ">
            <div className="">
                {/* Print Component */}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div className="">
                    <h1 className="text-3xl font-black text-slate-900">My Resumes</h1>
                    <p className="text-slate-500 mt-1">Manage & edit your Resumes</p>
                </div>
                <button onClick={handleNewCreate} className="flex items-center gap-2 bg-linear-to-r from-red-600 to-indigo-600 hover:from-red-700 hover:to-indigo-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-blue-200 transition-all duration-300">
                    <FaPlus /> Create New Resume
                </button>
            </div>

            {!resumes || resumes.length === 0 ? 
            (<div className="text-center py-16 bg-white items-center justify-center flex flex-col gap-3 rounded-2xl border-2 border-dashed border-slate-200 ">
                <div className="text-6xl mb-4"><FaPage4 /> </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">No resumes yet...</h3>
                <p className="text-slate-500 mb-6">Create your first resume to get Started</p>
                <button onClick={handleNewCreate} className="flex items-center gap-2 bg-linear-to-r from-red-600 to-indigo-600 hover:from-red-700 hover:to-indigo-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-blue-200 transition-all duration-300">
                    <FaPlus /> Create New Resume
                </button>
            </div> )
            : 
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
                {resumes?.map((resume) => {
                    const template = getTemplate(resume.templateId)
                    return (
                        <div className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden" key = {res._id}>
                            <div className="p-6 border-b bg-slate-100 ">
                                <div className="flex items-start justify-between mb-2 ">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-linear-to-r from-red-50 to-indigo-50 rounded-xl flex items-center justify-center ">
                                            <FaFileAlt className="text-blue-600" />
                                        </div>
                                        <div >
                                            <h3 className="font-bold text-slate-800 line-clamp-1 ">
                                                {resumes.personalInfo?.fullname || "Untitled Resume"}
                                            </h3>
                                            <p className="text-xs text-slate-500 line-clamp-1">
                                                {resumes.personalInfo?.role || "No role specified"}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                                        {template?.name || resume.templateId}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6 space-y-3 ">
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <FaUser className="text-xs"/>
                                    <span>{resume.personalInfo?.email || "No email"}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <FaBriefcase className="text-xs"/>
                                    <span>{resume.personalInfo?.length || 0} Experience entries</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <FaCalendarAlt className="text-xs"/>
                                    <span>Updated : {new Date(resume.updatedAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                            <div className="bg-slate-50/50 flex items-center gap-2 border-t border-slate-100 ">
                                <button onClick={handleEdit(resume._id)} className="flex-1 flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold px-3 py-2 rounded-xl transition-all duration-200 text-sm">
                                    <FaEdit className="text-xs"/> Edit
                                </button>
                                <button onClick={handlePrintResume(resume)} disabled = {printing === resume._id} className="flex-1 flex items-center justify-center gap-2 bg-green-50 hover:bg-green-100 text-green-600 font-semibold px-3 py-2 rounded-xl transition-all duration-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                                    {printing === resume._id ? 
                                        (<FaSpinner className="animate-spin text-xs "/>) : 
                                        (<><FaFilePdf className="text-xs"/> Print</>)
                                    }
                                </button>
                                <button onClick={handleDelete(resume._id)} disabled = {deleting === resume._id} className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold px-3 py-2 rounded-xl transition-all duration-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                                    {deleting === resume._id ? 
                                        (<FaSpinner className="animate-spin text-xs "/>) : 
                                        (<><FaTrash className="text-xs"/></>) 
                                    }
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>
            }
        </div>)
};

export default MyResumes;