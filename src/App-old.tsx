import { useState } from 'react'
import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
      <div className="mb-8 flex space-x-4">
        <a href="https://vite.dev" target="_blank" className="hover:opacity-80">
          <img src="/vite.svg" className="h-24 w-24" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" className="hover:opacity-80">
          <img src={reactLogo} className="h-24 w-24" alt="React logo" />
        </a>
      </div>
      <h1 className="text-4xl font-bold text-gray-800">Vite + React + Tailwind</h1>
      <div className="mt-8">
        <button onClick={() => setCount((count) => count + 1)} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
          count is {count}
        </button>
        <p className="mt-4">
          Edit <code className="bg-gray-200 px-1 py-0.5 rounded">src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="mt-6 text-gray-600">
        Click on the Vite and React logos to learn more
      </p>
      <div className="mt-8 bg-green-500 text-white p-4 rounded-md">
        Test Tailwind
      </div>
    </div>
  )
}

export default App
