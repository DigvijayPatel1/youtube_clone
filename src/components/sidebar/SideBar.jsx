import React from 'react'
import "./SideBar.css"
import home from "../../assets/home.png"
import game_icon from "../../assets/game_icon.png"
import automobile from "../../assets/automobiles.png"
import entertainment from "../../assets/entertainment.png"
import tech from "../../assets/tech.png"
import music from "../../assets/music.png"
import blogs from "../../assets/blogs.png"
import news from "../../assets/news.png"
import jack from "../../assets/jack.png"
import simon from "../../assets/simon.png"
import tom from "../../assets/tom.png"
import megan from "../../assets/megan.png"
import cameron from "../../assets/cameron.png"

function SideBar({sidebar, category, setCategory}) {
  return (
    <div className={`sidebar ${sidebar ? "" : "small-sidebar"}`}>
        <div className="shortcut-links">
            <div className={`side-links ${category===0 ? "active" : ""}`} onClick={() => setCategory(0)}>
                <img src={home} alt="home" /><p>Home</p>
            </div>
            <div className={`side-links ${category===20 ? "active" : ""}`} onClick={() => setCategory(20)}>
                <img src={game_icon} alt="game_icon" /><p>Game</p>
            </div>
            <div className={`side-links ${category===2 ? "active" : ""}`} onClick={() => setCategory(2)}>
                <img src={automobile} alt="automobile_icon" /><p>Automobile</p>
            </div>
            <div className={`side-links ${category===24 ? "active" : ""}`} onClick={() => setCategory(24)}>
                <img src={entertainment} alt="entertainment_icon" /><p>Entertainment</p>
            </div>
            <div className={`side-links ${category===28 ? "active" : ""}`} onClick={() => setCategory(28)}>
                <img src={tech} alt="tech_icon" /><p>Technology</p>
            </div>
            <div className={`side-links ${category===10 ? "active" : ""}`} onClick={() => setCategory(10)}>
                <img src={music} alt="music_icon" /><p>Music</p>
            </div>
            <div className={`side-links ${category===22 ? "active" : ""}`} onClick={() => setCategory(22)}>
                <img src={blogs} alt="blogs_icon" /><p>Blog</p>
            </div>
            <div className={`side-links ${category===25 ? "active" : ""}`} onClick={() => setCategory(25)}>
                <img src={news} alt="New_icon" /><p>News</p>
            </div>
            <hr />
        </div>
        <div className="subscribed-list">
            <h3>Subscriptions</h3>
            <div className="side-links">
                <img src={jack} /><p>PewDiePie</p>
            </div>
            <div className="side-links">
                <img src={simon} /><p>MrBeast</p>
            </div>
            <div className="side-links">
                <img src={tom} /><p>Justin Bieber</p>
            </div>
            <div className="side-links">
                <img src={megan} /><p>5 Minutes Craft</p>
            </div>
            <div className="side-links">
                <img src={cameron} /><p>Nav Daily</p>
            </div>
        </div>
    </div>
  )
}

export default SideBar