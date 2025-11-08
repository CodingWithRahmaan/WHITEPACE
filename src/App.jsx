import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectSection from './components/ProjectSection'
import WorkplaceSection from "./components/WorkplaceSection";
import ExtensionSection from "./components/ExtensionSection";
import CustomizeSection from "./components/CustomizeSection";
import Plan from "./components/Plan";
import Data from "./components/Data";
import Sponsors from "./components/Sponsors";
import Fav from "./components/Fav";
import Client from "./components/Client";
import Footer from "./components/Footer";






export default function App(){
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <ProjectSection />
          <WorkplaceSection />
          <ExtensionSection />
          <CustomizeSection />
        <Plan />
        <Data />
        <Sponsors />
        <Fav />
        <Client />
        <Footer />

      </main>
    </div>
  )
}