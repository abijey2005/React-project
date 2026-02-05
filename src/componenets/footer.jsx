import { FaPhoneAlt, FaTwitter, FaTwitch, FaLinkedin, FaFacebook } from "react-icons/fa"
import { AiFillInstagram } from "react-icons/ai"
import { IoMdMail } from "react-icons/io"

export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-4 md:grid-cols-2 gap-12">


        <div>
          <h1 className="text-3xl font-semibold text-white font-fakhwang">
            GlobeSprint
          </h1>
          <p className="mt-4 text-sm leading-relaxed">
            Explore the world with ease. Premium tours, flights, hotels & visa
            assistance in one place.
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3">
              <IoMdMail className="text-orange-500" />
              <span>hello@globesprint.com</span>
            </div>

            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-orange-500" />
              <span>+91 1234567890</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-white text-xl mb-5 font-fakhwang">Quick Links</h2>
          <ul className="space-y-3">
            {["Home","About","Services","Features","Contact"].map(item => (
              <li key={item} className="hover:text-orange-500 cursor-pointer transition">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-white text-xl mb-5 font-fakhwang">Travel Services</h2>
          <ul className="space-y-3">
            {[
              "Tour Packages",
              "Flight & Hotel Deals",
              "Travel Insurance",
              "Visa Assistance",
              "Online Booking"
            ].map(item => (
              <li key={item} className="hover:text-orange-500 cursor-pointer transition">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg-w-[20%] w-full"> <h1 className="text-xl font-medium font-fakhwang">Follow Us</h1> 
        <ul className="flex flex-col justify-between items-start gap-3 mt-5"> 
        <li className="text-gray-300 hover:text-orange-600 cursor-pointer"><a href="https://www.facebook.com/" target="blank"><FaFacebook className="text-orange-600 text-xl"/>Facebook</a></li>
        <li className="text-gray-300 hover:text-orange-600 cursor-pointer"><a href="https://www.instagram.com/" target="blank"><AiFillInstagram className="text-orange-600 text-xl"/>Instagram</a></li>
        <li className="text-gray-300 hover:text-orange-600 cursor-pointer"><a href="https://www.linkedin.com/in/abijey-p-5b7173355/" target="blank"><FaLinkedin className="text-orange-600 text-xl"/>Linkedin</a></li>
        <li className="text-gray-300 hover:text-orange-600 cursor-pointer"><a href="https://x.com/twitt_login?lang=en" target="blank"><FaTwitter className="text-orange-600 text-xl"/>Twitter</a></li>
        </ul> 
        </div>
      </div>

      <div className="border-t border-gray-800 py-5 text-center text-sm">
        © {new Date().getFullYear()} GlobeSprint. All rights reserved.
      </div>
    </footer>
  )
}
