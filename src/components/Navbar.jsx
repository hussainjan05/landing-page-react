import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

const navbar = () => {
  return (
    <>
    <div className="nav-all">
        <div className="logo"><h3>React Landing Page
</h3></div>
        <div className="items">
            <ul>
                <li onClick={() => window.scrollTo(0, 750)} >FEATURES</li>
                <li onClick={ () => window.scrollTo(0, 1200) }>ABOUT</li>
                <li onClick={ () => window.scrollTo(0, 1800) }>SERVICES</li>
                <li onClick={ () => window.scrollTo(0, 2700) }>GALLERY</li>
                <li onClick={ () => window.scrollTo(0, 3700) }>TESTIMONIALS</li>
                <li onClick={ () => window.scrollTo(0, 4300) }>TEAM</li>
                <li onClick={ () => window.scrollTo(0, 5000) }>CONTACTS</li>
            </ul>
        </div>
    </div>
    </>
  )
}

export default navbar
