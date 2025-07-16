import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer'>
        <p>© {new Date().getFullYear()} CryptoMonitor. All rights reserved.</p>
    </div>
  )
}

export default Footer