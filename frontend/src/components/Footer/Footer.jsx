import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.newlogo} alt='' className='newlogo'/>
            <p>Footer page</p>
            <div className="footer-social-icon">
                <img src={assets.facebook_icon} alt=''/>
                <img src={assets.twitter_icon} alt=''/>
                <img src={assets.linkedin_icon} alt=''/>
            </div>
        </div>
        <div className="footer-content-center">
            <h2>Company</h2>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>Get In Touch</h2>
            <ul>
                <li>+1-123-4567-890</li>
                <li>contact@gmail.com</li>
            </ul>
        </div>
      </div>
        <hr/>
        <p className="footer-copyright">
            Copyright 2025 @ Paripurna.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer
