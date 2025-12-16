import React from 'react'
import "./Navbar.css"
import menu_icon from "../../assets/menu.png"
import logo from "../../assets/logo.png"
import search_logo from "../../assets/search.png"
import upload_icon from "../../assets/upload.png"
import more_icon from "../../assets/more.png"
import notification_icon from "../../assets/notification.png"
import profile_icon from "../../assets/jack.png"
import { Link } from 'react-router-dom'

function Navbar({setSidebar}) {
  return (
    <nav className='flex-div'>
        <div className='flex-div nav-left'>
            <img className='menu-icon' onClick={() => setSidebar(prev => prev === false ? true : false)} src={menu_icon} alt="menu" />
            <Link to="/"><img className='logo' src={logo} alt="logo" /></Link>
        </div>

        <div className='flex-div nav-middle'>
            <div className="search-box flex-div">
                <input type="text" placeholder='Search' />
                <img src={search_logo} alt="search" />
            </div>
        </div>

        <div className='flex-div nav-right'>
            <img src={upload_icon} alt="upload" />
            <img src={more_icon} alt="more" />
            <img src={notification_icon} alt="notification" />
            <img className='user-icon' src={profile_icon} alt="profile" />
        </div>
    </nav>
  )
}

export default Navbar