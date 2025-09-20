import { useEffect, useRef, useState } from 'react'
import './App.css'

import Toast from './Toast'

function App() {

  const [password, setPassword] = useState("");
  const [length, setLength] = useState(6)
  const [charAlllowed, setCharAllowed] = useState(true)
  const [numAllowed, setNumAllowed] = useState(true)
  const [showtoast, setShowToast] = useState(false)

  let passwordRef = useRef()

  // To check if Chracter Stet is updated or not
  // useEffect(()=> {
  //   console.log("New Character State: ", charAlllowed)
  // }, [charAlllowed])


  // To check if Number state is updated or not
  // useEffect(()=>{
  //   console.log("New Number State: ", numAllowed)
  // }, [numAllowed])


  const passwordGenerator = () => {
    let pass = "";
    let string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numAllowed) string += "0123456789"
    if(charAlllowed) string += "~!@#$%^&*()_"

    for( let i=0; i<length; i++) {
      pass = pass + string[Math.floor(Math.random()*string.length)];
    }

    setPassword(pass)
  }

  useEffect(() => {
    passwordGenerator();
  }, [setPassword, length, numAllowed, charAlllowed])

  const copyPass = () => {
    // passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
    setShowToast(true)
    setTimeout(()=>{
      setShowToast(false)
    }, 2000)
  }

  return (
    <>
      <h1 className='text-4xl text-white text-center py-8'>Password Generator</h1>
      <Toast showToast={showtoast} password={password}/>
      <div className='w-full flex flex-col py-8 px-16'>
        <div className='w-2/3 m-auto flex'>
          <input type="text" readOnly value={password} className='w-9/12 px-8 py-4 text-2xl bg-gray-200' ref={passwordRef}/>
          <button className='w-3/12 text-white text-2xl py-4 bg-red-400 cursor-pointer' onClick={copyPass}>Copy</button>
        </div>
        <div className='w-2/3 m-auto flex justify-evenly my-12 align-middle'>
          <div className='flex'>
            <input className='cursor-pointer' type="range" min={4} max={20} checked={length} onChange={(e)=> setLength(e.target.value)}/>
            <label className='px-4 text-white text-xl'>Length: {length}</label>
          </div>
          <div>
            <label htmlFor='charAllow' className='px-4 text-white text-xl cursor-pointer'>Allow Special Characters</label>
            <input className='cursor-pointer' type="checkbox" id="charAllow" checked={charAlllowed} onChange={() => {
              console.log("Previous Character State:", charAlllowed);
              setCharAllowed((prev) => !prev)
            }} />
          </div>
          <div>
            <label htmlFor='numAllow' className='px-4 text-white text-xl cursor-pointer'>Allow Numbers</label>
            <input className='cursor-pointer' type="checkbox" id="numAllow" checked={numAllowed} onChange={
              () => {
                console.log("Previous Number State: ", numAllowed);
                setNumAllowed((prev) => !prev)
              }
            }/>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
