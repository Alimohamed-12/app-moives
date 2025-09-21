import React from "react";
import { Link } from "react-router-dom";

const Header=()=>{

    return(
        <>
            <nav className="container-fluid bg-warning px-5 ">
               <div className=" d-flex justify-content-between align-items-center">
               <div>
                        <Link className="text-black text-decoration-none fs-3 me-5" to='/'>Movie App</Link>
                        <Link className="text-black text-decoration-none fs-3 me-5" to='/movies'>Movies</Link>
                        <Link className="text-black text-decoration-none fs-3 me-5" to='/contact'>Contact</Link>

               </div>
                <ul className="lis d-flex mt-3 ">
                    {/* <li>Eng <i className="fa-solid fa-angle-down "></i></li> */}
                    <li className=" "> <Link className="text-black  text-decoration-none fs-4" to='/login'> Login</Link> </li>
                </ul>
               </div>
            </nav>
        
        </>
    )
}

export default Header;