import { createContext, useContext, useEffect, useState } from "react";
import { authAPI, resumeAPI, templateAPI } from "../services/api";
import toast from "react-hot-toast";

export const ResumeContext = createContext();

export const useResume = ()=> useContext(ResumeContext);

export const ResumeProvider = ({children}) => {
    const [templates, setTemplates] = useState([]);
    const [currentTemplates, setCurrentTemplate] = useState(null);
    const [resumes, setResumes] = useState([]);
    const [currentResume, setCurrentResume] = useState(null);

    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(false);
    const [authChecked, setAuthChecked] = useState(false);

    
    const fetchTemplates = async() => {
        setLoading(true)
        try {
            const response = await templateAPI.getAll();
            setTemplates(response.data.templates || []);
            return response.data.templates || [];
        } catch (error) {
            console.log("Error : ", error);
            toast.error("Failed to fetch templates");
            return [];
        } finally {
            setLoading(false);
        }
    }

    const fetchTemplate = async(id) => {
        setLoading(true)
        try {
            const response = await templateAPI.getOne(id);
            setCurrentTemplate(response.data.template || []);
            return response.data.template;
        } catch (error) {
            console.log("Error : ", error);
            toast.error("Failed to fetch template");
            return null;
        } finally {
            setLoading(false);
        }
    }

    const fetchResumes = async() => {
        if(!isAuthenticated) return [];
        setLoading(true)
        try {
            const response = await resumeAPI.getAll();
            setResumes(response.data.resumes || []);
            return response.data.resumes;
        } catch (error) {
            console.log("Error : ", error);
            toast.error("Failed to fetch Resumes");
            return null;
        } finally {
            setLoading(false);
        }
    }
    
    const fetchResume = async(id) => {
        setLoading(true)
        try {
            const response = await resumeAPI.getOne(id);
            setCurrentResume(response.data.response);
            return response.data.template;
        } catch (error) {
            console.log("Error : ", error);
            toast.error("Failed to fetch Resume");
            return null;
        } finally {
            setLoading(false);
        }
    }

    const createResume = async(resumeData) => {
        setLoading(true)
        try {
            const response = await resumeAPI.create(resumeData);
            const newResume = response.data.resume;
            setResumes([newResume, ...resumes])
            toast.success(response.data.message || "Resume created successfully")
            return newResume;
        } catch (error) {
            console.log("Error : ", error);
            toast.error("Failed to create Resume");
            return null;
        } finally {
            setLoading(false);
        }
    }

    const updateResume = async(id, resumeData) => {
        setLoading(true)
        try {
            const response = await resumeAPI.update(id, resumeData);
            const updateResume = response.data.resume;
            setResume(resumes.map(r => r._id === id ? updateResume : r))
            toast.success(response.data.message || "Resume updated successfully")
            return updateResume;
        } catch (error) {
            console.log("Error : ", error);
            toast.error("Failed to update Resume");
            return null;
        } finally {
            setLoading(false);
        }
    }

    const deleteResume = async(id) => {
        if (!window.alert("Are you sure to delete this Resume ?")){
            return false;
        }
        setLoading(true)
        try {
            const response = await resumeAPI.delete(id);
            setResumes(resumes.filter(r => r?._id !== id))
            if(currentResume?.id === id){
                setCurrentResume(null);
            }
            toast.success(response.data.message || "Resume deleted successfully")
            return true;
        } catch (error) {
            console.log("Error : ", error);
            toast.error("Failed to delete Resume");
            return null;
        } finally {
            setLoading(false);
        }
    }

    const login = async(email, passowrd) => {
        setLoading(true);
        try {
            const response = await authAPI.login(email, passowrd);
            const user = response.data.user;
            setUser(user);
            setIsAuthenticated(true);
            toast.success(response.data?.message || `Welcome back ${user?.name}`);
            await fetchResumes();
            await fetchTemplates();
            return user;
        } catch (error) {
            console.log("Error : ", error);
            toast.error("Login Failed");
            return null;
        } finally {
            setLoading(false);
        }
    };

    const register = async(name, email, passowrd) => {
        setLoading(true);
        try {
            const response = await authAPI.register(name, email, passowrd);
            const user = response.data.user;
            setUser(user);
            setIsAuthenticated(true);
            toast.success(response.data?.message || `Welcome ${user?.name}`);
            await fetchResumes();
            await fetchTemplates();
            return user;
        } catch (error) {
            console.log("Error : ", error);
            toast.error("Registration Failed", error);
            return null;
        } finally {
            setLoading(false);
        }
    };
    const logout = async() => {
        try {
            await authAPI.logout()
        } catch (error) {
            console.log("Logout error : ", error);
        }
        setUser(null);
        setIsAuthenticated(false);
        setResume([]);
        setCurrentResume(null);
        toast.success("Logout Successfull");
    };
 
    const getCurrentUser = async() => {
        try {
            const response = await authAPI.getMe();
            const user = response.user.data;
            setUser(user);
            setIsAuthenticated(true);
            return user;
        } catch (error) {
            console.log("Error : ", error);
            setUser(null);
            setIsAuthenticated(false);

            return null;
        }
    };

    const saveCurrentResume = async() => {
        if(!currentResume){
            return null;
        }
        if(currentResume._id){
            return await updateResume(createResume._id ,currentResume);
        } else {
            return await createResume(currentResume);
        }
    };

    useEffect(()=> {
        const authCheck = async() => {
            const userData = await getCurrentUser()

            if(userData){
                setIsAuthenticated(true);
                await fetchResumes();
                await fetchTemplates();
            }
            else {
                setIsAuthenticated(false);
            }
            setIsAuthenticated(true);
        };

        authCheck();
    },[]);

    const val = {
        resumes, currentResume, setCurrentResume, 
        templates, currentTemplates, setCurrentTemplate, loading, 
        user, isAuthenticated, authChecked, setAuthChecked, login, register, logout, 
        createResume, updateResume, deleteResume, fetchResumes, 
        fetchResume, getCurrentUser, saveCurrentResume, fetchTemplate, 
        fetchTemplates
    };
    
    return <ResumeContext.Provider value={val}>{children}</ResumeContext.Provider>
};