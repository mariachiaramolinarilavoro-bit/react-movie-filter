import { useEffect, useState } from 'react'
import { movies } from './assets/movies.js'

function App() {
  const [filteredMovies, setFilteredMovies] = useState(movies)
  const [value, setValue] = useState('')

  useEffect(() => {
    if (value === '') {
      setFilteredMovies(movies)
    } else {
      const movieList = movies.filter(movie => movie.genre === value)
      setFilteredMovies(movieList)
    }
  }, [value])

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
      <select value={value} onChange={(e) => setValue(e.target.value)}>
        <option value=''></option>
        <option value='Fantascienza'>Fantascienza
        </option>
        <option value='Thriller'>Thriller
        </option>
        <option value='Romantico'>Romantico
        </option>
        <option value='Azione'>Azione
        </option>
      </select>
    </>
  )
}

export default App
