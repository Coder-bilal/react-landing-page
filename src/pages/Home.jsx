import React from 'react'
import Header from '../components/Header/Header'
import StyledBanner from '../components/StyledBanner/StyledBanner'
import { bannerText } from '../utils/constant/Banner'
import Banner2 from '../components/StyledBanner/Banner2'
import { banner2Text } from '../utils/constant/Banner2'
import Banner3 from '../components/StyledBanner/Banner3'
import { banner3Text } from '../utils/constant/Banner3'
import Services from '../components/Services/Services'
import Banner4 from '../components/StyledBanner/Banner4'
import { banner4Text } from '../utils/constant/Banner4'
import Footer from '../components/Footer/Footer'

function Home() {
  return (
    <div>
      <Header/>
      <StyledBanner data={bannerText}/>
      <Banner2 data={banner2Text}/>
      <Banner3 data={banner3Text}/>
      <Services />
      <Banner4 data={banner4Text}/>
      <Footer />
    </div>
  )
}

export default Home
