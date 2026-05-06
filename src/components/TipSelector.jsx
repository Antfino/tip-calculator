import { useState } from 'react'

// The preset percentages shown as quick-select buttons
const PRESET_TIPS = [10, 15, 20]

// TipSelector — buttons for common tip % plus a custom input
export default function TipSelector({ tipPercent, onTipChange }) {
  // Track whether the user is using the custom input field
  const [isCustom, setIsCustom] = useState(false)
  const [customValue, setCustomValue] = useState('')

  function handlePreset(percent) {
    setIsCustom(false)
    setCustomValue('')
    onTipChange(percent)
  }

  function handleCustomChange(e) {
    const value = e.target.value
    // Allow only numbers (no decimal — tip % is typically whole numbers)
    if (value === '' || /^\d*$/.test(value)) {
      setCustomValue(value)
      setIsCustom(true)
      // Only update the parent when there's an actual number
      const parsed = parseInt(value, 10)
      if (!isNaN(parsed)) {
        onTipChange(parsed)
      }
    }
  }

  return (
    <div className="section">
      <span className="section-label">Tip %</span>
      <div className="tip-grid">
        {/* Render one button per preset */}
        {PRESET_TIPS.map((p) => (
          <button
            key={p}
            className={`tip-btn ${!isCustom && tipPercent === p ? 'active' : ''}`}
            onClick={() => handlePreset(p)}
          >
            {p}%
          </button>
        ))}

        {/* Custom input lives in the same grid row as the buttons */}
        <input
          className={`custom-tip-input ${isCustom ? 'active' : ''}`}
          style={isCustom ? { borderColor: '#667eea', background: '#ebf4ff' } : {}}
          type="text"
          inputMode="numeric"
          placeholder="Custom %"
          value={customValue}
          onChange={handleCustomChange}
          onFocus={() => setIsCustom(true)}
        />
      </div>
    </div>
  )
}
