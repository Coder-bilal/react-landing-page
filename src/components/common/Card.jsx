import React from 'react'
import styles from './Card.module.css'

const Card = ({data}) => {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>
        <img src={data.icon} alt="" />
      </div>
      <h1>{data.cardTitle}</h1>
      <p className={styles.price}>{data.price}</p>
      <p className={styles.perMonth}>per month</p>
      <div className={styles.features}>
        {data.description.split('\n').map((feature, index) => (
          <p key={index}>{feature}</p>
        ))}
      </div>
      {data.isButton ?<button className={styles.button}>Choose Plan</button>:null}
    </div>
  )
}

export default Card
