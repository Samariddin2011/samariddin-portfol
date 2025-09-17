import React from 'react'
import "./Pages.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import video from "../assets/bg_video.mp4"
import { useState } from 'react';



const ContactCompiler = () => {
      const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json().catch(() => ({}));
      alert(data.message || "Serverdan javob kelmadi");

    
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Xatolik:", error);
      alert("❌ Hatolik yuz berdi. Server ishlayaptimi, tekshiring!");
    }
  };

  return (
    <div>
      <div className="bg-video">
    <video autoPlay muted loop playsinline>
      <source src={video} type="video/mp4"/>
       Your browser does not support the video tag.
    </video>
  </div>  


                <main class="center">
    <section class="card">
      <div>
        <h1 class="title">Contact me!</h1>
        <p class="subtitle">If you have any questions, collaborations, or suggestions, please leave a message.</p>
        <p class="desc">Our response is usually within 24 hours. Please enter your valid email.</p>
        <div class="meta-item">📧 youremail@gmail.com</div>
        <FontAwesomeIcon
        icon={faLocationDot}
        style={{  fontSize: "24px", }}
      />
        <div class="meta-item1"> Kashkadarya, Uzbekistan</div>
        <div class="socials">
          <a href="https://t.me/Full_Stack_Devoloper_2011">Telegram</a>
          <a href="https://www.instagram.com/_samar1dd1n_o1.11_/#">Instagram</a>
          <a href="/">Email</a> 
        </div>
      </div>
      <form action="/contact_form" method='POST' onSubmit={handleSubmit}>
        <div style={{position:"relative", marginBottom: "12px"}}>
          <input type="text" name='name' placeholder="Your name"    value={name}
          onChange={(e) => setName(e.target.value)} required/>
          <span>Your Name and Surname</span>
        </div>
        <div style={{position:"relative",marginBottom:"12px"}}>
          <input type="email" name='email' placeholder="youremail@gmail.com"    value={email}
          onChange={(e) => setEmail(e.target.value)} required/>
          <span>Your Email</span>
        </div>
        <div style={{position:"relative", marginBottom:"12px"}}>
          <textarea name='massage' placeholder="Your massage"    value={message}
          onChange={(e) => setMessage(e.target.value)} required></textarea>
          <span>Your Massage</span>
        </div>
        <button class="btn" type="submit" >Send</button>
      </form>
    </section>
  </main>

    </div>
  )
}

export default ContactCompiler