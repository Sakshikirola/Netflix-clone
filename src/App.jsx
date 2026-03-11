import { Routes, Route } from 'react-router-dom'
import Landing from './Components/Landing'
import Sign from './SignIn/Sign'
import Home from './Home/Home'


const App = () => {
  return (
    <div className='min-h-screen'> 
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/signin' element={<Sign/>}/>   
        <Route path='/home' element={<Home/>}/> 
      </Routes> 
    </div>
  )
}

export default App 
