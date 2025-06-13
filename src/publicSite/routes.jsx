import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './pages/home/Home';
import Blog from './pages/Blogs/Blog';
export default function routes() {
  return (
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
    </Routes>
  )
}
