import React from 'react'
import Intro from '../components/Intro'
import Gallery from '../components/Gallery'
import OurStory from '../components/OurStory'
import LanternBackground from '../components/LanternBackground'
import MusicPlayer from '../components/MusicPlayer'
import Location from '../components/Location'

const Home = () => {
  return (
    <div>
      <LanternBackground/>
    <Intro/>
    <Gallery/>
    <OurStory/>
    <Location/>
    <MusicPlayer/>
    </div>
  )
}

export default Home