// import React from 'react'
// import './herosection.css'
// import { YoutubeIcon } from 'lucide-react';

// import { InstagramIcon } from 'lucide-react';
// import { FacebookIcon } from 'lucide-react';
// import { Linkedin } from 'lucide-react';
// import { Twitter } from 'lucide-react';
// import { Github } from 'lucide-react';
// import { FileUser } from 'lucide-react';
// import myImg from '../../../assets/myImg.png';
// export default function HeroSection() {

//   let silllTitle="Frontend Developer";
//   return (
//     <div className="hero-section">
//     <div className='hero-section-left'>
//             <h1 className='name'>Hey, I am Abdullah Khan</h1>
//              <h1 className='skill-title'>Skill Title</h1>
//              <div className="social-icons">
// <YoutubeIcon className="icon yb" />
// <InstagramIcon  className="icon insta"  />
// <FacebookIcon  className="icon fb"  />
// <Linkedin  className="icon ln"  />
// <Twitter  className="icon twitter"  />
//              </div>

//              <div className="github-resume">
//                 <button className='btn'>
//                <Github   className="github-icon two-icons"  />
//                 <p className='para'>Github</p>
//                </button>
//                 <button  className='btn'>
//                    <FileUser className="cv-icon two-icons" />
//                    <p className='para'>Resume</p>
//                 </button>
//              </div>

//              <p className='intro'>
//                  I am Abdullah Khan, a dedicated Frontend
//  Developer with a strong foundation in web and
//  app development. I hold a Bachelor's degree in
//  Computer Science from Govt. Municipal Degree
//  College, Faisalabad.
//  Over the course of my academic journey, I
//  have honed my skills in HTML, CSS, JavaScript,
//  and React.js. I am passionate about building
//  dynamic, user-friendly interfaces and
//  seamless digital experiences. My goal is to
//  contribute to impactful projects that combine
//  functionality with clean, responsive design
//              </p>
//     </div>
//     <div className="hero-section-right">
//            <img src={myImg} alt="" className='myImg' />
//     </div>
//     </div>
//   )

// }




import React, { useRef,useEffect } from "react";
import styled from "styled-components";
import {
  YoutubeIcon,
  InstagramIcon,
  FacebookIcon,
  Linkedin,
  Twitter,
  Github,
  FileUser
} from "lucide-react";
import myImg from "../../../assets/myImg.png";

// import styled from "styled-components";

export const HeroWrapper = styled.div`
  background-color: ${props => props.mode === 'dark' ? '#0d1321' : '#90E0EF'};
  /* background-color: #90E0EF; */
  max-width: 960px;
  margin: auto;
  display: flex;
  border-bottom: 1px solid white;
  /* flex-wrap: wrap; */

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Left = styled.div`
  background-color: ${props => props.mode === 'dark' ? '#0d1321' : '#90E0EF'};
  max-width: 850px;
  padding: 40px 20px;
  font-family: "Roboto", sans-serif;

  @media (max-width: 768px) {
    width: 100%;
    order: 1;
    padding: 5px 20px;
  }

  @media (max-width: 480px) {
    padding: 2px 20px;
  }
`;

export const Right = styled.div`
  background-color: ${props => props.mode === 'dark' ? '#0d1321' : '#90E0EF'};
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
`;

export const Name = styled.h1`
  color: ${props => props.mode === 'dark' ? 'white' : 'black'};

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

export const SkillTitle = styled.h1`
  color: ${props => props.mode === 'dark' ? 'white' : 'black'};
  height: 50px;
  position: relative;
  @media (max-width: 480px) {
    font-size: 26px;
  }

  span{
    font-size: 32px;
    font-weight: 500;
    /* position: absolute; */
    &::after{
      content: '';
     display: inline-block;
    width: 2px;
    height: 40px;
    background-color: ${props => props.mode === 'dark' ? 'white' : 'black'};
    margin-left: 4px;
    align-self: ceter;
    position: absolute;
    }
  }
  
`;

