import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    alert(`Your value is ${value}`)
  }

  return (
    <form className="formSection" onSubmit={handleSubmit}>
      <div>
        <p>Test Value: {value}</p>
        <div className="formField">
          <input
            className="formInput"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button className="btn" type="submit">
            Click Me
          </button>
        </div>
      </div>
    </form>
  )
}

export default App
