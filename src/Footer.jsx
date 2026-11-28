import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import './Footer.css'




function Footer (){

    return(
        <>
        <footer className="bg-secondory text-light py-15">
            <div className="container">
             <div className="grid grid-cols-3 px-60 gap-10">
                <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">Location</h3>
                <p>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
                </div>
                <div className="text-center">
                    <h3 className="text-2xl font-bold mb-4">Around the Web</h3>
                  <ul className="flex gap-4 justify-center">
                    <li className="icon"><FaFacebookF /></li>
                    <li className="icon"><FaTwitter /></li>
                    <li className="icon"><FaLinkedinIn /></li>
                    <li className="icon"><FaInstagram /></li>
                  </ul>
                </div>
                <div className="text-center">
                    <h3 className="text-2xl font-bold mb-4">About Freelancer</h3>
                    <p>Freelance is a free to use, MIT licensed Bootstrap theme created by <a href="">Start Bootstrap .</a> </p>
                </div>
             </div>
            </div>
        </footer>
        <div className="copyRight text-center bg-[#1a252f] text-light py-4">
          <p >Copyright © Your Website 2023</p>
        </div>
        </>
    )
}

export default Footer