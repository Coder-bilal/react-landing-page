import React, { useState } from 'react'
import styles from './Header.module.css'

function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <>
            <div className={styles.headerwrapper}>
                <div className={styles.logoWrapper}>
                    <h1><img src='./assets/images/logo.svg' alt="" />ULTRA</h1>
                </div>
                <div className={styles.navbar}>
                    <ul>
                        <li>
                            <a href="">Home</a>
                        </li>
                        <li>
                            <a href="">Services</a>
                        </li>
                        <li>
                            <a href="">Products</a>
                        </li>
                    </ul>
                    <button className={styles.signUpBtn}>SIGN UP</button>
                    <button className={styles.menuToggle} aria-label="Open menu" onClick={()=>setMenuOpen(true)}>
                        <span></span><span></span><span></span>
                    </button>
                </div>
            </div>

            <div className={`${styles.mobileOverlay} ${menuOpen ? styles.open : ''}`}>
                <div className={styles.mobileTopBar}>
                    <div className={styles.logoWrapper}>
                        <h1><img src='./assets/images/logo.svg' alt="" />ULTRA</h1>
                    </div>
                    <button className={styles.closeBtn} aria-label="Close menu" onClick={()=>setMenuOpen(false)}>×</button>
                </div>
                <ul className={styles.mobileNav}>
                    <li><a href="">Home</a></li>
                    <li><a href="">Services</a></li>
                    <li><a href="">Products</a></li>
                </ul>
                <div className={styles.mobileCta}>
                    <button className={styles.mobileSignUp}>SIGN UP</button>
                </div>
            </div>
        </>
    )
}

export default Header
