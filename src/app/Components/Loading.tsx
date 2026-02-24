"use client"

import React, { useEffect, useState } from 'react'
import { easeIn, motion } from "motion/react"


function Loading() {


  const [transitioner, setTransitioner] = useState(false)
  const [loaderOff, setLoaderOff] = useState(true)
  const [welcomeState, setWelcomeState] = useState(false)
 
  useEffect(()=>{

    const fadeInTimout = setTimeout(() => {
    setTransitioner(true)
   
    setLoaderOff(false)

    
    }, 7000);

    if(transitioner === true){
      setWelcomeState(true)
    }


    return ()=> clearTimeout(fadeInTimout) 

  },[transitioner])


  const [coverState,setCoverState] = useState(true)


  useEffect(()=>{
    const coverBackground = setTimeout(() => {
      setCoverState(false)
    }, 3000);

    return ()=> clearTimeout(coverBackground)
  },[coverState])



  /////////////////////////////////////////// stagger animation function /////////////////////////////////////

  const varients1:any = {

 hidden :{
    y:"100vh"
  },

  visible : {
    y:"0",

     transition:{
      duration:1,
      ease:"easeInOut",
      staggerChildren:0.5,
    },
  },
}

const childVarient: any ={

  hidden:{
   y:"0"
  },

  visible:{
    y:"-100vh",
    transition:{
    duration:1,
    easeIn:"easeOut"
  }
    
  }
}


  return (

   <>
<section className='loadingAlpha' >

   {coverState && <motion.div className="cover" initial={{y:0}} animate={{y:"-100vh",backgroundColor:"#aaaa", transition:{duration:1, delay:2, ease:"easeInOut"}}} >

   

    <motion.p 
    animate={{opacity:[0, 1],y:[0,-50] ,transition:{repeatType:"mirror",repeat: Infinity, duration:0.5, ease:"easeInOut"  }}}
    >The Beat</motion.p>

   

    </motion.div>}

   {loaderOff && <div className='loading'>

  
{/* ///////// backGround Image with 22 ////////////// */}

    </div>}

   {loaderOff && <h1 className='loadingTxt'> </h1>}

   {transitioner &&  <motion.div className='backgroundFadeOut' 
   variants={varients1}
   initial="hidden"
   animate="visible"
   >

      <motion.div className='waveUp1' variants={childVarient}> </motion.div>

      <motion.div className='waveUp2' variants={childVarient}> </motion.div>

      <motion.div className='waveUp3' variants={childVarient}> </motion.div>

      <motion.div className='waveUp4' variants={childVarient}> </motion.div>

      <motion.div className='waveUp5' variants={childVarient}> </motion.div>

     

    </motion.div>}

    {welcomeState && <motion.p className='loadingWel'
    initial={{opacity:0,y:"100vh"}}
    animate={{opacity:1,y:0,backgroundColor:"#aaaaaa27",transition:{delay:2,duration:1, ease:"easeInOut"}}}
    >
      Wave 22  <motion.span
            animate={{opacity:[1,0], transition:{duration:0.3, ease:"easeInOut", repeatType:"mirror", repeat: Infinity, }}}
         >_</motion.span>
      </motion.p>}

    </section>
    

  

   </>

  )
}

export default Loading
