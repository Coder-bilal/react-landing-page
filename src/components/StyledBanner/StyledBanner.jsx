import React from 'react'
import styles from './Styled.module.css'

function StyledBanner({data}) {
  const {subTitle,heading,description}=data
  return (
    <div className={styles.BannerWrapper}>
      <div className={styles.mainbox}>
        <div>
          <p>{subTitle}</p>
          <h1>{heading}</h1>
          <p>{description}</p>
          <button className={styles.getStartedBtn}>Get Started</button>
        </div>
      </div>
      <div>
        <img src="./assets/images/banner.svg" alt="" />
      </div>
    </div>
  )
}

export default StyledBanner
