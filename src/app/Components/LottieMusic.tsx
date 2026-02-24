"use client"

import React from 'react'
import Lottie from "lottie-react";
import testJson from "../Lotties/wave.json"

function LottieMusic() {

    

  return (
   <Lottie animationData={testJson} loop={true} />
  )
}

export default LottieMusic
