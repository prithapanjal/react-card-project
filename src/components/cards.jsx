import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = ({ job }) => {
  return (
    <div className="card">
      <div className="top">
        <img src={job.logo} alt={`${job.company}-logo`} width="40px" />
        <button>
          Save <Bookmark size={12} />
        </button>
      </div>
      <div className="center">
        <h3>
          {job.company} <span>{job.datePosted}</span>
        </h3>
        <h2>{job.post}</h2>
        <div className="center-1">
          <h4 className="part-time">{job.tag1}</h4>
          <h4 className="Senior-time">{job.tag2}</h4>
        </div>
      </div>
      <div className="bottom">
        <div>
          <h3>{job.pay}</h3>
          <p>{job.location}</p>
        </div>
        <button>{job.applyText}</button>
      </div>
    </div>
  )
}

export default Card
