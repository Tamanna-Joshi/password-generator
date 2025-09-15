import { useState,useCallback,useEffect,useRef} from 'react'

import './App.css'
import { Copy, RefreshCw, Shield, Hash, Type } from "lucide-react";

function App() {
  const [length,setlength]=useState(4)
  const [uppercase,setuppercase]=useState(false)
  const [numbers,setnumbers]=useState(false)
  const [symbols,setsymbols]=useState(false)
  const [password,setpassword]=useState('')

  const generatepassword=useCallback(()=>{
    let password=''
    let charlist='abcdefghijklmnopqrstuvwxyz'
    if(uppercase){
      charlist+='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    }
    if(numbers){
      charlist+='0123456789'
    }
    if(symbols){
      charlist+='!@#$%^&*()_+~`|}{[]:;?><,./-='
    }
    for(let i=0;i<length;i++){
      const charindex=Math.floor(Math.random()*charlist.length + 1)
      password+=charlist.charAt(charindex)
    }
    setpassword(password)
  },[length,uppercase,numbers,symbols])

  useEffect(()=>{
    generatepassword()
  },[length,uppercase,numbers,symbols,])

  const copypassword=()=>{
    window.navigator.clipboard.writeText(password)
    passwordref.current.select()
   
  } 

  const refresh=()=>{
    generatepassword()
  }

  const passwordref=useRef(null)


  return (
    <>
     <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-96 bg-white shadow-lg rounded-2xl p-6">
        <div className='flex justify-center'> <Shield className="text-blue-600 w-6 h-6 justify-center" />
        <h2 className="text-xl font-bold text-gray-800 mb-4">
           Password Generator</h2></div>


        <div className=" m-0 p-0 flex items-center justify-between bg-gray-100 rounded-lg px-3 py-2 mb-4">
          <input 
          type='text'
          readOnly
          value={password}
          placeholder='Your Secure Password'
          
          ref={passwordref}
          className="font-mono text-gray-700 truncate"password/>
          <div className=' w-16 justify-between'> <button

            onClick={copypassword}
            className="text-blue-500 hover:text-blue-700 text-sm"

          > 
           <Copy className="w-5 h-6 mr-2 inline-block ml-1" />
          </button>
          <button
            onClick={refresh}
            className="text-blue-500 hover:text-blue-700 text-sm"

          >
           <RefreshCw className="w-5 h-6 inline-block ml-1" />
          </button>
          </div>
        </div>

        <h2 className='italic opacity-50 text-blue-950 '>For more secure password try these !</h2>

        <div className="space-y-2 mb-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              defaultChecked={uppercase}
              onChange={()=>{setuppercase((prev)=>!prev)}}
             
          
              className="rounded text-blue-600"
            />
            <span className="text-gray-700 text-sm">Include Uppercase</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
             type='checkbox'
             defaultChecked={numbers}
              onChange={()=>{setnumbers((prev)=>!prev)}}            
              className="rounded text-blue-600"
            />
            <span className="text-gray-700 text-sm">Include Numbers</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
            type='checkbox'
            defaultChecked={symbols}
            onChange={()=>{setsymbols((prev)=>!prev)}}
              className="rounded text-blue-600"
            />
            <span className="text-gray-700 text-sm">Include Symbols</span>
          </label>
        </div>

        
        <div className="mb-4">
          <label className="text-gray-700 text-sm">Password Length</label>
          <input
            type="range"
            min="4"
            max="20"
            value={length}
            onChange={(e)=>setlength(e.target.value)}
            
            
            className="w-full accent-blue-600"
          />
          <p className="text-gray-600 text-xs">Length :{length}</p>
        </div>

       
      
      </div>
    </div>
    </>
  )
}

export default App
