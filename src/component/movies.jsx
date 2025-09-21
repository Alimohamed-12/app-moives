
import React, { useState, useEffect } from "react";
import axios from "axios";
import Movie from "./moive";
import Seemore from "./Seemore"; 
import Footer from "./footer";
const Movies = () => {
    const [movies, setMovies] = useState([]);
    const [showMore, setShowMore] = useState(false); 


    useEffect(() => {
        axios
            .get("https://api.themoviedb.org/3/movie/popular?api_key=559760e174bd3966f6f0d279d3c4cd00&language=en&page=5")
            .then((res) => setMovies(res.data.results))
            .catch((e) => console.error("in error API:", e));
    }, []);


    const handleClick = () => {
        setShowMore(true);
    };



    return (
       <>
          <div className="container mt-5 mb-2">

            
           <div className="mb-4 text-start ">
                  <span className="fs-2 text-warning ps-0">Recommendations</span>
            
           </div>

            {<div className="row row-cols-sm-2 row-cols-md-5 g-3">
                {movies.map((movie) => (
                    <Movie key={movie.id} data={movie} />
                ))}
            </div> }
      
            <div className="mt-4 text-center">
                <button onClick={handleClick} className="btn  bg-warning">
                Load More
                </button>
                 <button  className="btn py-2 mx-3 px-4 bg-warning">
              Reset
                </button>
            </div>


         
                { showMore ? 
                        <div className="mt-4">
                                 <Seemore />
                        </div>
                        : <p></p>
                
                }

        </div>
        <Footer/>
       </>
    );
};

export default Movies;
