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
    height:40px;
    max-width: 850px;
    border-top: 2px solid red;
    margin: auto;
    padding: 0 8px;
    h1{
        animation: ${blink} 1s infinite;
        /* text-align: center; */
}
`

const Footer = () => {
  return (
    <Foter>
        <h1>Thanks For Scrooling</h1>
    </Foter>
  )
}

export default Footer