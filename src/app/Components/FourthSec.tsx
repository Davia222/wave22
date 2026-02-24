"use client"
import React, { useRef, useState } from 'react'
import {motion, useMotionValueEvent, useScroll } from 'motion/react'
import Image from 'next/image'

function FourthSec() {

  const fourthSec = useRef(null)

  const [theColor,setTheColor] = useState("black")

  const {scrollYProgress:fourSecPro}  = useScroll({
    target:fourthSec,
    offset:["start", "end"]
   
  })

  useMotionValueEvent( fourSecPro,"change", (value:Number)=>{
   

    if(value){
      setTheColor("white")
    }
    else{
      setTheColor("black")
    }
  } )


  return (
   <>

   <motion.section className='fourthSec' ref={fourthSec} style={{backgroundColor:theColor, transition:"0.5s"}} layout >

     <div className='ourSounds'> 

      <p>SOUNDS</p>

     </div>

     <div className='ourStory'>

      <p>STORY</p>

     </div>

   </motion.section>

 

   </>
  )
}

export default FourthSec
