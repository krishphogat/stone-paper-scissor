import { useState } from 'react'

const CHOICES = [
  { id: 'stone', label: 'Stone', symbol: '✊' },
  { id: 'paper', label: 'Paper', symbol: '✋' },
  { id: 'scissor', label: 'Scissor', symbol: '✌️' },
]

function getComputerChoice() {
  return CHOICES[Math.floor(Math.random() * 3)]
}

function getResult(player, computer) {
  if (player.id === computer.id) return 'draw'
  if (
    (player.id === 'stone' && computer.id === 'scissor') ||
    (player.id === 'paper' && computer.id === 'stone') ||
    (player.id === 'scissor' && computer.id === 'paper')
  ) return 'player'
  return 'computer'
}

export default function App() {
  const [rounds, setRounds] = useState(0)
  const [playerScore, setPlayerScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)
  const [playerStreak, setPlayerStreak] = useState(0)
  const [computerStreak, setComputerStreak] = useState(0)
  const [last, setLast] = useState(null)
  const [history, setHistory] = useState([])

  function handleChoice(playerChoice) {
    const computerChoice = getComputerChoice()
    const result = getResult(playerChoice, computerChoice)

    let ps = playerStreak
    let cs = computerStreak

    if (result === 'player') {
      setPlayerScore(s => s + 1)
      ps = playerStreak + 1
      cs = 0
    } else if (result === 'computer') {
      setComputerScore(s => s + 1)
      cs = computerStreak + 1
      ps = 0
    } else {
      ps = 0
      cs = 0
    }

    setPlayerStreak(ps)
    setComputerStreak(cs)
    setRounds(r => r + 1)
    setLast({ playerChoice, computerChoice, result })
    setHistory(prev => [...prev, { round: rounds + 1, playerChoice, computerChoice, result }])
  }

  function handleReset() {
    setRounds(0)
    setPlayerScore(0)
    setComputerScore(0)
    setPlayerStreak(0)
    setComputerStreak(0)
    setLast(null)
    setHistory([])
  }

  return (
    <div>

      <h1>Computer vs You</h1>
      

      {/* Buttons */}
      <p>Just Pick It Man/Woman (I hope you loose)</p>
      <div>
        {CHOICES.map(c => (
          <button key={c.id} onClick={() => handleChoice(c)} >
            {c.symbol} {c.label}
          </button>
        ))}
      </div>

      

      {/* What each side chose + result */}
      {last ? (
        <div>
          <p><strong>You chose:</strong> {last.playerChoice.symbol} {last.playerChoice.label}</p>
          <p><strong>Computer chose:</strong> {last.computerChoice.symbol} {last.computerChoice.label}</p>
          <p><strong>Result:</strong>{' '}
            {last.result === 'player' && 'You Win! 🎉'}
            {last.result === 'computer' && 'Computer Wins!'}
            {last.result === 'draw' && 'Draw!'}
          </p>
        </div>
      ) : (
        <p>No round played yet.</p>
      )}



      {/* Total Score */}
      <p><strong>Total Rounds:</strong> {rounds}</p>
      <p><strong>You:</strong> {playerScore} wins &nbsp;|&nbsp; <strong>Computer:</strong> {computerScore} wins</p>



      {/* Streaks */}
      <p><strong>Your Streak:</strong> {playerStreak}</p>
      <p><strong>Computer Streak:</strong> {computerStreak}</p>

      

      {/* History */}
      {history.length > 0 && (
        <div>
          <p><strong>History:</strong></p>
          <table border="1" cellPadding="6" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Round</th>
                <th>You</th>
                <th>Computer</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {history.map(h => (
                <tr key={h.round}>
                  <td>#{h.round}</td>
                  <td>{h.playerChoice.symbol} {h.playerChoice.label}</td>
                  <td>{h.computerChoice.symbol} {h.computerChoice.label}</td>
                  <td>
                    {h.result === 'player' ? 'You Won' : h.result === 'computer' ? 'Computer Won' : 'Draw'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    

      {/* Reset */}
      <button onClick={handleReset} style={{ fontSize: '14px', padding: '6px 14px' }}>
        Reset Game
      </button>

    </div>
  )
}
