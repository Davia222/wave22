"use client"

import React from 'react'
import Marquee from 'react-fast-marquee'
import { motion } from 'motion/react'

function Footer() {
  return (
   <>

   <footer>

    <nav className='footerNav'>

        <motion.div className=" footerNavItem footerNavItem1">Home</motion.div>

        <motion.div className=" footerNavItem footerNavItem2">Sounds</motion.div>

        <motion.div className=" footerNavItem footerNavItem4">ABOUT</motion.div>

        <motion.div className=" footerNavItem footerNavItem5">PARTNERSHIP</motion.div>


        <motion.div className=" footerNavItem footerNavSpacer"></motion.div>


        <motion.div className=" footerNavItem footerNavItem6">TERMS OF USE</motion.div>
        
        <motion.div className=" footerNavItem footerNavItem7"> PRIVACY POLICY</motion.div>

    </nav>

   <Marquee gradient  gradientColor='white'  direction='right' className='footerMarquee' speed={200} delay={1}>
    CREATIVE ENERGY · AUTHENTIC SOUND · BOUNDLESS TALENT · CREATIVE ENERGY · AUTHENTIC SOUND · BOUNDLESS TALENT ·
   </Marquee>


   <h1 className='footerLogo'>●WAVE 22</h1>

   <div className='footerCopyRight'>

    <p>WAVE 22 © 2025</p>

    <p>DESIGNED BY CODAVE.SPACE</p>

   </div>

   </footer>

   </>
  )
}

export default Footer
