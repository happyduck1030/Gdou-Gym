import React from 'react'
import BannerSection from "../components/banner/Index"
import EquipmentSection from "../components/equipment/Index"
import VenueSection from "../components/venue/Index"
import EventManageSection from "../components/eventManage/Index"

const Home = () => {
  return (
    <main>
      <BannerSection />
      <EquipmentSection />
      <VenueSection />
      <EventManageSection />
    </main>
  )
}

export default Home