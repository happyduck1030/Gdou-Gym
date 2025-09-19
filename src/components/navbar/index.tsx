import React, {  useState, useEffect, useRef } from "react"
import {Bars3Icon,XMarkIcon} from "@heroicons/react/24/solid"
import Logo from "../../assets/image/Badge_of_Guangdong_Ocean_Univercity.svg.png"
import { SelectedPage } from "../../shared/types"
import useMediaQuery from "../../hooks/useMediaQuery"
import Link from "./Link"
import ActionButton from "../../shared/ActionButtons"
// import { button, div } from "framer-motion/client"
import { gsap } from "gsap"
type Props = {
  selectedPage: SelectedPage,
  setSelectedPage: (value: SelectedPage) => void,
    isTopOfPage:boolean
}

const Navbar = ({ selectedPage, setSelectedPage,isTopOfPage }: Props) => {
  const flexBetween = "flex justify-between items-center"
  const isAboveMediumScreen=useMediaQuery("(min-width:1060px)")
  const [isMenuToggled,setIsMenuToggled]=useState<boolean>(false)
  const navbarBackground=isTopOfPage?"bg-white":"bg-primary-100 drop-shadow"
  const navRef = useRef<HTMLElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (navRef.current) {
      gsap.from(navRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
        onComplete: () => {
          if (navRef.current) {
            gsap.set(navRef.current, { clearProps: "opacity,visibility,transform" })
          }
        },
      })
    }
  }, [])

  useEffect(() => {
    if (!isAboveMediumScreen && menuRef.current) {
      if (isMenuToggled) {
        gsap.fromTo(menuRef.current, { x: 300, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.35, ease: "power2.out" })
      } else {
        gsap.to(menuRef.current, { x: 300, autoAlpha: 0, duration: 0.3, ease: "power2.in" })
      }
    }
  }, [isMenuToggled, isAboveMediumScreen])

 return <nav ref={navRef}>
    <div 
    className={`${navbarBackground} ${flexBetween} fixed top-0 z-30 w-full text-gray-800`}
    >
      <div className={`${flexBetween} w-full px-4`}>
        
        <div className={`${flexBetween} w-full gap-16`}>
          {/* {leftSide} */}
          <img src={Logo} alt="logo" className="h-10 w-auto" />
          {/* {rightSide} */}
          
          {isAboveMediumScreen?(
            <div className={`${flexBetween} w-full`}>
            <div className={`${flexBetween} gap-8 text-xl`}>
              <Link page="首页" selectedPage={selectedPage} setSelectedPage={setSelectedPage}>
              </Link>
              <Link page="器材申请" selectedPage={selectedPage} setSelectedPage={setSelectedPage}></Link>
              <Link page="场地管理" selectedPage={selectedPage} setSelectedPage={setSelectedPage}></Link>
              <Link page="赛事申请" selectedPage={selectedPage} setSelectedPage={setSelectedPage}></Link>
            </div>
            <div className={`${flexBetween} gap-8`}>
            <p>Sign in</p>
            <Bars3Icon className="h-6 w-6" />
            <ActionButton setSelectedPage={setSelectedPage}>Become a Member</ActionButton>
            </div>
           
            <div>

            </div>
          </div>):(
            <button  className="rounded-full bg-secondary-500 p-2"
            onClick={()=>setIsMenuToggled(!isMenuToggled)}
            >
              111<Bars3Icon className="h-6 w-6 text-white" />
            </button>
          )}
        </div>

      </div>
    </div>

    {/* MOBILE MENU MODAL */}
    {!isAboveMediumScreen && isMenuToggled && (
      <div ref={menuRef} className="fixed right-0 bottom-0 z-40 h-full w-[300px] bg-primary-100 drop-shadow-xl">
        <div className="flex justify-end p-12">
            <button onClick={()=>setIsMenuToggled(!isMenuToggled)}>
            <XMarkIcon className="h-6 w-6 text-gray-400"></XMarkIcon>
          </button>
        </div>
         {/* Menu Items */}
         <div className="ml-[33%] flex flex-col gap-10">
              <Link page="Home" selectedPage={selectedPage} setSelectedPage={setSelectedPage}>
              </Link>
              <Link page="Benefits" selectedPage={selectedPage} setSelectedPage={setSelectedPage}></Link>
              <Link page="Ourclasses" selectedPage={selectedPage} setSelectedPage={setSelectedPage}></Link>
              <Link page="ContactUs" selectedPage={selectedPage} setSelectedPage={setSelectedPage}></Link>
            </div>
      </div>
    )}
  </nav>
}

export default Navbar