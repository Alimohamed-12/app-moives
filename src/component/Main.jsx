import React from "react";
import { useState } from "react";


const Main=()=>{

    let [input ,setinput]=useState('')


    let products=['Demon Slayer','War of the Worlds', 'Weapons','Conjuring','Nobody 2',
        'Detective Dee','Superman','Get Fast','The Naked Gun','F1','As Good as Dead',
        'The Thing Behind The Door','Jurassic World Rebirth','Stockholm Bloodbath','Mission',
        'KPop Demon Hunters','Humane','How to Train Your Dragon','Together','Ice Road'

    ]
    

   let filteredProducts = products.filter((product) =>
  product.toLowerCase().includes(input.toLowerCase().trim()))


    return(
        <>

        <div className="container  home mt-5 p-5">
            <div className="row">
                <h1>Welcome to our movie app</h1>
                <p className="my-3 text-secondary">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, perspiciatis.</p>
                <div>
                    <input type="text" onChange={(e)=> setinput(e.target.value)} className="w-75 me-4 border border-0 rounded ps-4 py-2 fs-6 "  placeholder="enter the film" />
                    <button className="btn border-0 px-4 py-1 bg-warning" >Search</button>
                </div>
            </div>
        </div>
       
        </>
    )
}
export default Main;
