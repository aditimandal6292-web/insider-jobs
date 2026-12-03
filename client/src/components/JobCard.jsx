import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const JobCard = ({ job }) => {

  const navigate = useNavigate();

  return (
    <div className="border p-6 shadow rounded">
      {/* Company Logo */}
      <div className="flex justify-between items-center">
        <img className="h-8" src={assets.company_icon} alt="" />
      </div>

      {/* Job Title */}
      <h4 className="font-medium text-xl mt-2">{job.title}</h4>

      {/* Location & Level */}
      <div className="flex items-center gap-3 mt-2 text-xs">
        <span className="flex items-center gap-1 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded">
          <img src={assets.location_icon} alt="" />
          {job.location}
        </span>

        <span className="flex items-center gap-1 bg-red-50 border border-red-200 px-4 py-1.5 rounded">
          <img src={assets.person_icon} alt="" />
          {job.level}
        </span>
      </div>

      {/* Description */}
      <p
        className="text-gray-500 text-sm mt-4"
        dangerouslySetInnerHTML={{
          __html: job.description.slice(0, 150),
        }}
      ></p>

      {/* Buttons */}
      <div className="flex gap-4 mt-4 text-sm">
        <button onClick={() => {navigate(`/apply-job/${job._id}`); scrollTo(0,0)}}className="bg-blue-600 text-white px-4 py-2 rounded">
          Apply now
        </button>

        <button onClick={() => {navigate(`/apply-job/${job._id}`); scrollTo(0,0)}}className="border border-gray-400 px-4 py-2 rounded">
          Learn more
        </button>
      </div>
    </div>
  )
}

export default JobCard