import React from 'react'

const Card = (props) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <a href={props.elem.url} target="_blank" rel="noopener noreferrer">
        <img 
          className="h-48 w-full object-cover"
          src={props.elem.download_url} 
          alt={`Photo by ${props.elem.author}`}
        />
        <div className="p-3">
          <h2 className="font-bold text-gray-800">{props.elem.author}</h2>
        </div>
      </a>
    </div>
  )
}

export default Card