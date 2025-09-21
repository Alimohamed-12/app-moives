import react from "react";
import Footer from "./footer";
const Concat = () => {

    return (
        <>
            <div className="container-fluid contact pt-5">
                <div className="row ">
                    <h1 className="text-center">CONTACT US</h1>
                    <p className="my-5 text-dark text-center">Do you have any questions? Please do not hesitate to contact us directly. Our team will come back to you within a matter of hours to help you.</p>
                    <div className="row ">
                        <div className="col-sm-12 col-md-5 col-lg-5 my-2  w-50">
                            <label className="col-sm-12 col-md-5 col-lg-5 text-warning" htmlFor="yourname">Your Name</label><br />
                            <input className="col-sm-12 col-md-5 col-lg-5 w-100 border border-4 form-control rounded-4 ps-4 py-2" id="yourname" type="text" />
                        </div>
                        <div className="col-sm-12 col-md-5 col-lg-5 my-2  w-50">
                            <label className="col-sm-12 col-md-5 col-lg-5  text-warning" htmlFor="email">email</label><br />
                            <input className="col-sm-12 col-md-5 col-lg-5 w-100 rounded-3 border border-4 form-control rounded-4 ps-4 py-2 " id="email" type="text" />
                        </div>
                        <div className="my-3">
                            <label className="col-sm-12 col-md-12 col-lg-12 text-warning" htmlFor="subject">Subject</label>
                            <input type="text" className="col-sm-12 col-md-12 w-100 me-4 border border-4 form-control rounded-4 ps-4 py-2 " />


                        </div>
                        <div>
                            <label htmlFor="message " className="text-warning">Your Message</label>
                            <input type="text" className="col-sm-12 col-md-12 border border-4 form-control rounded-4 ps-4 py-2" />
                        </div>

                        <div>

                        </div>
                        <div className="my-3 text-center">
                              
                          <button className="btn btn-outline-warning px-4">send</button>
                        </div>

                    </div>
                </div>
            </div>

            <Footer/>
        </>
    )
}
export default Concat;
