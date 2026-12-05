import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import {Toaster} from "react-hot-toast";
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Editor from './components/Editor';
import Templates from './components/Templates';
import MyResumes from './components/MyResumes';
import { ResumeProvider } from './context/ResumeContext';
import { FaViacoin } from 'react-icons/fa';

function App() {
  return (
    <Router>
      <title>ResumeD - Resume Builder</title>
      <ResumeProvider>
        <div className='min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-50'>
          <Navbar/>
          <Toaster position = "top-right" 
          toastOptions={{
            duration : 4000,
            style : {background : '#363636' , color : '#fff'},
            success : {duration : 3000, iconTheme : {primary : "#4ade80", secondary : '#fff'}},
            error : {duration : 3000, iconTheme : {primary : "#4ade80", secondary : '#fff'}},
          }}/>
            <Routes>
              <Route path = '/' element = {<Home/> }/>
              <Route path = '/login' element = {<Login/> }/>
              <Route path = '/register' element = {<Register/> }/>
              <Route path = '/templates' element = {<Templates/> }/>
              <Route path = '/editor' element = {<Editor/> }/>
              <Route path = '/editor/new' element = {<Editor/> }/>
              <Route path = '/editor/:id' element = {<Editor/> }/>
              <Route path = '/my-resumes' element = {<MyResumes/> }/>
              <Route path = '/*' element = {<Navigate to="/"/>} />
            </Routes>
          </div>
      </ResumeProvider>
    </Router>
  );
};

export default App
