import { useRef, useEffect } from 'react'
import { Chessground } from '@lichess-org/chessground'

export default function ChessboardWrapper({
  fen,
  turnColor,
  dests,
  lastMove,
  isCheck,
  onMove,
}) {
  const boardRef = useRef(null)
  const cgRef = useRef(null)

  // Initialize chessground once
  useEffect(() => {
    if (!boardRef.current) return

    cgRef.current = Chessground(boardRef.current, {
      fen,
      turnColor,
      lastMove,
      check: isCheck ? turnColor : false,
      movable: {
        free: false,
        color: 'both',
        dests,
        showDests: true,
        events: {
          after: (orig, dest) => onMove(orig, dest),
        },
      },
      premovable: { enabled: false },
      animation: { enabled: true, duration: 200 },
      draggable: { enabled: true, showGhost: true },
      highlight: { lastMove: true, check: true },
    })

    return () => cgRef.current?.destroy()
    // Only run on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Sync state changes to chessground
  useEffect(() => {
    if (!cgRef.current) return
    cgRef.current.set({
      fen,
      turnColor,
      lastMove,
      check: isCheck ? turnColor : false,
      movable: {
        color: 'both',
        dests,
      },
    })
  }, [fen, turnColor, dests, lastMove, isCheck])

  return (
    <div
      ref={boardRef}
      className="w-[560px] shrink-0"
      style={{ aspectRatio: '1 / 1' }}
    />
  )
}
