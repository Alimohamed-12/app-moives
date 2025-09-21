import React from "react";
import { useNavigate } from "react-router-dom";

const Movie =({data })=>{
 

    const navigate =useNavigate()

     const handleClick = () => {
    navigate(`/moivedetails/${data.id}`); 
   
  };


    return(
         <>
            { <div className="card h-100 border-0 movies">
                 <img 
              src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
                  alt={data.id} className=" img-fluid rounded " />
                 <div className="card-body">
                    <h3 className="card-title fs-6" style={{cursor:'pointer'}} onClick={handleClick}>{data.title} </h3>
                    <p>{data.release_date}</p>
                
                 </div>
            </div> }
            
        </>
    )
}
export default Movie;