// import React from 'react'
// import UseRef from './use-ref/UseRef'

// const App = () => {
//   return (
//     <div>
//       <UseRef/>
//     </div>
//   )
// }

// export default App

import React from 'react'
import Navbar from './spotify/Navbar'
import GreenP from './spotify/GreenP'
import Track from './spotify/Track'
import Qns from './spotify/Qns'
import Duplicate from './spotify/Duplicate'
import Black from './spotify/Black'



const App = () => {
  return (
    <div>
        <Navbar/>
        <GreenP/>
        <Track/>
        <Qns/>
        <Duplicate/>
        <Black/>
    </div>
  )
}

export default App