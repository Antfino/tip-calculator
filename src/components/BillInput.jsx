// BillInput — lets the user type in the total bill amount

export default function BillInput({ bill, onBillChange }) {
  function handleChange(e) {
    const value = e.target.value
    // Only allow numbers and a single decimal point
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      onBillChange(value)
    }
  }

  return (
    <div className="section">
      <span className="section-label">Bill Amount</span>
      <input
        className="text-input"
        type="text"
        inputMode="decimal"   /* shows numeric keyboard on mobile */
        placeholder="$0.00"
        value={bill}
        onChange={handleChange}
      />
    </div>
  )
}
