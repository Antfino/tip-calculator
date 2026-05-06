import { useState } from 'react'
import BillInput from './components/BillInput'
import TipSelector from './components/TipSelector'
import SplitInput from './components/SplitInput'
import ResultDisplay from './components/ResultDisplay'
import './App.css'

export default function App() {
  // --- State: the three inputs the user controls ---
  const [bill, setBill] = useState('')          // bill amount as a string (empty = blank input)
  const [tipPercent, setTipPercent] = useState(15) // selected tip %, defaults to 15
  const [people, setPeople] = useState(1)       // number of people splitting the bill

  // --- Derived values: calculated from the inputs above ---
  const billNum = parseFloat(bill) || 0         // convert string → number, fall back to 0
  const tipAmount = billNum * (tipPercent / 100)
  const totalBill = billNum + tipAmount
  const perPerson = people > 0 ? totalBill / people : 0

  return (
    <div className="app-container">
      <h1 className="app-title">The Gratuity</h1>
      <div className="title-divider" />
      <p className="app-subtitle">Bill &amp; Tip Calculator</p>

      {/* Each section is its own component — easier to read and modify later */}
      <BillInput bill={bill} onBillChange={setBill} />
      <TipSelector tipPercent={tipPercent} onTipChange={setTipPercent} />
      <SplitInput people={people} onPeopleChange={setPeople} />

      {/* Show the results — only meaningful when a bill has been entered */}
      <ResultDisplay
        tipAmount={tipAmount}
        totalBill={totalBill}
        perPerson={perPerson}
        people={people}
      />
    </div>
  )
}
