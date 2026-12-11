import { useEffect, useState } from 'react'
import './App.css'
import Button from './components/general/Button'
import Input from './components/general/INput'
import SearchBar from './components/general/SearchBar'
import SelectInput from './components/general/SelectInput'
import axios from 'axios'
import Authentication from './routes/auth/Authentication'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userUsername, setUserUsername] = useState('')
  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (!token) return

    axios
      .post('/api/auth/', null, {
        headers: { authorization: `Bearer ${token}` },
      })
      .then(({ data }) => {
        setIsLoggedIn(true)
        setUserUsername(data.username)
      })
      .catch((error) => {
        console.error('Authentication failed:', error)
      })
  }, [])
  return( 
    //TODO, Dashboard, Login (conditionnal) after
  <div className="App">
    <Authentication setIsLoggedIn={setIsLoggedIn} setUserUsername={setUserUsername}/>
    <Button></Button>
    <SelectInput></SelectInput>
    <SearchBar></SearchBar>
    <Input></Input>
  </div>)
}

export default App
