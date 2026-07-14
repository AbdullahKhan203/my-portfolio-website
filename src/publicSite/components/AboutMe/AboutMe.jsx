import React from 'react';
import styled, { keyframes } from 'styled-components';
import myImage from '../../../assets/myImg.png';
import { device } from '../../../styles/breakpoints';
// Keyframe for blink animation (if you want to use it later)
const blink = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
`;

const Container = styled.div`
  max-width: 850px;
  margin: auto;
  /* border: 2px solid red; */
  height: max-content;
  overflow: hidden;
  background-color:  ${props => props.mode === 'dark' ? '#0d1321' : '#90E0EF'};
`;

const Heading = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
   color: ${props => props.mode === 'dark' ? 'white' : 'black'};
  h1 {
    margin: 0 10px;
    font-family: 'Poppins', serif;

    span {
      /* Uncomment to add blinking animation */
      animation: ${blink} 1s infinite; 
    }
 
    
  }

  hr {
    flex: 1;
    border: none;
    border-top: 0.2px; 
    border-style: solid;
    border-color:   ${props => props.mode === 'dark' ? 'white' : 'black'};
  }
`;

const Para = styled.p`
  text-align: center;
  font-size: 20px;
  width: 100%;
  color: ${props => props.mode === 'dark' ? 'white' : 'black'};
`;

const IntroSection = styled.div`
  display: flex;
  justify-content: space-between;
  /* gap: 2rem; */
  padding: 0 2rem;
  align-items:center;

  @media ${device.md}{
       flex-direction: column;
       padding: 1rem;
    }
`;

const ImgContainer = styled.div`
height:350px;
width:250px;
border: 15px solid grey;
transform: rotate(15deg);

  @media ${device.md}{
       flex-direction: column;
       margin-block: 40px;
    }
  @media ${device.sm}{
    height:280px;
    width:200px;
       /* flex-direction: column; */
       margin-block: 30px;
    }

`;

const MyImg = styled.img`
 height:100%;
 width:100%;
  
`;

const Introduction = styled.div`
padding-block:50px;
padding-right: 80px;
padding-left: 80px;
  flex: 2;
  font-size: 1.1rem;
  line-height: 1.6rem;
  color: ${props => props.mode === 'dark' ? 'white' : 'black'};


  /* @media ${device.tab}{
        padding-right: 20px;
        padding-block:0px;
    } */
  @media ${device.tab}{
        padding-right: 10px;
        padding-block:0px;
    }
  @media ${device.sm}{
       padding-inline:0px;
    }
    
`;
const Dedication = styled.div`
  padding: 0 80px;
  text-align: center;
   color:   ${props => props.mode === 'dark' ? 'white' : 'black'};
 
   @media ${device.md}{
      padding-inline: 90px;
    }
   @media ${device.sm}{
      padding-inline: 20px;
    }
`;

const AboutMe = (props) => {
  const {mode}=props;
  console.log("mode in About me" ,mode);
  
  return (
    <Container mode={mode}>
      <Heading mode={mode}>
        <hr mode={mode}/>
        <h1>
          About <span>Me</span>
        </h1>
        <hr mode={mode} />
      </Heading>
      <Para mode={mode}>Allow me to introduce MYSELF</Para>

      <IntroSection>
        <ImgContainer>
          <MyImg src={myImage} alt="my image" />
        </ImgContainer>
        <Introduction mode={mode}>
          I am Abdullah Khan, a dedicated Frontend Developer with a strong foundation in web and
          app development. I hold a Bachelor's degree in Computer Science from Govt. Municipal Degree
          College, Faisalabad. Over the course of my academic journey, I have honed my skills in HTML,
          CSS, JavaScript, and React.js. I am passionate about building dynamic, user-friendly
          interfaces and seamless digital experiences. My goal is to contribute to impactful projects
          that combine functionality with clean, responsive design.
        </Introduction>
      </IntroSection>
      <Dedication mode={mode}>
       I continuously work on improving my skills to stay sharp and deliver my best in every project I take on
      </Dedication>
    </Container>
  );
};

export default AboutMe;
