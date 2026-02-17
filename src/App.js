import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import TeamMatches from './components/TeamMatches'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="ipl/:id" element={<TeamMatches/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
