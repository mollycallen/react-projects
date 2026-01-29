import React from 'react'
import Slider from './Slider'
import { DIFFICULTIES, GRID_SIZES } from '../utils/constants'
import '../styles/Settings.css'

const SettingsSlider = ({
  isOpen,
  onClose,
  gridSize,
  onGridSizeChange,
  difficulty,
  onDifficultyChange
}) => {
  return (
    <Slider isOpen={isOpen} onClose={onClose} title='Settings'>
      <div className='slider__section'>
        <h3 className='slider__section-title'>Grid Size</h3>
        <div className='settings__grid-buttons'>
          {GRID_SIZES.map(size => (
            <button
              key={size}
              className={`settings__grid-button ${
                gridSize === size ? 'settings__grid-button--active' : ''
              }`}
              onClick={() => onGridSizeChange(size)}
            >
              {size}×{size}
            </button>
          ))}
        </div>
      </div>

      <div className='slider__section'>
        <h3 className='slider__section-title'>Difficulty</h3>
        <div className='settings__difficulty-buttons'>
          {DIFFICULTIES.map(level => (
            <button
              key={level}
              className={`settings__difficulty-button ${
                difficulty === level
                  ? 'settings__difficulty-button--active'
                  : ''
              }`}
              onClick={() => onDifficultyChange(level)}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </Slider>
  )
}

export default SettingsSlider
