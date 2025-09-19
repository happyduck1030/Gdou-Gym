import React from "react"
import { useNavigate } from "react-router-dom"

const EventManageSection: React.FC = () => {
  const navigate = useNavigate()
  return (
    <section id="eventManage" className="w-full min-h-[60vh] bg-gray-50 flex flex-col items-start justify-start px-4 py-10">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">赛事申请</h2>
      <button
        className="rounded-md bg-secondary-500 text-white px-6 py-2 hover:bg-primary-500"
        onClick={() => navigate('/events')}
      >
        前往赛事申请页面
      </button>
    </section>
  )
}

export default EventManageSection


