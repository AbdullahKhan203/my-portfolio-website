import { useState } from 'react'
import './App.css'
import AboutMe from './publicSite/components/AboutMe/AboutMe'
import ContactForm from './publicSite/components/ContactForm/ContactForm'
import Footer from './publicSite/components/footer/Footer'
import HeroSection from './publicSite/components/HeroSection/HeroSection'
import Navbar from './publicSite/components/navbar/Navbar'
import Projects from './publicSite/components/Projects/Projects'
import Skills from './publicSite/components/Skills/Skills'
import TimeLine from './publicSite/components/TimeLine/TimeLine'
import Home from './publicSite/pages/home/Home'
import styled from 'styled-components'

const Container=styled.div`
  width: 100%;
  height: max-content;
  background-color:#0d1321 ;
  /* background-color:#90E0EF ; */
  position: relative;
  z-index: -3;
`

function App() {
      // const [mode,setMode]=useState('dark')
      // setMode('light')
  return (
  <Container >
  {/* <Navbar /> */}
  <HeroSection mode='dark'/>
   <TimeLine/>
  <AboutMe mode='dark' />
  <Skills  mode='dark' />
  <Projects  mode='dark' />
   <ContactForm mode='dark' />
   <Footer  mode='dark'  />
  </Container>
  )
}

export default App
