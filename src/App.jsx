import { useChess } from './hooks/useChess'
import ChessboardWrapper from './components/ChessboardWrapper'
import GameInfo from './components/GameInfo'
import MoveHistory from './components/MoveHistory'

export default function App() {
  const {
    fen,
    turnColor,
    dests,
    lastMove,
    history,
    isGameOver,
    gameResult,
    isCheck,
    makeMove,
    reset,
  } = useChess()

  return (
    <div className="flex min-h-screen flex-col items-center bg-gray-900 p-4">
      <div className="flex flex-col gap-3">
        <h1 className="text-xl font-bold text-white">Chess</h1>
        <GameInfo
          turnColor={turnColor}
          isGameOver={isGameOver}
          gameResult={gameResult}
          onReset={reset}
        />
        <div className="flex gap-4">
          <ChessboardWrapper
            fen={fen}
            turnColor={turnColor}
            dests={dests}
            lastMove={lastMove}
            isCheck={isCheck}
            onMove={makeMove}
          />
          <MoveHistory history={history} />
        </div>
      </div>
    </div>
  )
}
