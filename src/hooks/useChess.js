import { useState, useCallback, useRef } from 'react'
import { Chess } from 'chess.js'

/**
 * Computes chessground-compatible dests map from a chess.js instance.
 * Returns a Map<square, square[]> of legal moves.
 */
function toDests(game) {
  const dests = new Map()
  for (const move of game.moves({ verbose: true })) {
    if (!dests.has(move.from)) dests.set(move.from, [])
    dests.get(move.from).push(move.to)
  }
  return dests
}

function toColor(game) {
  return game.turn() === 'w' ? 'white' : 'black'
}

export function useChess() {
  const gameRef = useRef(new Chess())
  const [history, setHistory] = useState([])
  const [fen, setFen] = useState(gameRef.current.fen())
  const [turnColor, setTurnColor] = useState('white')
  const [dests, setDests] = useState(() => toDests(gameRef.current))
  const [lastMove, setLastMove] = useState(undefined)
  const [isGameOver, setIsGameOver] = useState(false)
  const [gameResult, setGameResult] = useState(null)

  const syncState = useCallback(() => {
    const game = gameRef.current
    setFen(game.fen())
    setTurnColor(toColor(game))
    setDests(toDests(game))
    setHistory(game.history())

    if (game.isGameOver()) {
      setIsGameOver(true)
      if (game.isCheckmate()) {
        setGameResult(game.turn() === 'w' ? 'Black wins by checkmate' : 'White wins by checkmate')
      } else if (game.isDraw()) {
        if (game.isStalemate()) setGameResult('Draw by stalemate')
        else if (game.isThreefoldRepetition()) setGameResult('Draw by repetition')
        else if (game.isInsufficientMaterial()) setGameResult('Draw by insufficient material')
        else setGameResult('Draw by 50-move rule')
      }
    }
  }, [])

  const makeMove = useCallback((from, to) => {
    const game = gameRef.current
    try {
      const move = game.move({ from, to, promotion: 'q' })
      setLastMove([move.from, move.to])
      syncState()
      return true
    } catch {
      return false
    }
  }, [syncState])

  const reset = useCallback(() => {
    gameRef.current = new Chess()
    setLastMove(undefined)
    setIsGameOver(false)
    setGameResult(null)
    syncState()
  }, [syncState])

  return {
    fen,
    turnColor,
    dests,
    lastMove,
    history,
    isGameOver,
    gameResult,
    isCheck: gameRef.current.isCheck(),
    makeMove,
    reset,
  }
}
