import React from 'react'
import './herosection.css'
import { YoutubeIcon } from 'lucide-react';

import { InstagramIcon } from 'lucide-react';
import { FacebookIcon } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Twitter } from 'lucide-react';
import { Github } from 'lucide-react';
import { FileUser } from 'lucide-react';
import myImg from '../../../assets/myImg.png';
export default function HeroSection() {
  return (
    <div className="hero-section">
    <div className='hero-section-left'>
            <h1 className='name'>Hey, I am Abdullah Khan</h1>
             <h1 className='skill-title'>Skill Title</h1>
             <div className="social-icons">
<YoutubeIcon className="icon yb" />
<InstagramIcon  className="icon insta"  />
<FacebookIcon  className="icon fb"  />
<Linkedin  className="icon ln"  />
<Twitter  className="icon twitter"  />
             </div>

             <div className="github-resume">
                <button className='btn'>
               <Github   className="github-icon two-icons"  />
                <p className='para'>Github</p>
               </button>
                <button  className='btn'>
                   <FileUser className="cv-icon two-icons" />
                   <p className='para'>Resume</p>
                </button>
             </div>

             <p className='intro'>
                 I am Abdullah Khan, a dedicated Frontend
 Developer with a strong foundation in web and
 app development. I hold a Bachelor's degree in
 Computer Science from Govt. Municipal Degree
 College, Faisalabad.
 Over the course of my academic journey, I
 have honed my skills in HTML, CSS, JavaScript,
 and React.js. I am passionate about building
 dynamic, user-friendly interfaces and
 seamless digital experiences. My goal is to
 contribute to impactful projects that combine
 functionality with clean, responsive design
             </p>
    </div>
    <div className="hero-section-right">
           <img src={myImg} alt="" className='myImg' />
    </div>
    </div>
  )

}
