"use client"

import { motion, useScroll, useTransform } from 'motion/react'
import React, { useRef, useState } from 'react'
import Header from './Header'
import Marquee from "react-fast-marquee";
import WhiteSec from './WhiteSec';
import ThirdSec from './ThirdSec';
import FourthSec from './FourthSec';
import Footer from './Footer';
import BackgroundMusic from './BackgroundMusic';




function Homepage() {

   const [enterMarque, setEnterMarque] = useState(false)

   const triggerHeader = useRef(null) 



   //////////////////// scroll with enlarge enter /////////////////////

    //////////////////// scrollText 1 ///////////////////////


   const scrollTarget1 = useRef(null)

  


   const {scrollYProgress:progress1 } = useScroll({
      target:scrollTarget1,
      offset:["start end", "end 80%"]
      
   })

   const width1 =  useTransform(progress1, [0,1], ["0%", "100%"])



   //////////////////// scrollText 2 ///////////////////////

   
   const scrollTarget2 = useRef(null)

   const {scrollYProgress:progress2 } = useScroll({
      target:scrollTarget2,
      offset:["start end", "end 80%"]
      
   })

   const width2 =  useTransform(progress2, [0,1], ["0%", "100%"])


   //////////////////// scrollText 3 ///////////////////////

   const scrollTarget3 = useRef(null)

   const {scrollYProgress:progress3 } = useScroll({
      target:scrollTarget3,
      offset:["start end", "end 80%"]
      
   })

   const width3 =  useTransform(progress3, [0,1], ["0%", "100%"])


   //////////////////// scrollText 4 ///////////////////////

   const scrollTarget4 = useRef(null)

   const {scrollYProgress:progress4 } = useScroll({
      target:scrollTarget4,
      offset:["start end", "end 80%"]
      
   })

   const width4 =  useTransform(progress4, [0,1], ["0%", "100%"])


    //////////////////// scrollText 5 ///////////////////////

    const scrollTarget5 = useRef(null)

    const {scrollYProgress:progress5 } = useScroll({
       target:scrollTarget5,
       offset:["start end", "end 80%"]
       
    })
 
    const width5 =  useTransform(progress5, [0,1], ["0%", "100%"])





  return (

   <>




   <BackgroundMusic/>



<Header triggerHeader={triggerHeader} /> 

   <section className='homePageHero' >

  

    

    {/* //////////// Hero background image ////////////// */}

    <motion.div className="heroDiv"
    initial={{scale:1.5}}
    animate={{scale:1}}
    >

  
  
    </motion.div>

  {/* ///////////////// Hero Background image Ends //////////// */}






  {/* ///////////////// Hero Section Details //////////////////// */}
  


     <section className='heroSecDetailsSec'> 

    <div>
       <motion.p className='detailsHeroLogo'
       initial={{y:-200}}
       animate={{y:0, transition:{duration:1, ease:"easeInOut"}}}
       > ● Wave 22</motion.p>

       <motion.p className='detailsHeroTxt'
        initial={{y:200}}
        animate={{y:0, transition:{duration:1, ease:"easeInOut"}}}
       >STUDIO</motion.p>


    </div>

    <div className='detailsFlexer'> </div>

     </section>


 


  </section>

    {/* ///////////////// Hero Section Details Ends //////////////////// */}




    {/* /////////////////// Home Section 2 ///////////////////////////// */}


    





   <section className='heightSpacer'></section>

   <section className='homeSec2'>

      <div   className='marqueParentDiv'>
      <motion.div
 
    initial={{y:"100%"}}

    whileInView={{y:"0", transition:{duration:1, ease:"easeInOut"}}}

    onViewportEnter={()=>{
      setEnterMarque(true)
    }}

    onViewportLeave={()=>{
      setEnterMarque(false)
    }}


   > {enterMarque && <Marquee gradient  gradientColor='black'  direction='right' className='sec2Marquee' speed={200} delay={1}>
    CREATIVE ENERGY · AUTHENTIC SOUND · BOUNDLESS TALENT · CREATIVE ENERGY · AUTHENTIC SOUND · BOUNDLESS TALENT ·
   </Marquee>} </motion.div>
      </div>

      {/* //////////////////////// scroll Text width scale ///////////////////////// */}

      <section id='about'>

         <h1 className='aboutHeader'>

            <motion.span
            animate={{opacity:[0,1], transition:{duration:0.3, ease:"easeInOut", repeatType:"mirror", repeat: Infinity, }}}
         >_</motion.span>
         
         ABOUT WAVE 22 ◆</h1>

         <motion.p ref={scrollTarget1} className='scrollTarget1'
         style={{width:width1}}
         > We’re more than a management team  </motion.p>


          <motion.p ref={scrollTarget2} className='scrollTarget1'
         style={{width:width2}}
         > we’re a creative ecosystem. </motion.p>


         <motion.p ref={scrollTarget3} className='scrollTarget1'
         style={{width:width3}}
         >Our mission is to connect voices </motion.p>


          <motion.p ref={scrollTarget4} className='scrollTarget1'
         style={{width:width4}}
         >meaningful opportunities while </motion.p>


         <motion.p ref={scrollTarget5} className='scrollTarget1'
         style={{width:width5}}
         >building, long-term careers. <motion.span
            animate={{opacity:[1,0], transition:{duration:0.3, ease:"easeInOut", repeatType:"mirror", repeat: Infinity, }}}
         >_</motion.span></motion.p>



      </section>

      {/* //////////////////////// scroll Text width scale ends ///////////////////////// */}
   

    </section>

    {/* <section className='h-900'> </section> */}


   
    <ThirdSec triggerHeader={triggerHeader} />

    <FourthSec/>

    <Footer/>
    

    



   </>

  )
}

export default Homepage
