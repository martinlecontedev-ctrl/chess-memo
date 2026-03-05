export default function GameInfo({ turnColor, isGameOver, gameResult, onReset }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-gray-800 px-4 py-3">
      <div className="text-sm">
        {isGameOver ? (
          <span className="font-semibold text-amber-400">{gameResult}</span>
        ) : (
          <span className="text-gray-300">
            <span
              className={`mr-2 inline-block h-3 w-3 rounded-full ${
                turnColor === 'white' ? 'bg-white' : 'bg-gray-900 ring-1 ring-gray-500'
              }`}
            />
            {turnColor === 'white' ? 'White' : 'Black'} to move
          </span>
        )}
      </div>
      <button
        onClick={onReset}
        className="rounded bg-gray-700 px-3 py-1 text-sm text-gray-300 hover:bg-gray-600 transition-colors cursor-pointer"
      >
        New Game
      </button>
    </div>
  )
}
