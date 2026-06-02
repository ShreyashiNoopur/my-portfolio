"use client"

import Lottie from "lottie-react"
import catAnimation from "@/public/cat.json"

export default function Navbar() {
  return (
    <nav style={{backgroundColor: "white", position: "fixed", top: 0, left: 0, width: "100%", zIndex: 50, padding: "8px 24px", display: "flex", justifyContent: "space-between", alignItems: "center"}}>
      
      <div style={{width: "50px", height: "50px"}}>
        <Lottie animationData={catAnimation} loop={true} />
      </div>

      <div style={{display: "flex", gap: "24px"}}>
        <a href="#about" style={{color: "gray", textDecoration: "none", fontSize: "14px"}}>ABOUT</a>
        <a href="#skills" style={{color: "gray", textDecoration: "none", fontSize: "14px"}}>SKILLS</a>
        <a href="#projects" style={{color: "gray", textDecoration: "none", fontSize: "14px"}}>PROJECTS</a>
        <a href="#contact" style={{color: "gray", textDecoration: "none", fontSize: "14px"}}>CONNECT</a>
      </div>

    </nav>
  )
}