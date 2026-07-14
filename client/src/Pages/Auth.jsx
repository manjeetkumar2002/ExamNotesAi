import React, { useState } from "react";
import {axisEqualsRounded, motion} from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";
import axios from "axios"
import { serverUrl } from "../App";
const Auth = () => {
    const [error,setError] = useState(null)
    const handleGoogleAuth = async()=>{
        try {
            const response = await signInWithPopup(auth,provider)
            console.log(response)
            const name = response.user.displayName
            const email = response.user.email
            const result = await axios.post(serverUrl+"/api/auth/google",{name,email},{withCredentials:true})
            console.log(result)
        } catch (error) {
            setError(error?.response?.data?.message||"Internal Server Error")
        }
    }


  return (
    <div className="min-h-screen overflow-hidden bg-white text-black px-8">
      {/* HEADER */}
      <motion.header initial={{opacity:0,y:-15}} animate={{opacity:1,y:0}} transition={{duration:1.5}} className="max-w-7xl mx-auto mt-8 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 px-8 py-6 shadow-[0_20px_45px_rgba(0,0,0,0.6)]">
        <h1 className="text-2xl font-bold bg-linear-to-r from-white via-gray-300 to-white bg-clip-text text-transparent">ExamNotes Ai</h1>
        <p className="text-sm text-gray-300 mt-1">AI-powered exam-oriented notes & revision</p>
      </motion.header>
      {/* MAIN  */}
      <main className="max-w-7xl mx-auto py-10 grid grid-cols-1 lg-grid-cols-2 gap-20 items-center">
            {/* LEFT CONTENT */}
            <motion.div initial={{opacity:0,x:-60}} animate={{opacity:1,x:0}} transition={{duration:0.7}}>
                <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight bg-gradient-to-r from-black/90 via-black/60 to-black/90 bg-clip-text text-transparent">Unlock Smart <br /> AI Notes</h1>
                <motion.button onClick={handleGoogleAuth}
                whileHover={{y:-10,rotateX:8,rotateY:-8,scale:1.07}}
                whileTap={{scale:0.957}}
                transition={{type:"spring",stiffness:200,damping:18}}
                className="mt-10 px-10 py-3 rounded-xl flex items-center gap-3 
                bg-gradient-to-br from-black/90 via-black/80 to-black/90 border border-white/10 text-white front-semibold text-lg shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
                    <FcGoogle size={22} /> Continue with Google
                </motion.button>
            </motion.div>
            {/* RIGHT CONTENT */}
            <motion.div></motion.div>
      </main>
    </div>
  );
};

function Feature({icon,title,des}){
    return (
        <div className="relative rounded-2xl p-6 bg-gradient-to-br from-black/90 via-black/80 to-black-90
        backdrop-blur-2xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.7)] text-white">
            
        </div>
    )
}
export default Auth;
