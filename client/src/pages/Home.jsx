import React from 'react'
import Hero from '../components/Home/Hero'
import EmpowermentIntroduction from '../components/Home/EmpowermentIntroduction'
import EmpowermentJourney from '../components/Home/EmpowermwntJourney'
import LearningEcosystem from '../components/Home/LearningEcosystem'
import ServiceEcosystem from '../components/Home/ServiceEcosystem'
import ImpactMetrics from '../components/Home/ImpactMetrics'
import CommunitySection from '../components/Home/CommunitySection'

const Home = () => {
  return (
    <div>
      <Hero/>
      <EmpowermentIntroduction/>
      <EmpowermentJourney/>
      <LearningEcosystem/>
      <ServiceEcosystem/>
      <ImpactMetrics/>
      <CommunitySection/>
    </div>
  )
}

export default Home

