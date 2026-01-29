import React from 'react'
import { X } from 'lucide-react'
import '../styles/Slider.css'

const Slider = ({ isOpen, onClose, title, children }) => {
  const handleOverlayClick = e => {
    if (e.target.classList.contains('slider__overlay')) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className='slider__overlay' onClick={handleOverlayClick}>
      <div className='slider'>
        <div className='slider__header'>
          <h2 className='slider__title'>{title}</h2>
          <button
            className='slider__close-button'
            onClick={onClose}
            aria-label={`Close ${title.toLowerCase()}`}
          >
            <X size={24} />
          </button>
        </div>

        <div className='slider__content'>{children}</div>
      </div>
    </div>
  )
}

export default Slider
