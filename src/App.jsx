import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "123456789"
    if (charAllowed) str += "!@~#$%^&*()_-+{}[]"

    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * str.length)

      pass += str.charAt(char);
    }

    setPassword(pass);

  }, [length, numberAllowed, charAllowed])


  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current.select()

    window.navigator.clipboard.writeText(password);
  }, [password])


  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])


  return (
    <>
      <div className='w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-2 my-8 text-orange-500 bg-gray-700'>
        <h1 className='font-medium text-2xl'>Password Generator</h1>

        <div className='flex rounded-lg shadow overflow-hidden mb-4'>
          <input
            className='bg-white outline-none my-4 ml-2 w-full py-2 px-4 rounded-l-lg text-lg font-medium'
            type="text"
            value={password} 
            readOnly 
            placeholder='Password'
            ref={passwordRef} />

          <button 
          onClick={copyPasswordToClipboard}
          className='my-4 mr-2 px-4 py-1 font-medium text-lg rounded-r-lg bg-blue-500 text-white cursor-pointer active:bg-blue-600'>copy</button>
        </div>

        <div className='flex justify-between p-2'>

          <div className='flex items-center justify-between'>
            <input type="range"
              value={length}
              min={0} max={100}
              className='cursor-pointer mx-2'
              onChange={(e) => setLength(e.target.value)} />
            <label>Length: {length}</label>
          </div>

          <div className='flex items-center justify-between'>
            <input type="checkbox"
              defaultChecked={numberAllowed}
              id='numberInput'
              className='cursor-pointer mx-2'
              onChange={() => setNumberAllowed(prev => !prev)} />
            <label>Numbers</label>
          </div>

          <div className='flex items-center justify-between'>
            <input type="checkbox"
              defaultChecked={charAllowed}
              id='charInput'
              className='cursor-pointer mx-2'
              onChange={() => setCharAllowed(prev => !prev)} />
            <label>Characters</label>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
