import react from "react";
import { useState , useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";


const Moivedetails=()=>{

    const [product , setproduct] =useState([])
    const parms =useParams()
    const productid=parms.moiveid

     useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/${productid}?api_key=559760e174bd3966f6f0d279d3c4cd00`)
      .then((res) => setproduct(res.data))
      .catch((e) => console.log("Error in API:"));
  }, [productid]);
  

    return(
       <>           
    
     <div className="container-fluid h-100 ">
        <div className="row p-5">         
         <div className="card border-0 "  >
                    <div className="row ">
                            
                                    <img
                                       style={{ height: '450px' }}
                                       src={`https://image.tmdb.org/t/p/w500${product.poster_path}`}
                                       alt={product.id}
                                      className="col-md-4 img-fluid rounded-5"
                                      />
                                     
                                   <div className="card-body col-md-8 ">
                                      <h3 className="card-title fw-bold">{product.title}</h3>
                                       <p className="card-text">{product.release_date}</p>
                                       <p> <i className="fa-solid fa-star"></i>
                                       <i className="fa-solid fa-star"> </i>
                                       <i className="fa-solid fa-star"></i>
                                       <i className="fa-solid fa-star"></i>
                                       <i className="fa-regular fa-star"></i>
                                     <span className="ms-3">   {product.vote_count}</span>
                                       </p>
                                         <p className="card-text">{product.overview}</p>

                                         <div className="" >
                                          <button className="btn bg-warning   px-4 rounded-5">action</button>
                                          <button className="btn bg-warning mx-2 px-4 rounded-5">Crime</button>
                                          <button className="btn bg-warning mx-2  px-4 rounded-5">Thriler</button>
                                          </div>
                                          <div className="my-4">
                                            <span className="fs-4" ><span className=" fw-bold">Duration: </span>{product.runtime} min</span>
                                           <span className="ms-5 fs-5"> <span className=" fw-bold">
                                            language</span>: {product?.spoken_languages?.[0]?.english_name}</span>
                                            
                                            </div>

                                            <div className="">
                                                   {product.production_companies?.[0]?.logo_path && (
                                                   <img
                                                   src={`https://image.tmdb.org/t/p/w500${product.production_companies[0].logo_path}`}
                                                   alt={product.production_companies[0].name}
                                                   style={{ height: "50px" }} />
                                                   )}
                                            </div>
                                     
                                    </div>
                               
                      </div>
               </div>
               
         
              

    </div>
   
    </div>
    </>
    )
}
export default Moivedetails;
