import React from 'react'
import styled, { keyframes } from 'styled-components'
import HTML from '../../../assets/html.jpg'
import CSS from '../../../assets/CSS.jpg'
import JS from '../../../assets/JS.png'
import Tailwind from '../../../assets/Tailwind.png'
import ReactLogo from '../../../assets/React.png'
const Skills = (props) => {
    const {mode}=props

 let skills=[
   {
    id:1,
    skillTitle:'HTML',
    logo:HTML,
   },
   {
    id:2,
    skillTitle:'CSS',
    logo:CSS,
   },
   {
    id:3,
    skillTitle:'JS',
    logo:JS,
   },
   {
    id:4,
    skillTitle:'Tailwind',
    logo:Tailwind,
   },
   {
    id:5,
    skillTitle:'React',
    logo:ReactLogo,
   },
   {
    id:5,
    skillTitle:'React',
    logo:ReactLogo,
   },
   {
    id:5,
    skillTitle:'React',
    logo:ReactLogo,
   },
   {
    id:5,
    skillTitle:'React',
    logo:ReactLogo,
   },
   {
    id:5,
    skillTitle:'React',
    logo:ReactLogo,
   }
 ]         



     const blink=keyframes`
        0%,100%{
            opacity:1;
        }
        50%{
            opacity:0;
        }
    `

    const Container=styled.div`
        max-width: 850px;
        margin: auto;
        /* border: 1px solid red; */
        padding: 10px 10px;
        background-color: ${props => props.mode === 'dark' ? '#0d1321' : '#90E0EF'};

    `
    const Heading=styled.h1`
        width: 100%;
        margin: auto;
        /* border: 1px solid red; */
        animation: ${blink} 1s infinite;
        text-align: center;
        color: ${props => props.mode === 'dark' ? 'white' : 'black'};
    `
    const SkillsContainer=styled.div`
        width: 100%;
        align-self: center;
        display: flex;
        gap:10px;
        /* justify-content: center; */
        flex-wrap: wrap;
       
    `
    const SkillCard=styled.div`
       height: 120px;
       max-width: 200px;
       padding: 20px;
        border-radius: 10px;
        border: 1px solid;
        border-color: ${props => props.mode === 'dark' ? 'white' : 'black'};
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

    `
    const SkillLogo=styled.div`
       height: 80px;
       width: 80px;
        border-radius: 10px;

        img{
           height: 100%;
           width: 100%;
        }
    `
    const SkillTitle=styled.p`
           font-size: 20px;
           color: ${props => props.mode === 'dark' ? 'white' : 'black'};
    `

  return (
    <Container mode={mode}>
        <Heading mode={mode}>
            Skills
        </Heading>
      <SkillsContainer>
            {skills.map((skill)=>
               { return <SkillCard  mode={mode}>
                 
                  <SkillLogo>
               <img src={skill.logo}  />
                 </SkillLogo>
           <SkillTitle  mode={mode}>
            {skill.skillTitle}
           </SkillTitle>
                
           <SkillLogo>
            

           </SkillLogo>
           <SkillTitle>

           </SkillTitle>
        </SkillCard>
        })}
      </SkillsContainer>
    </Container>
  )
}

export default Skills