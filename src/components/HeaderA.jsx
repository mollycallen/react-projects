import React from 'react'
import { Lightbulb, Settings, Info } from 'lucide-react'
import '../styles/Header.css'

const Header = ({
  onSettingsClick,
  onInfoClick,
  moveCount,
  minMoves,
  onNewGame,
  onReset,
  onHint,
  hintAvailable
}) => {
  return (
    <header className='header'>
      <div className='header__top'>
        <div className='header__left'>
          <Lightbulb className='header__icon header__icon--bulb' size={24} />
          <h1 className='header__title'>LIGHTS OUT</h1>
        </div>
        <div className='header__actions'>
          <button
            className='header__info-button'
            onClick={onInfoClick}
            aria-label='How to play'
          >
            <Info className='header__icon header__icon--clickable' size={24} />
          </button>
          <button
            className='header__settings-button'
            onClick={onSettingsClick}
            aria-label='Open settings'
          >
            <Settings
              className='header__icon header__icon--clickable'
              size={24}
            />
          </button>
        </div>
      </div>

      <div className='header__controls'>
        <div className='header__buttons'>
          <button
            className='header__control-button header__control-button--primary'
            onClick={() => onNewGame()}
          >
            New Game
          </button>
          <button
            className='header__control-button header__control-button--secondary'
            onClick={onReset}
          >
            Reset
          </button>
        </div>
        <div className='header__status'>
          <div className='header__move-count'>
            Min: <span className='header__move-count-value'>{minMoves}</span>
            {' | '}
            Moves: <span className='header__move-count-value'>{moveCount}</span>
          </div>
          <button
            className='header__hint-button'
            onClick={onHint}
            disabled={!hintAvailable}
            aria-label='Get a hint'
          >
            💡 Hint
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
