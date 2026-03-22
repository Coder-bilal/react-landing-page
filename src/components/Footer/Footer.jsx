import React from 'react'
import styles from './Footer.module.css'

function Footer() {
	return (
		<footer className={styles.footer}>
			<div className={styles.newsletter}> 
				<h3>Join our exclusive membership to receive the latest news and trends</h3>
				<p>You can unsubscribe at any time.</p>
				<form className={styles.subscribe} onSubmit={(e)=>e.preventDefault()}>
					<input type="email" placeholder="Your Email" aria-label="Email" />
					<button type="submit">Subscribe</button>
				</form>
			</div>

			<div className={styles.linksRow}>
				<div>
					<h4>About Us</h4>
					<ul>
						<li>How it works</li>
						<li>Testimonials</li>
						<li>Careers</li>
						<li>Investors</li>
						<li>Terms of Service</li>
					</ul>
				</div>
				<div>
					<h4>Contact Us</h4>
					<ul>
						<li>Contact</li>
						<li>Support</li>
						<li>Destinations</li>
						<li>Sponsorships</li>
					</ul>
				</div>
				<div>
					<h4>Videos</h4>
					<ul>
						<li>Submit Video</li>
						<li>Ambassadors</li>
						<li>Agency</li>
						<li>Influencer</li>
					</ul>
				</div>
				<div>
					<h4>Social Media</h4>
					<ul>
						<li>Instagram</li>
						<li>Facebook</li>
						<li>Youtube</li>
						<li>Twitter</li>
					</ul>
				</div>
			</div>

			<div className={styles.bottomBar}>
				<div className={styles.brand}>
					<img src="./assets/images/logo.svg" alt="Ultra" />
					<span>ULTRA</span>
				</div>
				<span className={styles.copy}>ULTRA © 2020</span>
				<div className={styles.socials}>
					<a href="#" className={styles.iconCircle} aria-label="Facebook">
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.14 8.44 9.94v-7.03H8.08v-2.9h2.36V9.41c0-2.33 1.38-3.62 3.5-3.62.7 0 1.8.12 2.27.18v2.5h-1.28c-1.26 0-1.66.78-1.66 1.57v1.89h2.83l-.45 2.9h-2.38V22c4.78-.8 8.44-4.94 8.44-9.94z"/>
						</svg>
					</a>
					<a href="#" className={styles.iconCircle} aria-label="Instagram">
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.75-.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
						</svg>
					</a>
					<a href="#" className={styles.iconCircle} aria-label="YouTube">
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path d="M23 12.3c0-1.73-.2-3.03-.2-3.03s-.2-1.3-.8-1.87c-.77-.8-1.63-.8-2.03-.85C17.53 6.3 12 6.3 12 6.3h0s-5.53 0-7.97.25c-.4.05-1.26.05-2.03.85-.6.57-.8 1.87-.8 1.87S1 10.57 1 12.3v1.4c0 1.73.2 3.03.2 3.03s.2 1.3.8 1.87c.77.8 1.78.78 2.23.87 1.62.16 7.77.23 7.77.23s5.53 0 7.97-.25c.4-.05 1.26-.05 2.03-.85.6-.57.8-1.87.8-1.87s.2-1.3.2-3.03v-1.4zM9.75 9.75l6 3.55-6 3.55V9.75z"/>
						</svg>
					</a>
					<a href="#" className={styles.iconCircle} aria-label="Twitter">
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path d="M22 5.92c-.77.35-1.6.58-2.47.69a4.24 4.24 0 0 0 1.86-2.34 8.48 8.48 0 0 1-2.69 1.03 4.23 4.23 0 0 0-7.2 3.86 12 12 0 0 1-8.7-4.41 4.23 4.23 0 0 0 1.31 5.64 4.2 4.2 0 0 1-1.91-.53v.05c0 2.06 1.47 3.78 3.42 4.18-.36.1-.74.15-1.13.15-.28 0-.55-.03-.81-.08.55 1.73 2.15 2.99 4.05 3.03a8.49 8.49 0 0 1-5.26 1.81c-.34 0-.67-.02-1-.06a12 12 0 0 0 6.49 1.9c7.78 0 12.04-6.45 12.04-12.04l-.01-.55A8.58 8.58 0 0 0 22 5.92z"/>
						</svg>
					</a>
					<a href="#" className={styles.iconCircle} aria-label="LinkedIn">
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.83v2.2h.05c.53-1.01 1.83-2.2 3.76-2.2 4.02 0 4.76 2.65 4.76 6.1V24h-4v-7.1c0-1.69-.03-3.87-2.36-3.87-2.37 0-2.73 1.85-2.73 3.75V24h-4V8z"/>
						</svg>
					</a>
				</div>
			</div>
		</footer>
	)
}

export default Footer


