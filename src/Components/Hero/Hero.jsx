import React from 'react'
import './Hero.css'
import profile_img from'../../assets/picofme.png'

const Hero = () => {
  return (
    <div className='hero'>
      <img src={profile_img} alt="" width='150' height='100' />
      <h1> <span>I'm Yosef Birhanu</span>, A computer  Engineering Student</h1>
      <p>I am a fullstack developer</p>
      <div className="hero-action">
         <div className="hero-connect">Connect with me</div>
      <div className="hero-resume">My resume</div>
      </div>
     
      
    </div>
  );
}

export default Hero
