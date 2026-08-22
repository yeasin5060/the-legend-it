import React from 'react'
import Hero from '../components/Home/Hero'
import EmpowermentIntroduction from '../components/Home/EmpowermentIntroduction'
import EmpowermentJourney from '../components/Home/EmpowermwntJourney'
import LearningEcosystem from '../components/Home/LearningEcosystem'

const Home = () => {
  return (
    <div>
      <Hero/>
      <EmpowermentIntroduction/>
      <EmpowermentJourney/>
      <LearningEcosystem/>
    </div>
  )
}

export default Home

