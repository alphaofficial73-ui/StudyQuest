'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PixelButton from './PixelButton'
import PixelBadge from './PixelBadge'

// Simple AI: win > block > center > corner > random
function findBestMove(board, aiMark, playerMark) {
  // Try to win
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      const test = [...board]; test[i] = aiMark
      if (checkWinner(test) === aiMark) return i
    }
  }
  // Block player
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      const test = [...board]; test[i] = playerMark
      if (checkWinner(test) === playerMark) return i
    }
  }
  // Center
  if (!board[4]) return 4
  // Corners
  const corners = [0, 2, 6, 8].filter(i => !board[i])
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)]
  // Edges
  const edges = [1, 3, 5, 7].filter(i => !board[i])
  if (edges.length) return edges[Math.floor(Math.random() * edges.length)]
  return -1
}

const WIN_LINES = [
  [0,1,2],[3,4,5],[6,7,8],  // rows
  [0,3,6],[1,4,7],[2,5,8],  // cols
  [0,4,8],[2,4,6],          // diagonals
]

function checkWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a]
  }
  return null
}

function getWinningLine(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return line
  }
  return null
}

const REWARDS = { win: 15, draw: 8, lose: 3 }

export default function TicTacToe({ onResult, alreadyPlayedToday }) {
  const PLAYER = 'X'
  const AI = 'O'
  const [board, setBoard] = useState(Array(9).fill(null))
  const [turn, setTurn] = useState(PLAYER)
  const [status, setStatus] = useState('playing')  // playing | won | lost | draw
  const [winningLine, setWinningLine] = useState(null)

  // AI move
  useEffect(() => {
    if (turn !== AI || status !== 'playing') return
    const timer = setTimeout(() => {
      const move = findBestMove(board, AI, PLAYER)
      if (move >= 0) {
        const newBoard = [...board]
        newBoard[move] = AI
        setBoard(newBoard)
        evaluate(newBoard)
        setTurn(PLAYER)
      }
    }, 600)
    return () => clearTimeout(timer)
  }, [turn, board, status])

  function evaluate(newBoard) {
    const winner = checkWinner(newBoard)
    const line = getWinningLine(newBoard)
    if (winner === PLAYER) {
      setStatus('won')
      setWinningLine(line)
      onResult?.('win', REWARDS.win)
    } else if (winner === AI) {
      setStatus('lost')
      setWinningLine(line)
      onResult?.('lose', REWARDS.lose)
    } else if (newBoard.every(c => c)) {
      setStatus('draw')
      onResult?.('draw', REWARDS.draw)
    }
  }

  function handleClick(idx) {
    if (status !== 'playing' || turn !== PLAYER || board[idx] || alreadyPlayedToday) return
    const newBoard = [...board]
    newBoard[idx] = PLAYER
    setBoard(newBoard)
    evaluate(newBoard)
    setTurn(AI)
  }

  function reset() {
    setBoard(Array(9).fill(null))
    setTurn(PLAYER)
    setStatus('playing')
    setWinningLine(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-2">
          <PixelBadge tone={status === 'won' ? 'leaf' : status === 'lost' ? 'rose' : status === 'draw' ? 'gold' : 'sky'} size="sm">
            {status === 'won'  ? `MENANG · +${REWARDS.win} XP` :
             status === 'lost' ? `KALAH · +${REWARDS.lose} XP` :
             status === 'draw' ? `SERI · +${REWARDS.draw} XP` :
             turn === PLAYER ? 'Giliranmu (X)' : 'Komputer (O)...'}
          </PixelBadge>
        </div>
        {(status !== 'playing' || alreadyPlayedToday) && (
          <PixelButton size="sm" variant="ghost" onClick={reset} disabled={alreadyPlayedToday && status === 'playing'}>
            Reset
          </PixelButton>
        )}
      </div>

      <div
        role="grid"
        aria-label="Tic-tac-toe board"
        className="grid grid-cols-3 gap-1 bg-ink-900 border-[3px] border-ink-900 shadow-pixel max-w-xs"
      >
        {board.map((cell, i) => {
          const isWinning = winningLine?.includes(i)
          return (
            <button
              key={i}
              onClick={() => handleClick(i)}
              disabled={!!cell || status !== 'playing' || turn !== PLAYER || alreadyPlayedToday}
              aria-label={`Cell ${i + 1}${cell ? `, ${cell}` : ', empty'}`}
              className={`
                aspect-square flex items-center justify-center
                font-title text-2xl font-bold
                transition-colors duration-100
                ${isWinning
                  ? 'bg-gold text-ink-900'
                  : cell
                  ? 'bg-parchment-100 text-ink-900'
                  : 'bg-parchment-50 text-ink-900 hover:bg-sky-light disabled:hover:bg-parchment-50 disabled:cursor-not-allowed'
                }
              `}
            >
              {cell && (
                <motion.span
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cell === 'X' ? 'text-sky-deep' : 'text-rose-deep'}
                >
                  {cell}
                </motion.span>
              )}
            </button>
          )
        })}
      </div>

      {alreadyPlayedToday && status === 'playing' && (
        <p className="mt-3 font-pixel text-sm text-ink-600">
          Kamu sudah main hari ini. Kembali besok untuk XP harian lagi.
        </p>
      )}

      {status !== 'playing' && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 font-pixel text-base text-ink-800"
        >
          {status === 'won'  && '🏆 Selamat! Kamu mengalahkan komputer.'}
          {status === 'lost' && '💀 Komputer menang. Coba lagi besok.'}
          {status === 'draw' && '🤝 Seri. Tidak ada yang menang.'}
        </motion.p>
      )}
    </div>
  )
}
