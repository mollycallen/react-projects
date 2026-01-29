import React from 'react'
import Slider from './Slider'
import { DIFFICULTIES, GRID_SIZES } from '../utils/constants'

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
        <div className='slider__button-group'>
          {GRID_SIZES.map(size => (
            <button
              key={size}
              className={`slider__button ${
                gridSize === size ? 'slider__button--active' : ''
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
        <div className='slider__button-group slider__button-group--vertical'>
          {DIFFICULTIES.map(level => (
            <button
              key={level}
              className={`slider__button ${
                difficulty === level ? 'slider__button--active' : ''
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