export const SocialIcons = styled.div`
  height: 30px;
  width: 200px;
  background-color: ${props => props.mode === 'dark' ? 'whitesmoke' : 'black'};
  /* background-color: whitesmoke; */
  border-radius: 50px;
  margin-block: 20px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 0 5px;

  svg {
    width: 24px;
    height: 24px;
  }

  .yb {
    color: red;
  }
  .insta {
    color: rgb(239, 121, 203);
  }
  .fb {
    color: rgb(77, 77, 227);
  }
  .ln {
    color: rgb(90, 225, 240);
  }
  .twitter {
    color: rgb(90, 225, 240);
  }

  @media (max-width: 768px) {
    margin-block: 10px;
  }
`;

export const GithubResume = styled.div`
  width: 170px;
  height: 30px;
  border-radius: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  `;

export const Button = styled.button`
  height: 100%;
  width: 80%;
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  background-color: ${props => props.mode === 'dark' ? 'white' : 'black'};
  color: ${props => props.mode === 'dark' ? 'black' : 'whitesmoke'};
  padding: 0px 6px;

  .two-icons {
    height: 15px;
    align-self: center;
  }
`;

export const Para = styled.p`
  font-size: 12px;
  /* margin-left: 4px; */
  
`;

export const Intro = styled.p`
  color: ${props => props.mode === 'dark' ? 'white' : 'black'};
  margin-block: 20px;
`;

export const MyImage = styled.img`
  height: 200px;
  width: 200px;
  border-radius: 150px;
  border: 4px solid purple;

  @media (max-width: 480px) {
    height: 150px;
    width: 150px;
  }
`;


const HeroSection = (props) => {
 const spanRef = useRef(null);
  const {mode}=props
   console.log(mode);
    
  
  useEffect(() => {
    const span = spanRef.current;
    const word = "Frontend Developer";
    let index = 0;
    let reverse = false;
    let pause = false;

    const type = () => {
      if (!span) return;

      if (!reverse) {
        span.innerText = word.slice(0, index + 1);
        index++;
        if (index === word.length) {
          pause = true;
          setTimeout(() => {
            reverse = true;
            pause = false;
          }, 1500); // wait 1.5s before deleting
        }
      } else {
        span.innerText = word.slice(0, index - 1);
        index--;
        if (index === 0) {
          reverse = false;
        }
      }
    };

    const interval = setInterval(() => {
      if (!pause) type();
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <HeroWrapper>
      <Left  mode={mode}>
        <Name  mode={mode}>Hey, I am Abdullah Khan</Name>
        <SkillTitle  mode={mode}><span className="skillTitle"  ref={spanRef}></span></SkillTitle>

        <SocialIcons  mode={mode}>
          <YoutubeIcon className="yb" />
          <InstagramIcon className="insta" />
          <FacebookIcon className="fb" />
          <Linkedin className="ln" />
          <Twitter className="twitter" />
        </SocialIcons>

        <GithubResume>
          <Button mode={mode}>
            <span>
            <Github className="two-icons" />
            </span>
            <Para>Github</Para>
          </Button>
          <Button mode={mode}>
            <span>
            <FileUser className="two-icons" />
            </span>
            <Para>Resume</Para>
          </Button>
        </GithubResume>

        <Intro  mode={mode}>
          I am Abdullah Khan, a dedicated Frontend Developer with a strong
          foundation in web and app development. I hold a Bachelor's degree in
          Computer Science from Govt. Municipal Degree College, Faisalabad.
          Over the course of my academic journey, I have honed my skills in
          HTML, CSS, JavaScript, and React.js. I am passionate about building
          dynamic, user-friendly interfaces and seamless digital experiences. My
          goal is to contribute to impactful projects that combine functionality
          with clean, responsive design.
        </Intro>
      </Left>

      <Right  mode={mode}>
        <MyImage src={myImg} alt="Abdullah Khan" />
      </Right>
    </HeroWrapper>
  );
};

export default HeroSection;
