import React from 'react'
import Slider from './Slider'

const InfoSlider = ({ isOpen, onClose }) => {
  return (
    <Slider isOpen={isOpen} onClose={onClose} title='How to Play'>
      <div className='slider__section'>
        <h3 className='slider__section-title slider__section-title--accent'>
          Objective
        </h3>
        <p className='slider__text'>
          Turn off all the lights on the board to win the game. The goal is to
          do this in as few moves as possible.
        </p>
      </div>

      <div className='slider__section'>
        <h3 className='slider__section-title slider__section-title--accent'>
          How It Works
        </h3>
        <p className='slider__text'>
          When you click on a light, it will toggle between on and off. However,
          clicking a light also toggles the lights directly adjacent to it (up,
          down, left, and right).
        </p>
        <p className='slider__text'>
          Use this pattern to strategically turn off all the lights!
        </p>
      </div>

      <div className='slider__section'>
        <h3 className='slider__section-title slider__section-title--accent'>
          Tips
        </h3>
        <ul className='slider__list'>
          <li>
            Order doesn't matter—clicking cells in any sequence gives the same
            result
          </li>
          <li>Start from the top row and work your way down systematically</li>
          <li>
            Clicking the same cell twice cancels out, so you never need to click
            twice
          </li>
          <li>Every puzzle is solvable—keep trying different combinations!</li>
        </ul>
      </div>

      <div className='slider__section'>
        <h3 className='slider__section-title slider__section-title--accent'>
          Controls
        </h3>
        <p className='slider__text'>
          <strong>New Game:</strong> Start a fresh puzzle
          <br />
          <strong>Reset:</strong> Return to the initial board state
          <br />
          <strong>Settings:</strong> Use the gear icon to adjust grid size and
          difficulty
        </p>
      </div>
    </Slider>
  )
}

export default InfoSlider
