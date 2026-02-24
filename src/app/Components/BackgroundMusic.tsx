"use client"

import { motion } from 'motion/react';
import React, { useEffect, useRef, useState } from 'react'



function BackgroundMusic() {

    const[startOn,setStartOn] = useState(true)

    const backgroundMusic = useRef<HTMLAudioElement | null>(null);

    

    useEffect(()=>{

        backgroundMusic.current = new Audio("/BackgroundMusic/passionDC3.m4a")

        backgroundMusic.current.loop = true; 
    },[])

  return (

    <>

    { startOn && 

    <section className='bgMusicScreen'>

        <motion.button className='startButton' onClick={()=>{
           backgroundMusic.current?.play();
           setStartOn(false)
        }}
        animate={{scale:[0.9,1,0.9], transition:{duration:1, repeatType:"loop", ease:"easeInOut", repeat:Infinity}}}
        >
            START
        </motion.button>

    </section>
    }

    </>
  )
}

export default BackgroundMusic
