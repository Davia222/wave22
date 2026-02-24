"use client"


import Loading from "./Components/Loading";
import Homepage from "./Components/Homepage";
import { useEffect, useState } from "react";
import Lenis from 'lenis'



export default function Home() {

  //////////////// Background Music /////////////////

 

  //////////////// Lenis Begins /////////////////////


  useEffect(()=>{
    const lenis = new Lenis();
  
  // Use requestAnimationFrame to continuously update the scroll
  function raf(time:any) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  
     requestAnimationFrame(raf);
  },[])


  /////////////// lenis Ends //////////////////

  const [loading,setLoading] = useState(false)

  const [homePage, sethomePage] = useState(false)


  useEffect(()=>{
    const loadingHomeTimout = setTimeout(() => {

      setLoading(true)
      
    },11000 );

    return ()=> clearTimeout(loadingHomeTimout)
  },[])

  return (
    <>
  { !loading ? <Loading/> : <Homepage/>}




    </>
  );
}
