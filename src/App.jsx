import { Routes, Route } from 'react-router-dom'
import Landing from './Components/Landing'
import Sign from './SignIn/Sign'


const App = () => {
  return (
    <div className='min-h-screen'> 
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/signin' element={<Sign/>}/>   
      </Routes> 
    </div>
  )
}

export default App 
