import React from 'react'
import "./Pages.css"
import { useRef } from 'react'
import home from "../assets/about_bg.mp4"
import { useEffect, useState } from "react";

        
  const typingText = [
    "My name is Samariddin"
    ];

function HomeCompiler() {
  const [i, setI] = useState(0); 
  const [j, setJ] = useState(0); 
  const [isDeleting, setIsDeleting] = useState(false);
  const typingRef = useRef(null);

  useEffect(() => {
    let timer;
    const currentText = typingText[i];
    
    if (typingRef.current) {
      typingRef.current.innerHTML = currentText.substring(0, j) + "|";
    }

    if (!isDeleting && j < currentText.length) {
      timer = setTimeout(() => setJ(j + 1), 100);
    } else if (isDeleting && j > 0) {
      timer = setTimeout(() => setJ(j - 1), 50);
    } else if (!isDeleting && j === currentText.length) {
      timer = setTimeout(() => setIsDeleting(true), 1000);
    } else if (isDeleting && j === 0) {
      setIsDeleting(false);
      setI((i + 1) % typingText.length);
    }

    return () => clearTimeout(timer);
  }, [j, i, isDeleting]);

      

    const pulseBtnRef = useRef(null)

    const handleClick = () => {
       const tugma =  pulseBtnRef.current;
       tugma.classList.remove("clicked");
       void tugma.offsetWidth;
       tugma.classList.add("clicked")
    }

 
  return (
    <div className='header1'>
          
          <div className="video-home">
             <video autoPlay muted loop playsinline>
               <source src={home} type="video/mp4"/>
                Your browser does not support the video tag.
             </video>
           </div>  
         
                    <section id='home'>
        <div className='section1'>
            <div className='title1' style={{
                transform: "translateY(240px)",
                width: "598px"           
            }}> 
        <h2>Hello</h2>
        <h1><span id='typing'  ref={typingRef}>My name is  <i> Samariddin.</i></span> </h1>  <h1>I am currently a Full Stack Web Developer.</h1>
        <p>As a web developer and designer, I am a results-oriented worker. My goal is to achieve overall product success by building and managing websites and web applications.</p>
        </div>
        <p><a href="/about" className='pulse' ref={pulseBtnRef} onClick={handleClick}>Learn More</a></p>
        <img className='logo' src="https://suret.pics/uploads/posts/2023-09/1695454105_2-69.jpg" alt="" />
        
        </div>
    </section>

    </div>
  )
}

export default HomeCompiler