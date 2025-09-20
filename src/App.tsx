import './App.css'
import { SelectedPage } from './shared/types'
import { useEffect, useState } from 'react'
import Navbar from './components/navbar'
import { Routes, Route } from 'react-router-dom'
import EquipmentApply from './pages/EquipmentApply'
import VenueManagement from './pages/VenueManagement'
import EventApply from './pages/EventApply'
import Home from './pages/Home'
import Footer from './components/footer'
function App() {
  const [selectedPage, setSelectedPage] = useState(SelectedPage.Home)
  const [isTopOfPage, setIsTopOfPage] = useState(true)
  useEffect(()=>{
    const handleScroll=()=>{
      if(window.scrollY===0){
        setIsTopOfPage(true)
        setSelectedPage(SelectedPage.Home)
      }
      if(window.scrollY!==0){
        setIsTopOfPage(false)
      }
    }
    window.addEventListener('scroll',handleScroll)
    return ()=>window.removeEventListener('scroll',handleScroll)
  },[])
  return (
    <>
     <div className='app bg-gray-50'>
       <Navbar
        selectedPage={selectedPage}
        setSelectedPage={setSelectedPage}
        isTopOfPage={isTopOfPage}
        ></Navbar>
     <Routes>
        <Route path="/"  element={<Home setSelectedPage={setSelectedPage} />} />
       <Route path="/equipment" element={<EquipmentApply />} />
       <Route path="/venues" element={<VenueManagement />} />
       <Route path="/events" element={<EventApply />} />
     </Routes>
     <Footer />
    </div>
    </>
   
  )
}

export default App
