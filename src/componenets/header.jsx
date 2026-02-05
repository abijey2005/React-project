import { Button, Link } from "react-scroll";
import { IoCloseSharp } from "react-icons/io5";
import { FaBars } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookies"

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [scroll, setScroll] = useState(false);
  const [login, setLogin] = useState(true)
  let [hidden, setHidden] = useState(false)
  let user = Cookies.getItem("user")
  // console.log(user)

  useEffect(() => {
    // window.location.reload()
    if (user ?? false) {
      console.log("i will have user")
      setHidden(true)
    }
  }, [user])

  const menulink = [
    { Name: "Home", to: "hero" },
    { Name: "About", to: "about" },
    { Name: "Services", to: "services" },
    { Name: "Packages", to: "Packages" },
    { Name: "Contact", to: "contact" },
  ];
  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "auto";
  }, [menu]);
  const navigate = useNavigate()
  return (
    <>

      <header
        className={`fixed top-0 left-0 w-full z-[999] transition-all duration-300 ${scroll ? "bg-black/80 backdrop-blur shadow-lg" : "bg-transparent"
          }`}
      >
        <div className="flex justify-between items-center px-6 lg:px-24 py-4">

          <Link to="home" smooth duration={500}>
            <h1 className="text-orange-500 font-bold text-3xl cursor-pointer">
              GLOBESPRINT
            </h1>
          </Link>
          <nav className="hidden md:block">
            <ul className="flex gap-10 text-white text-lg">
              {menulink.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    smooth
                    offset={-80}
                    duration={500}
                    className="cursor-pointer hover:text-orange-500 transition"
                  >
                    {item.Name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {menu ? (
            <IoCloseSharp
              onClick={() => setMenu(false)}
              className="md:hidden text-white text-3xl cursor-pointer"
            />
          ) : (
            <FaBars
              onClick={() => setMenu(true)}
              className="md:hidden text-white text-2xl cursor-pointer"
            />
          )}
          <div className="flex items-center gap-3 text-white md:static absolute left-16 md:left-auto top-full md:top-auto  md:flex-row  md:mt-0">



            {
              hidden ? <>
                <button onClick={() => {
                  Cookies.removeItem("user")
                  window.location.reload()
                }} className='bg-orange-600 hover:bg-black  hover:text-white px-7 py-1 font-semibold capitalize rounded-md  cursor-grab transition-all duration-300 ease-out hover:scale-110 hover:shadow-xl active:scale-95'>Logout</button>

              </> : <>
                <button onClick={() => navigate("/login")} className='bg-orange-600 hover:bg-black  hover:text-white px-7 py-1 font-semibold capitalize rounded-md  cursor-grab transition-all duration-300 ease-out hover:scale-110 hover:shadow-xl active:scale-95'>Login</button>
              </>
            }
            <button onClick={() => navigate("/signup")} className='bg-orange-600 hover:bg-black  hover:text-white px-5 py-1 font-semibold capitalize rounded-md  cursor-grab transition-all duration-300 ease-out hover:scale-110 hover:shadow-xl active:scale-95'>Sign Up</button>
          </div>
        </div>
      </header>
      <div
        className={`fixed inset-0 bg-black z-[998] transition-transform duration-300 ${menu ? "translate-y-0" : "-translate-y-full"
          }`}
      >
        <ul className="h-full flex flex-col justify-center items-center gap-10 text-white text-2xl">
          {menulink.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                smooth
                offset={-80}
                duration={500}
                onClick={() => setMenu(false)}
                className="cursor-pointer hover:text-orange-500 transition"
              >
                {item.Name}
              </Link>

            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
