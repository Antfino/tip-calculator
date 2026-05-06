// SplitInput — +/- stepper to set how many people are splitting the bill

export default function SplitInput({ people, onPeopleChange }) {
  function decrement() {
    if (people > 1) onPeopleChange(people - 1)
  }

  function increment() {
    onPeopleChange(people + 1)
  }

  return (
    <div className="section">
      <span className="section-label">Split Between</span>
      <div className="stepper">
        {/* Disable the minus button when already at 1 person */}
        <button className="stepper-btn" onClick={decrement} disabled={people <= 1}>
          −
        </button>
        <span className="stepper-value">
          {people} {people === 1 ? 'person' : 'people'}
        </span>
        <button className="stepper-btn" onClick={increment}>
          +
        </button>
      </div>
    </div>
  )
}
