import React, { useState } from 'react'
import LoadingScreen from './components/LoadingScreen/LoadingScreen.jsx'
import Hero from './components/Hero/Hero.jsx'
import Welcome from './components/Welcome/Welcome.jsx'
import OurJourney from './components/OurJourney/OurJourney.jsx'
import WeddingWeekend from './components/WeddingWeekend/WeddingWeekend.jsx'
import Gallery from './components/Gallery/Gallery.jsx'
import TravelGuide from './components/TravelGuide/TravelGuide.jsx'
import RSVP from './components/RSVP/RSVP.jsx'
import ThingsToExplore from './components/ThingsToExplore/ThingsToExplore.jsx'
import PackingGuide from './components/PackingGuide/PackingGuide.jsx'
import WeatherSunset from './components/WeatherSunset/WeatherSunset.jsx'
import ThankYou from './components/ThankYou/ThankYou.jsx'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('loading')

  return (
    <div className="app">
      {currentPage === 'loading' && (
        <LoadingScreen onComplete={() => setCurrentPage('hero')} />
      )}
      {currentPage === 'hero' && (
        <>
          <Hero />
          <Welcome />
          <OurJourney />
          <WeddingWeekend />
          <Gallery />
          <TravelGuide />
          <RSVP />
          <ThingsToExplore />
          <PackingGuide />
          <WeatherSunset />
          <ThankYou />
        </>
      )}
    </div>
  )
}

export default App