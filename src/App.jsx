import { useState } from 'react'
import './App.css'
const initialMovies =[
  { Id:1, title: `Interstellar`,year: 2014, genre: `Sci-Fi`, rating: 8.6,  },
  { Id:2, title: `Inception`, year: 2010, genre: `Sci-Fi`, rating: 8.8, },
  { Id:3, title: `The Dark Knight`, year: 2008, genre: `Action`, rating: 9.0, },
  { Id:4, title: `The Matrix`, year: 1999, genre: `Sci-Fi`, rating: 8.7, },

];
function MovieCard({movie, onDelete}) {
  return(
    <div className="Card">
      <h3>{movie.title}</h3>
      <p>Year: {movie.year}</p>
      <p>Genre: {movie.genre}</p>
      <p>Rating: {movie.rating}</p>
      <button onClick={() => onDelete(movie.Id)}>Delete</button>
    </div>
  );
}
function App(){
  const [movies, setMovies] = useState(initialMovies);
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [genre, setGenre] = useState('');
  const [rating, setRating] = useState('');

  function addMovie(){
    if(!title || !year || !genre || !rating)
      return;
    setMovies([...movies,{Id: Date.now(), title, year, genre, rating}]);
    setTitle('');
    setYear('');
    setGenre('');
    setRating('');
  }
  function deleteMovie(id){
    setMovies(movies.filter(movie => movie.Id !== id));
  }
  return(
    <div className="App">
      <h1>Movie List</h1>
      <div className="Form">
        <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <input type="number" placeholder="Year" value={year} onChange={e => setYear(e.target.value)} />
        <input type="text" placeholder="Genre" value={genre} onChange={e => setGenre(e.target.value)} />
        <input type="number" placeholder="Rating" value={rating} onChange={e => setRating(e.target.value)} />
        <button onClick={addMovie}>Add Movie</button>
      </div>
      <button onClick={addMovie}>Add Movie</button>
      <div className="MovieList">
        {movies.map((movie) => (<MovieCard key={movie.Id} movie={movie} onDelete={deleteMovie} />))}
      </div>
    </div>
  )
}
export default App