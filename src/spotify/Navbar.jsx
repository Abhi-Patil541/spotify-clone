import React from 'react'
import "../spotify/Navbar.css"
import { FaSpotify} from "react-icons/fa";
import { RiAccountCircleFill } from "react-icons/ri";
const Navbar = () => {
  return (

        <nav className="navbar">
            <div className="logo">
                <FaSpotify className="spotify-icon" />
                <span id="spotify">Spotify</span>
            </div>

            <div className="nav-links">
                <a href="">Premium Plans</a>
                <a href="">Support</a>
                <a href="">Download</a>
                <a href="">|</a>
            

            <div className="profile">
                <RiAccountCircleFill className="profile-icon" />
                <span>Profile</span>

            </div>
            </div>

        </nav>
    
  )
}

export default Navbar;