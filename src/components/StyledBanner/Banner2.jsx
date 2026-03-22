import React from 'react'
import styles from './Styled.module.css'

function Banner2({data}) {
  const {subTitle,heading,description}=data
  return (
    <div className={styles.BannerWrapper2}>
      <div className={styles.mainbox2}>
        <div>
          <p>{subTitle}</p>
          <h1>{heading}</h1>
          <p>{description}</p>
          <button className={styles.getStartedBtn2}>View Case Study</button>
        </div>
      </div>
      <div>
        <img src="./assets/images/bannerlogo2.jpg" alt="" />
      </div>
    </div>
  )
}

export default Banner2
