import React from 'react'
import { X } from 'lucide-react'
import { DIFFICULTIES, GRID_SIZES } from '../utils/constants'
import '../styles/SettingsSlider.css'

const SettingsSlider = ({
  isOpen,
  onClose,
  gridSize,
  onGridSizeChange,
  difficulty,
  onDifficultyChange
}) => {
  const handleOverlayClick = e => {
    if (e.target.classList.contains('settings-slider__overlay')) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className='settings-slider__overlay' onClick={handleOverlayClick}>
      <div className='settings-slider'>
        <div className='settings-slider__header'>
          <h2 className='settings-slider__title'>Settings</h2>
          <button
            className='settings-slider__close-button'
            onClick={onClose}
            aria-label='Close settings'
          >
            <X size={24} />
          </button>
        </div>

        <div className='settings-slider__content'>
          <div className='settings-slider__section'>
            <h3 className='settings-slider__section-title'>Grid Size</h3>
            <div className='settings-slider__grid-buttons'>
              {GRID_SIZES.map(size => (
                <button
                  key={size}
                  className={`settings-slider__grid-button ${
                    gridSize === size
                      ? 'settings-slider__grid-button--active'
                      : ''
                  }`}
                  onClick={() => onGridSizeChange(size)}
                >
                  {size}×{size}
                </button>
              ))}
            </div>
          </div>

          <div className='settings-slider__section'>
            <h3 className='settings-slider__section-title'>Difficulty</h3>
            <div className='settings-slider__difficulty-buttons'>
              {DIFFICULTIES.map(level => (
                <button
                  key={level}
                  className={`settings-slider__difficulty-button ${
                    difficulty === level
                      ? 'settings-slider__difficulty-button--active'
                      : ''
                  }`}
                  onClick={() => onDifficultyChange(level)}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsSlider
