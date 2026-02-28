import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <div className="top">
        <p className='english'>English(US)</p>
        <img 
          src="../src/assets/logo.png"
          alt="hello"
          className='img'
           />
      </div>
      <div className='upper'>
        <input 
            className='username'
            type="text" 
            placeholder='Mobile number, username, email'
        />
        
        <input 
            className='password'
            type="password" 
            placeholder='Password'
        />
        
        <button 
            className='submit'
            type='submit'
        >Log in</button>
        <p className='forgot'>Forgot password ?</p>
      </div>
      <div className='middle'>
        {/* <div>Login with facebook</div> */}
        <div className='create_new'>Create new account</div>
        <div className='meta_bar'>
          <img
            className='meta' 
            src="../src/assets/meta.png" alt="hello" />
            <p>Meta</p>
        </div>
      </div>
    </div>
  )
}

export default App
