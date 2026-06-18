import React from 'react'
import { Link,Routes,Route } from 'react-router-dom'
import Home from './components/Home.jsx'
import Form from './components/Form.jsx'
import Table from './components/Table.jsx'

function App() {
  return (
    <div>
    
      <header>
        <Link to="/">Home</Link>
        <Link to="/Form">Form</Link>
        <Link to="/Table">Table</Link>
      </header>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Form' element={<Form/>}/>
        <Route path='/Table' element={<Table/>}/>
        
      </Routes>

    </div>
  )
}

export default App
