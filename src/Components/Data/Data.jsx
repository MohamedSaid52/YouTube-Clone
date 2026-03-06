import React from 'react'

export default function Data({item,index}) {
  return (
    <div
              style={{
                display: "flex",
                
                alignItems: "center", 
                marginBottom:'10px',
                marginTop:'10px',
               
              }}
              key={index}
            >
              <img
                src={item.snippet.thumbnails.medium.url}
                alt={item.snippet.title}
               
              />
              <div style={{marginLeft:'15px'}}>
                <h3>{item.snippet.title}</h3>
                <h4 style={{color:'grey'}}>{item.snippet.channelTitle}</h4>
                <p style={{color:'grey'}}>{item.snippet.description}</p>
              </div>
            </div>
  )
}


