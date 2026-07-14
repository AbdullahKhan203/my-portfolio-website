import React from 'react'
import styled,{keyframes} from 'styled-components'

const blink=keyframes`
    0%,100%{
        opacity: 1;
    }
    50%{
        opacity: 0;
    }
`

const Foter=styled.div`
    height:50px;
    max-width: 850px;
    /* border-top: 2px solid red; */
    margin: auto;
    padding: 0 8px;
    background-color:  ${props => props.mode === 'dark' ? '#0d1321' : '#90E0EF'};
    h1{
        animation: ${blink} 1s infinite;
        color: ${props => props.mode === 'dark' ? 'white' : 'black'};
        /* text-align: center; */
}
`

const Footer = (props) => {
    const {mode}=props
  return (
    <Foter mode={mode}>
        <h1>Thanks For Scrooling</h1>
    </Foter>
  )
}

export default Footer