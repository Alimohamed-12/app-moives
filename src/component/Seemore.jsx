import react, { useState ,useEffect} from "react";
import axios from "axios";
import Movie from "./moive";



const Seemore=()=>{

const [seemore ,setseemore]=useState([])
        useEffect(()=>{
        axios.get('https://api.themoviedb.org/3/movie/popular?api_key=559760e174bd3966f6f0d279d3c4cd00&language=en&page=6')
        .then((res)=> setseemore(res.data.results))
        .catch((e)=> console.log('in error in api movies'))
    },)

    return(
        <>
              <div className="container  mt-5 mb-2">

                       <div className="row row-cols-sm-2 row-cols-md-5 g-3">
       
                          
                           
                             {seemore.map((product)=> <Movie key={product.id} data={product} />)}
                          
                               
                              
      
                        </div>
             </div>
              
        </>
    )
}
export default Seemore;