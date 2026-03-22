import React from 'react'
import styles from './Styled.module.css'

function Banner3({data}) {
  const {subTitle,heading,description}=data
  return (
    <div className={styles.BannerWrapper}>
      <div className={styles.mainbox}>
        <div>
          <p>{subTitle}</p>
          <h1>{heading}</h1>
          <p>{description}</p>
          <button className={styles.getStartedBtn}>Learn More</button>
        </div>
      </div>
      <div>
        <img src="./assets/images/banner3.svg" alt="" />
      </div>
    </div>
  )
}

export default Banner3
