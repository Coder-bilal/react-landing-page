import React from 'react'
import styles from './Styled.module.css'

function Banner4({data}) {
  const {subTitle,heading,description}=data
  return (
    <div className={styles.BannerWrapper4}>
      <div className={styles.mainbox4}>
        <div>
          <p>{subTitle}</p>
          <h1>{heading}</h1>
          <p>{description}</p>
          <button className={styles.getStartedBtn4}>Sign Up Now</button>
        </div>
      </div>
      <div>
        <img src="./assets/images/banner4.svg" alt="secure" />
      </div>
    </div>
  )
}

export default Banner4


