import React from 'react'
import "./Pages.css"
import weather from "../assets/weather.jpg"



const ProjectCompiler = () => {
  return (
    <div className='project'>
      <h3 className='header-word'>My projects</h3>
                                  <div className='project-card'>
 <div className='card-style'> 
        <img src={weather} alt="" />
        <div className='text'>
        <h2>Weather app</h2>
        <h4>Technologies</h4>
        <p>HTML, | Css, | Js, | React, | Backend</p></div><br />
        <button><a href="/">View Project</a></button>
      </div>
     <div className='card-style'>
        <img src="" alt="" />
        <div className='text'>
        <h2>Robust.</h2>
        <h4>Technologies</h4>
        <p>HTML, | Css, | React</p></div><br />
        <button><a href="https://samariddin-robust.netlify.app/">View Project</a></button>
      </div>
 <div className='card-style'>
        <img src="" alt="" /> <div className='text'>
        <h2>Weather app</h2>
        <h4>Technologies</h4>
        <p>Css, | Js, | React, | Backend</p></div><br />
        <button><a href="/">View Project</a></button>
      </div>

                         </div>
                         <br /><br /><br />
                           <div className='project-card'>
     <div className='card-style'>
        <img src="" alt="" /><div className='text'>
        <h2>Weather app</h2>
        <h4>Technologies</h4>
        <p>Css, | Js, | React, | Backend</p></div>
        <button><a href="https://samariddin-weather.netlify.app">View Project</a></button>
      </div>
 <div className='card-style'>
        <img src="" alt="" /><div className='text'>
        <h2>Weather app</h2>
        <h4>Technologies</h4>
        <p>Css, | Js, | React, | Backend</p></div>
        <button><a href="/">View Project</a></button>
      </div>
 <div className='card-style'>
        <img src="" alt="" /><div className='text'>
        <h2>Weather app</h2>
        <h4>Technologies</h4>
        <p>Css, | Js, | React, | Backend</p></div>
        <button><a href="/">View Project</a></button>
      </div>
                              </div>







    </div>
  )
}

export default ProjectCompiler