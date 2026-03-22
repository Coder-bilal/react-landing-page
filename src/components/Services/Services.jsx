import React from 'react'
import Card from '../common/Card'
import styles from './Services.module.css'
import { ServicesCard } from '../../utils/constant/ServicesCard'

function Services() {
    return (
        <section className={styles.servicesSection}>
            <h1 className={styles.sectionTitle}>Our Services</h1>
            <div className={styles.cardWrapper}>

                {
                    ServicesCard.map((item,index)=>{
                        return(
                            //  <Card data={ServicesCard[index]} />
                            //  <Card key={index} data={item}/>
                             <Card key={item.id} data={item}/>

                            
                        )
                    })
                }
                {/* <Card data={ServicesCard[0]} />
                <Card data={ServicesCard[1]}/>
                <Card data={ServicesCard[2]} /> */}
            </div>

        </section>
    )
}

export default Services
