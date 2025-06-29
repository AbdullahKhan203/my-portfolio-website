import React from 'react'
import styled, { keyframes } from 'styled-components'
import flipkart from '../../../assets/flipkart.png'
const Projects = () => {
    const blink=keyframes`
        0%,100%{
         opacity: 1;
        }
        50%{
            opacity: 0;
 
        }
    `

     const Container = styled.div`
  max-width: 850px;
  margin: auto;
  /* border: 2px solid red; */
 
`;
     const Heading = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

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
    border-top: 1px solid #ccc;
  }
`;

const ProjectContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  width: 100%;
  /* padding-inline:20px ; */
 
  @media (max-width:830px) {
    padding-left: 80px;
  }
  @media (max-width:790px) {
    padding-left: 40px;
  }
  @media (max-width:720px) {
    padding-left: 20px;
  }
  @media (max-width:640px) {
    padding-left: 90px;
  }
  @media (max-width:575px) {
    padding-left: 80px;
    
  }
  @media (max-width:550px) {
    padding-left: 60px;
    
  }
  @media (max-width:520px) {
    padding-left: 50px;
    
  }
  @media (max-width:500px) {
    /* padding-left: 50px; */
    padding-left: 0px;
     flex-direction : column;
     align-items: center;
     
  }
 
`;

// const ProjectCard = styled.div`
//   flex: 1 1 200px;
//   min-width: 150px;
//   max-width: 210px;
//   height: 200px;
//   width: 200px;
//   box-sizing: border-box;
//   border: 1px solid #333;
//   border-radius: 10px;
//   position: relative;
//   overflow: hidden; /* prevents ::after from leaking */
//   /* background-image: url(${props => props.bg}); */
//   background-repeat: no-repeat;
//   background-size: cover;
  
//   /* > * {
//     position: relative;
//     z-index: 2; 
//   } */ 

//     h1{
//       position: absolute;
//       height: 100%;
//       width: 100%;
//       inset: 0;
//       background: rgba(90, 234, 7, 0.5);
//     color: white;
//     font-size: 20px;
   
//   /* display: flex;
//   align-items: flex-end;
//   justify-content: center; */
//   opacity: 0;
//   transition: opacity 0.3s ease;
//    /* z-index: 1; */
//     }

//     &:hover h1{
//        opacity: 0.4;
//     }

//     span{
//       position: absolute;
//       color: pink;
//       text-align: center;
//       margin-top: 100px;
//     }

//   @media (max-width: 500px) {
//     width: 80%;
//     max-width: none;
//     min-width: 0;
//     flex: 0 0 auto;
//   }

//   @media (max-width: 450px) {
//     width: 90%;
//   }
// `;



const ProjectCard = styled.div`
  /* flex: 1 1 200px; */
  min-width: 150px;
  max-width: 210px;
  height: 200px;
  width: 200px;
  box-sizing: border-box;
  border: 1px solid #333;
  border-radius: 10px;
  position: relative;
  overflow: hidden;
  background-image: url(${props => props.bg});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;

  h1 {
    position: absolute;
    inset: 0;
    bottom: 0;
    width: 100%;
    margin: 0;
    background: rgba(255, 165, 0, 0.7); 
    /* color: orange; */
    font-size: 18px;
    text-align: center;
    /* padding: 8px 5px; */
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover h1 {
    opacity: 0.4;
  }

  span{
    position: absolute;
    color:  green;
    top: 50%;
    left: 50%;
    transform: translate(-50%,-50%);
  }

  @media (max-width: 500px) {
    width: 80%;
    max-width: none;
    min-width: 0;
    flex: 1 1 auto;
  }

  @media (max-width: 450px) {
    width: 90%;
  }
`;

 const data=[
  {id:1,
    name:"weather app",
    stack:"html,css,js",
    video:'',
    image:flipkart,
    description:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis temporibus, vero nemo explicabo, minima debitis eligendi reiciendis neque eum vitae, necessitatibus inventore quas minus in optio nihil illo numquam quae?'
  },
  {id:2,
    name:"weather app",
    stack:"html,css,js",
    video:'',
    image:flipkart,
    description:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis temporibus, vero nemo explicabo, minima debitis eligendi reiciendis neque eum vitae, necessitatibus inventore quas minus in optio nihil illo numquam quae?'
  },
  {id:3,
    name:"weather app",
    stack:"html,css,js",
    video:'',
    image:flipkart,
    description:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis temporibus, vero nemo explicabo, minima debitis eligendi reiciendis neque eum vitae, necessitatibus inventore quas minus in optio nihil illo numquam quae?'
  },
  {id:4,
    name:"weather app",
    stack:"html,css,js",
    video:'',
    image:flipkart,
    description:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis temporibus, vero nemo explicabo, minima debitis eligendi reiciendis neque eum vitae, necessitatibus inventore quas minus in optio nihil illo numquam quae?'
  },
  {id:5,
    name:"weather app",
    stack:"html,css,js",
    video:'',
    image:flipkart,
    description:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis temporibus, vero nemo explicabo, minima debitis eligendi reiciendis neque eum vitae, necessitatibus inventore quas minus in optio nihil illo numquam quae?'
  },
  {id:6,
    name:"weather app",
    stack:"html,css,js",
    video:'',
    image:flipkart,
    description:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis temporibus, vero nemo explicabo, minima debitis eligendi reiciendis neque eum vitae, necessitatibus inventore quas minus in optio nihil illo numquam quae?'
  },
  {id:7,
    name:"weather app",
    stack:"html,css,js",
    video:'',
    image:flipkart,
    description:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis temporibus, vero nemo explicabo, minima debitis eligendi reiciendis neque eum vitae, necessitatibus inventore quas minus in optio nihil illo numquam quae?'
  },
  {id:8,
    name:"weather app",
    stack:"html,css,js",
    video:'',
    image:flipkart,
    description:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis temporibus, vero nemo explicabo, minima debitis eligendi reiciendis neque eum vitae, necessitatibus inventore quas minus in optio nihil illo numquam quae?'
  },

 ]




  return (
    <Container>
        <Heading>
        <hr />
        <h1>
          MY <span>Portfolio</span>
        </h1>
        <hr />
      </Heading>
       <ProjectContainer>
        {data.map((card) => (
  <ProjectCard key={card.id} bg={card.image}>
    {/* <h1 >{card.name}</h1> */}
    <h1 ><span>{card.name}</span></h1>
  </ProjectCard>
))}

       
        
        
       </ProjectContainer>
    </Container>
  )
}

export default Projects