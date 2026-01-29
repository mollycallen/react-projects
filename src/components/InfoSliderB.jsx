import React from 'react'
import Slider from './Slider'
import '../styles/Info.css'

const InfoSlider = ({ isOpen, onClose }) => {
  return (
    <Slider isOpen={isOpen} onClose={onClose} title='How to Play'>
      <div className='slider__section'>
        <h3 className='info__section-title'>Objective</h3>
        <p className='info__text'>
          Turn off all the lights on the board to win the game. The goal is to
          do this in as few moves as possible.
        </p>
      </div>

      <div className='slider__section'>
        <h3 className='info__section-title'>How It Works</h3>
        <p className='info__text'>
          When you click on a light, it will toggle between on and off. However,
          clicking a light also toggles the lights directly adjacent to it (up,
          down, left, and right).
        </p>
        <p className='info__text'>
          Use this pattern to strategically turn off all the lights!
        </p>
      </div>

      <div className='slider__section'>
        <h3 className='info__section-title'>Tips</h3>
        <ul className='info__list'>
          <li>Start from corners and edges</li>
          <li>Work systematically across the board</li>
          <li>Remember that order matters</li>
          <li>Practice makes perfect!</li>
        </ul>
      </div>

      <div className='slider__section'>
        <h3 className='info__section-title'>Controls</h3>
        <p className='info__text'>
          <strong>New Game:</strong> Start a fresh puzzle
          <br />
          <strong>Reset:</strong> Return to the initial board state
        </p>
      </div>
    </Slider>
  )
}

export default InfoSlider
