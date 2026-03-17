import { useState } from 'react'
import { movies } from './assets/movies.js'

function App() {
  const [filteredMovies, setFilteredMovies] = useState(movies)

  return (
    <>
      <div className="container">
        <ul>
          {filteredMovies.map((item, index) => (
            <li key={index}>{item.title} — {item.genre}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
