import { Routes, Route } from 'react-router-dom'
import Home from './views/Home.jsx'
import Library from './views/Library.jsx'
import Keywords from './views/Keywords.jsx'
import Analysis from './views/Analysis.jsx'
import About from './views/About.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/library" element={<Library />} />
      <Route path="/keywords" element={<Keywords />} />
      <Route path="/analysis" element={<Analysis />} />
      <Route path="/about" element={<About />} />
    </Routes>
  )
}
