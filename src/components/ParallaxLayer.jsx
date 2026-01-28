import React from 'react'

const ParallaxLayer = ({ scrollY, speed, className }) => {
  const transform = `translate3d(0, ${scrollY * speed}px, 0)`

  return (
    <div
      className={className}
      style={{
        transform,
        willChange: 'transform',
      }}
    />
  )
}

export default ParallaxLayer
