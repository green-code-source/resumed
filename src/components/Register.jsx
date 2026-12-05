import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useResume } from "../context/ResumeContext";
import { FaArrowRight, FaEnvelope, FaLock, FaSpinner, FaUser } from "react-icons/fa";

const Register = () => {
    const navigate = useNavigate();
    const {register} = useResume();

    const [formData, setFormData] = useState({
        name : "",
        email : "",
        password : "",
        confirmPassword : "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async(e) => {
        e.preventDefault();
        setError("")

        if(!formData.name.trim()) {
            setError("Name is required");
            return;
        };
        if(!formData.email.trim()) {
            setError("Email is required");
            return;
        };
        if(!formData.password.length >= 6) {
            setError("Password must be atleast 6 characters");
            return;
        };
        if(!(formData.password == formData.confirmPassword)) {
            setError("Passwords do not Match");
            return;
        };
        setLoading(true);
        try {
            const user = await register(
                formData.name.trim(),
                formData.email.trim(),
                formData.password,
            );

            if(user){
                navigate("/")
            } else {
                setError("Registration Failed. Try again..");
            }
        } catch (error) {
            setError(error.message || "Failed. Try again..")
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-50 px-4 py-8">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-linear-to-br from-red-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-blue-200 mb-4">
                        <span className="text-white font-black text-2xl">R</span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 ">Create Account</h2>
                    <p className="text-slate-500 mt-1">Start building your professional Resume</p>
                </div>
                {error && (
                    <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl border border-red-100 mb-6">{error}</div>
                )}

                <form onSubmit = {handleSubmit} className="space-y-6">
                    <div>
                        <label  className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                        <div className="relative">
                            <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 "/>
                            <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name : e.target.value})} disabled = {loading} className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="John Snow"/>
                        </div>
                    </div>
                    <div>
                        <label  className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                        <div className="relative">
                            <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 "/>
                            <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email : e.target.value})} disabled = {loading} className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="johnsnow@nightwatch.com"/>
                        </div>
                    </div>
                    <div>
                        <label  className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                        <div className="relative">
                            <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 "/>
                            <input type="password" required value={formData.password} onChange={(e) => setFormData({...formData, password : e.target.value})} disabled = {loading} className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="******"/>
                        </div>
                    </div>
                    <div>
                        <label  className="block text-sm font-medium text-slate-700 mb-2">Confirm Password</label>
                        <div className="relative">
                            <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 "/>
                            <input type="password" required value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword : e.target.value})} disabled = {loading} className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all" placeholder="******"/>
                        </div>
                    </div>
                    <button type="submit" disabled = {loading} className="w-full bg-linear-to-br from-red-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
                        {loading ? (
                            <>
                                {/* <svg className="animate-spin h-5 w-5 text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill = "none"
                                viewBox="0 0 24 24"
                                >
                                    <circle className="opacity-25" cx="12" cy = "12" r = "10" stroke="currentColor" strokeWidth= "4" ></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 18-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg> */}
                                <FaSpinner size={18} />
                                Creating Account..
                            </>
                        ) : (
                            <>
                                Create Account
                                <FaArrowRight className="text-sm"/>
                            </>
                        )}
                    </button>
                </form>
                <p className="text-center text-sm text-slate-500 mt-6">
                    Already have an account?{" "}
                    <Link to = "/login" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;