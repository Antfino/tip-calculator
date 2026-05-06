// ResultDisplay — shows the calculated tip, total, and per-person amount

// Helper: format a number as currency, e.g. 12.5 → "$12.50"
function currency(amount) {
  return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

export default function ResultDisplay({ tipAmount, totalBill, perPerson, people }) {
  // Don't show results until the user has entered a bill
  if (totalBill === 0) {
    return <p className="results-placeholder">Enter a bill amount to see results</p>
  }

  return (
    <div className="results-card">
      <div className="result-row">
        <span className="result-label">Tip Amount</span>
        <span className="result-value">{currency(tipAmount)}</span>
      </div>

      <div className="result-row">
        <span className="result-label">Total Bill</span>
        <span className="result-value">{currency(totalBill)}</span>
      </div>

      {/* Per-person row — only shown when splitting between 2+ people */}
      {people > 1 && (
        <div className="result-row highlight">
          <span className="result-label">Per Person</span>
          <span className="result-value">{currency(perPerson)}</span>
        </div>
      )}
    </div>
  )
}
