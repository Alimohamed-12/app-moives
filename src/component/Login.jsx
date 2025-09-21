import react from "react";
import Footer from "./footer";
const Login = () => {
    return (
        <>
            <div className="container-fluid contact  pt-5">
                <h1 className="text-center">Sign Up</h1>
                <div className="row ">

                    <form className="mt-5  w-25 mx-auto ">
                     <div>
                        <label className="w-100  " htmlFor="yourname">Your Name</label>
                        <input className="w-100 mt-2 border border-4 form-control rounded-4  py-1 " type="text" />
                     </div>

                      <div className="my-2">
                           <label className="w-100 " htmlFor="yourname">Email</label>
                        <input className="w-100 mt-1 border border-4 form-control rounded-4  py-1  " type="email" />
                     </div>
                      <div>
                           <label className="w-75 " htmlFor="yourname">password</label>
                           <input className="w-100 border border-4 form-control rounded-4  py-1 " type="password" />
                     </div>
                       
                       <div className="my-5 text-center">
                        <button className="btn btn-outline-warning">sign up</button>
                       </div>
                        
                    </form>


                </div>
            </div>
          <Footer/>

        </>
    )
}
export default Login;

