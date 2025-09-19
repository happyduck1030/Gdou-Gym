import React from "react"
import { useNavigate } from "react-router-dom"

const EquipmentSection: React.FC = () => {
  const navigate = useNavigate()
  return (
    <section id="equipment" className="w-full min-h-[60vh] bg-gray-50 flex flex-col items-start justify-start px-4 py-10">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">器材申请</h2>
      <button
        className="rounded-md bg-secondary-500 text-white px-6 py-2 hover:bg-primary-500"
        onClick={() => navigate('/equipment')}
      >
        前往器材申请页面
      </button>
    </section>
  )
}

export default EquipmentSection


