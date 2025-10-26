import React from 'react'
import './About.css'

import theme_pattern from '../../assets/theme_pattern.svg'

import profile_img from '../../assets/image.png'
const About = () => {
  return (
    <div className='about'>
      <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={profile_img} />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>I am an experienced Web Developer with additional electrical Hardware skills</p>
            <p>I have done many projects in Electrical field and web related subjects </p>
          </div>
          <div className="about-skills">
            <div className="about-skill"><p>HTML&CSS</p><hr style={{width:"50%"}}/></div>
          <div className="about-skill"><p>React&JS</p><hr style={{width:"50%"}}/></div>
           <div className="about-skill"><p>JavaScript</p><hr style={{width:"50%"}}/></div>
           <div className="about-skill"><p>Next JS</p><hr style={{width:"50%"}}/></div>
          </div>
        </div>
      </div>
      <div className="about-achievments">
        <div className="about-achievment">
          <h1>3+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achievment">
          <h1>20+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achievment">
          <h1>10+</h1>
          <p>HAPPY CLIENTS</p>
        </div>
        
      </div>
    </div>
  )
}

export default About
