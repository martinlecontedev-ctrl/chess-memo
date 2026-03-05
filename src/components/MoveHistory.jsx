export default function MoveHistory({ history }) {
  const pairs = []
  for (let i = 0; i < history.length; i += 2) {
    pairs.push({
      number: Math.floor(i / 2) + 1,
      white: history[i],
      black: history[i + 1] || '',
    })
  }

  return (
    <div className="w-52 self-stretch overflow-y-auto rounded-lg bg-gray-800 p-3">
      <h3 className="mb-2 text-sm font-semibold text-gray-400">Moves</h3>
      {pairs.length > 0 && (
        <div className="grid grid-cols-[2rem_1fr_1fr] gap-x-2 gap-y-0.5 text-sm font-mono">
          {pairs.map(({ number, white, black }) => (
            <div key={number} className="contents">
              <span className="text-gray-500">{number}.</span>
              <span className="text-white">{white}</span>
              <span className="text-gray-300">{black}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
