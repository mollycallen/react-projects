import React from 'react'
import '../styles/WinModal.css'

const WinModal = ({ onPlayAgain, moveCount }) => {
  return (
    <div className='win-modal-overlay'>
      <div className='win-modal-content' onClick={e => e.stopPropagation()}>
        <h2 className='win-modal-heading'>YOU WIN!</h2>
        <p className='win-modal-message'>
          Congratulations! All lights are off!
        </p>
        <p className='win-modal-stats'>
          Completed in{' '}
          <span className='win-modal-stats-value'>{moveCount}</span>{' '}
          {moveCount === 1 ? 'move' : 'moves'}
        </p>
        <button className='win-modal-button' onClick={() => onPlayAgain()}>
          Play Again
        </button>
      </div>
    </div>
  )
}

export default WinModal
