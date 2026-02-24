"use client"
import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {Squash as Hamburger } from 'hamburger-react'
import { easeInOut, motion, useAnimate, animate, useScroll, useMotionValueEvent } from 'motion/react'
import Lottie from 'lottie-react'
import LottieMusic from './LottieMusic'
import { div } from 'motion/react-client'





const Header:React.FC<any> = ({triggerHeader})=> {

  ///////////////////////////////////// Up and down header effect onScroll ///////////////////////

const [hamburg, setHamburg] = useState(100)


 const [scope, animate] = useAnimate()

 const [goingUp, setGoingUp] = useState(0)


 const {scrollY} = useScroll()

/////////////

 useMotionValueEvent(scrollY, "change", (value)=>{
 
  const prevValue:any = scrollY.getPrevious()

  if(value > prevValue && value > 150){
    setGoingUp(-100)
  }
  else{
    setGoingUp(0)
  }
 })



 ///////////////////////////////////// Up and down header effect onScroll Ends ///////////////////////


 ///////////////////////////////////// Change color second section ///////////////////////

 const {scrollYProgress} = useScroll({
  offset:["start end", "end"],
  target:triggerHeader
 })


const [headerColor,setHeaderColor] = useState("")


 useMotionValueEvent(scrollYProgress, "change", (value2)=>{


  console.log(value2)

  if(value2 > 0.2){
    setHeaderColor("#000000")
  }

  if(value2 < 0.2){
    setHeaderColor("")
  }

 })

 /////////////////////////// menu enter //////////////////////

 const [menuOpen, setmenuOpen] = useState(true)

 const menuFunc = ()=>{
  if(menuOpen){
    setmenuOpen(false)
  }

  else{
    setmenuOpen(true)
  }
 }

 

  return (
    <>
    <motion.header style={{
      position:"sticky",
      top:0,
      backgroundColor:headerColor,
      

    
    
    }}

    ref={scope}

    initial={{y:0}}
    animate={{y:goingUp, transition:{duration:0.3, ease:"easeInOut"}}}
    >

      <motion.div className='logo'
       initial={{x:-200}}
       animate={{x:0, transition:{duration:1, ease:"easeInOut" } }}
      >
        <Image src={"wave22Logo1.svg"} alt='logo' height={85} width={85}/>
      </motion.div>

      <div className='headerStrecher'>

      </div>

      {menuOpen ? <div className='contactAndHamburger'>

      

      <motion.div
      initial={{x:"100%"}}
      animate={{x:"0%", transition:{ease:"easeInOut", duration:1}, originX:"right"}}
      ><LottieMusic/></motion.div>

      </div> : <motion.div className='contactAndHamburger2'
     
      ><motion.nav 
      initial={{x:"100%"}}
      animate={{x:"0%", transition:{ease:"easeInOut", duration:1}, originX:"right"}}
      ><p>Home</p> <p>About</p> <p>Contact</p> <p>◆</p>
      </motion.nav>

      </motion.div>}

      <p className='menuButton' onClick={menuFunc}>Menu</p>

    </motion.header>
    </>
  )
}

export default Header
