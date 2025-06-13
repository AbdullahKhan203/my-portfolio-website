import React from 'react'
import './navbar.css';
import { Link } from 'react-router-dom';
import { Router,Route } from 'react-router-dom';

export default function Navbar() {
  return (
    <div className='navbar'>
      <nav>
        <ul>
         <li><Link to="/">Home</Link></li>
        <li><Link to="/blog">Blog</Link></li>
        </ul>
      </nav>
    </div>
  )
}
