import react from "react";
import axios from "axios";
import { useState, useEffect } from "react";



const Products=()=>{

const [products, setproducts] = useState([]);

  useEffect(() => {
      axios.get('https://api.themoviedb.org/3/movie/popular?api_key=559760e174bd3966f6f0d279d3c4cd00&language=en&page=1')
      .then((res) => setproducts(res.data.results))
      .catch((error) => console.log("Error in API", error));
  }, []);


    return(
       <>

          <div className="container h-100 mt-5 mb-2">
                   <h3 className="text-warning my-3">Popular Movies</h3>
             <div className="row row-cols-sm-2 row-cols-md-5 g-3">
                      {products.map((product)=> 
                 
                           <div className="card h-100 border-0 movies">
                                <div className="image-wrapper">
                                     <img 
                                     src={`https://image.tmdb.org/t/p/w500${product.poster_path}`}
                                     alt={product.id} 
                                      className="img-fluid rounded"       />
                                     <div className="card-body-overlay">
                                      <p className="icons"><i class="fa-brands fa-youtube"></i><i class="fa-solid fa-heart ms-2 "></i> <i class="fa-regular fa-thumbs-up mx-2"></i><i class="fa-solid fa-thumbs-down"></i></p>
                                        <h3 className="card-title my-0" style={{ cursor: 'pointer' }}  >
                                                {product.title}
                                         </h3>

                                         <p className="my-0"><span>{product.release_date}</span> <span className="ms-3">{product.vote_count}<i class="fa-regular fa-star ms-1"></i></span></p>
                                         <p className=" over">{product.overview}</p>
                                      
                                      </div>
                                  </div>
                             </div>
               

                      )}

                </div>
           </div>
        </>
    )
}
export default Products;

      