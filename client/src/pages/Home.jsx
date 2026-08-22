import React from 'react'
import Hero from '../components/Home/Hero'
import EmpowermentIntroduction from '../components/Home/EmpowermentIntroduction'
import EmpowermentJourney from '../components/Home/EmpowermwntJourney'
import LearningEcosystem from '../components/Home/LearningEcosystem'
import ServiceEcosystem from '../components/Home/ServiceEcosystem'
import ImpactMetrics from '../components/Home/ImpactMetrics'
import CommunitySection from '../components/Home/CommunitySection'
import FinalCTA from '../components/Home/FinalCTA'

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
      <FinalCTA/>
    </div>
  )
}

export default Home

