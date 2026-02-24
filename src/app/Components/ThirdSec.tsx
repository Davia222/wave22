import { motion, scale } from 'motion/react'
import { html } from 'motion/react-client'
import React, { useState } from 'react'
import WhiteSec from './WhiteSec'
import Image from 'next/image'



const ThirdSec:React.FC<any> = ({triggerHeader})=> {

 const [whiteSec, setwhiteSec]= useState(false)

 const [daveInfo, setdaveInfo] = useState(false)

 const [lydiInfo, setLydiInfo] = useState(false)



 const [bgLink, setBgLink] = useState("")
 const[makeHover,setMakeHover] = useState(0)
   
  return (
   <>
   <motion.section className='thirdSec'
    
    
    ref={triggerHeader}
   >

            <motion.div
            className='generalInfoParent'

            onHoverStart={()=>{
              setwhiteSec(true)
              setBgLink("url(https://res.cloudinary.com/dyrzp2wi6/image/upload/v1761905949/Wave%2022/ecd813d6-8d08-4cc8-8a8c-2d9af898cb78.png)")
            
            }}

            onHoverEnd={()=>{
              setwhiteSec(false)
            }}

            onClick={()=>{
             if(daveInfo === false){
              setdaveInfo(true)
             }
             else{
              setdaveInfo(false)
             }

             if(whiteSec){
              setwhiteSec(false)
            }
            else{
              setwhiteSec(true)
            }
            }}

            >
                  <p className='artist'>ARTIST</p>

                  <p className='artistName'>DJ. DAVE</p>

                  <p className='artistPlus'>+</p>

            </motion.div>  


            {/* /////// dave Info sec //////// */}


            {daveInfo && <motion.section className='daveInfo' layout
            onHoverStart={()=>{
              setMakeHover(1)
            }}

            onHoverEnd={()=>{
              setMakeHover(0)
            }}
            >

              <motion.div className='daveImageDivHide' > <Image src="/daveImage.jpeg" height={200} width={220} alt="daveImage" /> </motion.div>

              <motion.div  animate={{scale: makeHover}} className='daveImageDiv' > <Image src="/daveImage.jpeg" height={200} width={220} alt="lydiImage"  /> 
               </motion.div>


              <div className='daveInfoNameDiv'>

                <p className='infoName'>David</p>

                <p>🎧 I’m Dave — real vibes, deep feels, and chill flows. Just music that hits. 💫</p>

              </div>

             
           

      
            </motion.section>}
            


              {/* ///////////////////////////// lydi ////////////////////////// */}




            <motion.div
             className='generalInfoParent'
             onHoverStart={()=>{
              setwhiteSec(true)
              setBgLink("url(https://res.cloudinary.com/dyrzp2wi6/image/upload/v1762067694/Wave%2022/lydiImg_k8er5n.jpg)")
            }}

            onHoverEnd={()=>{
              setwhiteSec(false)
            
            }}

            onClick={()=>{
              if(lydiInfo === false){
               setLydiInfo(true)
              

              }
              else{
               setLydiInfo(false)
              
              }

              
            
             }}


            >

              <p className='artist'>ARTIST</p>

                  <p className='artistName'>LYDI</p>

                  <p className='artistPlus'>+</p>
            </motion.div>


            {lydiInfo && <motion.section className='daveInfo' layout
            onHoverStart={()=>{
              setMakeHover(1)
            }}

            onHoverEnd={()=>{
              setMakeHover(0)
            }}
            >

              <motion.div   className='daveImageDivHide'> <Image src="/lydiImg.jpeg" height={200} width={220} alt="lydiImage" /> 
               </motion.div>

               <motion.div animate={{scale: makeHover}} className='daveImageDiv'> <Image src="/lydiImg.jpeg" height={200} width={220} alt="lydiImage"  /> 
               </motion.div>
               

               <div  className='daveInfoNameDiv'>

                <p className='infoName'>Lydia</p>

                <p>🎤 I’m Lydia — pure emotion, smooth sound, real energy. ✨</p>

              </div>

             
             

            </motion.section>}
            


   </motion.section>

    {whiteSec && <WhiteSec bgLink={bgLink} />}

   </>
  )
}

export default ThirdSec
