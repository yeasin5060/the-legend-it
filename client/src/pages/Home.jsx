import React from 'react'
import Hero from '../components/Home/Hero'
import EmpowermentIntroduction from '../components/Home/EmpowermentIntroduction'
import EmpowermentJourney from '../components/Home/EmpowermwntJourney'
import LearningEcosystem from '../components/Home/LearningEcosystem'
import ServiceEcosystem from '../components/Home/ServiceEcosystem'

const Home = () => {
  return (
    <div>
      <Hero/>
      <EmpowermentIntroduction/>
      <EmpowermentJourney/>
      <LearningEcosystem/>
      <ServiceEcosystem/>
    </div>
  )
}

export default Home

