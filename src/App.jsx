import { Routes, Route } from 'react-router-dom'

function Home() {
  return <h1>Home</h1>
}

function Search() {
  return <h1>Search</h1>
}

function Details() {
  return <h1>Details</h1>
}

function Collection() {
  return <h1>Collection</h1>
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/item/:id" element={<Details />} />
      <Route path="/collection" element={<Collection />} />
    </Routes>
  )
}

export default App