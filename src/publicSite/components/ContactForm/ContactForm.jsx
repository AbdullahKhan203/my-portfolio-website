import React, { useState } from 'react'
import styled from 'styled-components'
import {keyframes} from 'styled-components';

const blink = keyframes`
  0%, 100% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
`;

const Container=styled.div`
      max-width: 850px;
      margin: auto;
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


const Form=styled.form`
width:100%;
border: 2px solid red;
 padding: 1rem;
 display: flex;
 height: max-content;
 flex-direction: column;
`;

export const InputContainer = styled.div`
  position: relative;
  margin: 6px 0;
  width: 100%;
`;

export const StyledInput = styled.input`
  width: 100%;
  height: 40px;
  font-size: 16px;
  color: black;
  padding: 0 10px;
  background: transparent;
  border: 1.2px solid black;
  outline: none;
  border-radius: 5px;

  &:focus + label,
  &:not(:placeholder-shown) + label {
    top: 0;
    font-size: 12px;
    background-color: white;
  }
`;

export const FloatingLabel = styled.label`
  position: absolute;
  top: 50%;
  left: 10px;
  font-size: 16px;
  color: black;
  transform: translateY(-50%);
  padding: 0 5px;
  pointer-events: none;
  transition: 0.3s ease;
  background-color: transparent;
`;
export const SubmitBtn = styled.button`
  color: white;
  background-color: black;
  height: 30px;
  width: 150px;
  border-radius:5px;
  margin-left: auto;
`;




const ContactForm = () => {
   const [data,setData]=useState({
    userName:"",
    subject:"",
    message:""
   })
  

  const handleChange=(e)=>{
    e.preventDefault();

    setData((prev)=>({...prev,
      [e.target.name ]: e.target.value}))
  }
  const handleSubmit=(e)=>{
    e.preventDefault();

    setData({
        userName:"",
    subject:"",
    message:""
    })
    
  }
  return (
    <Container>
<Heading>
    <hr />
    <h1>Contact <span>Me</span></h1>
    <hr />
</Heading>
   <Form onSubmit={handleSubmit}>
   <InputContainer>
  <StyledInput type="text" required placeholder="" name="userName" value={data.userName} onChange={handleChange}  />
  <FloatingLabel>Name</FloatingLabel>
</InputContainer>
   <InputContainer>
  <StyledInput type="text" required placeholder=" " name="subject"  value={data.subject}  onChange={handleChange} />
  <FloatingLabel>Subject</FloatingLabel>
</InputContainer>
   <InputContainer>
  <StyledInput type="text" required placeholder=" "  name="message"  value={data.message} onChange={handleChange} />
  <FloatingLabel>Message</FloatingLabel>
</InputContainer>
<SubmitBtn>Send Message</SubmitBtn>



     
     
    
   
   </Form>
    </Container>
  )
}

export default ContactForm