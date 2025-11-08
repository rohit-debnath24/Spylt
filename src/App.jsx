import React from 'react'
import NavBar from './components/NavBar'
import HeroSection from './sections/HeroSection'
import {ScrollTrigger } from "gsap/all"
import gsap from 'gsap'
import MessageSection from './sections/MessageSection'

gsap.registerPlugin(ScrollTrigger);


const App = () => {
  return (
    <main>
      <NavBar/>
      <HeroSection/>
      {/* <HeroSection/> */}
      {/* <div className='h-dvh border border-red'></div> */}
      <MessageSection/>
    
    </main>
  )
}

export default App