import react from "react";

const Footer=()=>{
    return(
        <>
         <div className="container-fluid p-5 footer">
            <div className="row ">
                <ul className="col-md-3 col-lg-3">
                    <li>Audio Description</li>
                    <li>Investor Relations</li>
                    <li>Legal Notices</li>
                </ul>
                 <ul className="col-md-3 col-lg-3 ">
                    <li>Help Centre</li>
                    <li>Cookie Preferences</li>
                    <li>Jobs</li>
                </ul>
                 <ul className="col-md-3 col-lg-3">
                    <li>Gift Cards</li>
                    <li>Terms of Use</li>
                    <li>Corporate Information</li>
                </ul>
                 <ul className="col-md-3 col-lg-3">
                    <li>Media Centre</li>
                    <li>Privacy</li>
                    <li>Contact Us</li>
                </ul>
            </div>
         </div>
        </>
    )
}
export default Footer;
