import React from 'react'
import './Card.css'
const Card = ({ d }) => {
  return (
    <div className='card-container'>
      {d.map((e, i) => (
        <div className="card" key={e.id}>
          <span>{i+1}</span>
          <img src={e.download_url} alt="Loading.."/>
          <p>{e.author}</p>
        </div>
      ))}
    </div>
  )
}


export default Card
