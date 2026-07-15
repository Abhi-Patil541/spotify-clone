import React, { useRef, useState } from 'react'
import video from '../assets/video.mp4'


const UseRef = () => {
  let [state,setState]=useState(true)
  let demo=useRef()
  console.log(demo)
  console.log(demo.current)
  let handleChange=()=>{
    setState(!state)
    (state===true) ? demo.current.play() :demo.current.pause()
  }
  return (
    <div>
      <video  ref={demo} src={video} height="300px" width="300px"></video>
      <button onClick={handleChange}>
      {
        state ? "play" : "pause"
      }
      </button>
    </div>
  )
}

export default UseRef