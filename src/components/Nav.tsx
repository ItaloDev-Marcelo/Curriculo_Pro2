import { FaFileAlt } from "react-icons/fa";
import { PiFiles } from "react-icons/pi";
import { RiFileEditFill } from "react-icons/ri";
import { IoMdHelpCircleOutline } from "react-icons/io";
import { LuRocket } from "react-icons/lu";
import { FaMoon } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";

type NavType = {
   dark: boolean,
   hundleDark: () => void 
}
const Nav = ({dark,hundleDark}:NavType) => {

   const [menu, setMenu] = useState(true)
   const handleMenu = () => setMenu(!menu)

   const changeBg = dark ? '[#0a1625]' : '[#f3f5fd]'
   const changeText = dark ? 'text-white' : 'text-black'
   const btnBG= !dark ? '[#f7f7fd]' : '[#04193f]'
  return (
      <header className={`w-full h-25 flex flex-row xl:w-[20%]  xl:h-screen xl:flex-col  bg-${changeBg} text-[#7ea5c0] px-2 xl:px-5  xl:py-10`}>
         <div className='flex flex-row items-center justify-between w-full'>
         <a href='#' className='flex flex-row items-center text-[1.3em] font-bold xl:tracking-[2px]'>
          <FaFileAlt size={30} className="mr-3 text-blue-500"/> <span className={changeText}>Currículo</span><span className='text-[#3077f7]'>Pro</span></a>
          <div className={`flex flex-row justify-between w-23 xl:hidden ${changeText}`}>
             <button className={`w-10 h-10 place-items-center  bg-${btnBG}  rounded-lg border-1 border-gray-400`} onClick={hundleDark}>< FaMoon size={20} /></button>
             <button className={`w-10 h-10 place-items-center  bg-${btnBG}  rounded-lg border-1 border-gray-400`} onClick={handleMenu}><GiHamburgerMenu size={20} /></button>
          </div>
        </div>
      
       {
         menu && <nav className={`absolute xl:relative xl:top-0 bg-${changeBg} ${changeText} xl:my-12 top-25 left-0 bg-[#0a1625] w-full h-[220px] border-t xl:border-hidden border-t-1 transition-all transition-discrete`}>
          <ul className='font-semibold p-2 xl:p-0'>
             <li className="flex flex-row items-center my-5 w-[150px] xl:w-auto cursor-pointer hover:opacity-70 active:opacity-70 hover:bg-[#0e6cfa] xl:p-2"><PiFiles size={25} /><span className='ml-2.5'>Criar Currículo</span></li>
             <li className="flex flex-row items-center my-5 w-[150px] xl:w-auto cursor-pointer hover:opacity-70 active:opacity-70 hover:bg-[#0e6cfa] xl:p-2"><FaFileAlt size={25} /><span className='ml-2.5'>Meus Currículo</span></li>
             <li className="flex flex-row items-center my-5 w-[110px] xl:w-auto cursor-pointer hover:opacity-70 active:opacity-70 hover:bg-[#0e6cfa] xl:p-2"><RiFileEditFill size={25} /><span className='ml-2.5'>Modelos</span></li>
             <li className="flex flex-row items-center my-5 w-[110px] xl:w-auto cursor-pointer hover:opacity-70 active:opacity-70 hover:bg-[#0e6cfa] xl:p-2"><IoMdHelpCircleOutline size={25} /><span className='ml-2.5'>Ajudar</span></li>
          </ul>
       </nav>
       }


       <div className="border hidden xl:block rounded-md border-gray-400 relative top-[15%]  w-full p-3.5">
           <LuRocket size={20} className='my-2.5' />
           <p>Destaque o que te torna <br/>
           único. Um bom Currículo <br />
           abre portas!
           </p>
       </div>
    </header>
  )
}

export default Nav