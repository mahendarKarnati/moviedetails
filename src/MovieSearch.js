import React, { useState } from 'react'
import axios from 'axios';
const BASE_URL = process.env.REACT_APP_API_BASE_URL;
const API_KEY = process.env.REACT_APP_API_KEY;

function MovieSearch() {
    const[searchValue, setSearchValue]=useState();
  const[movielist, setMovieList]=useState([]);
  const[loader, setLoader]=useState(false)
  
 const movies=async (e)=>{
  e.preventDefault();
    try{
        setLoader(true)
    const data=await axios.get(`${BASE_URL}/?apikey=${API_KEY}&s=${searchValue}`)
    setMovieList(data.data.Search)
    setLoader(false)
    console.log("data",data.data.Search)
    }
    catch(e){
        setLoader(false)
        console.log("error :",e)
    }
    
  }

  return (
    <div className='movieSearch text-center d-flex flex-column align-items-center'>
  
      <form onSubmit={movies} className='w-75 d-flex flex-column  rounded mt-4 gap-3 p-4' style={{backgroundColor:'rgba(207, 249, 203, 0)',color:'rgba(23, 255, 35, 1)',backdropFilter:'blur(3px)',border:'1px solid green'}}>
        <h3 >Search Movie</h3> 
      <input type='search' placeholder='enter movie name' onChange={e=>setSearchValue(e.target.value)} style={{height:'50px',width:'100%'}}></input>
      <div className='text-end'>
        <button type='submit' style={{height:'45px'}} className='btn btn-primary btn-lg ' >Search <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search" viewBox="0 0 16 16">
  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
</svg></button>
      </div>
    </form>
    <div className='row w-100 d-flex align-items-center mt-5 gap-4 movies p-5'>
        {
            loader && ( 
              <div className="d-flex justify-content-center">
                <div className="spinner-border text-warning" role="status">
    <span className="visually-hidden">Loading...</span>
  </div>
</div>
            )
        }       
    {
      movielist.map((i,index)=>(
        <div className='d-flex border rounded align-items-center shadow flex-wrap  gap-3' key={index} style={{backdropFilter:'blur(3px)'}}>
          <div className=' md  ' ><img src={i.Poster} alt={i.name} width={'120'} ></img></div>
          <div className='md  text-start'>
            <a href={`/view/${i.imdbID}`}><h4>{i.Title}</h4></a>
            <p><strong>Genres </strong>{i.Type}</p>
            <p><strong>Year </strong>{i.Year}</p>
          </div>
        </div>
      ))
    }
    </div>
    </div>
  )
}

export default MovieSearch
