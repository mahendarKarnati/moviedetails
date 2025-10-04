import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Movie from './Movie';
import MovieSearch from './MovieSearch';

function App() {
  return (
    <div>
    <BrowserRouter>
    <Routes>
      <Route path='/view/:imdb' element={<Movie></Movie>}></Route>
      <Route path='/' element={<MovieSearch></MovieSearch>}></Route>

    </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App

