
import { NavLink } from "react-router-dom";

const Navbar = () => {
    return(
        <>
            <div className="flex flex-row items-center justify-center md:justify-start h-20 bg-white border-b-2 fixed w-full z-50">
                <a href="/" >
                    <h2 className="text-xl md:text-2xl md:pl-8 font-medium">Chibuike Anyiam</h2>
                </a>


                {/*<div>*/}
                {/*    <ul className="flex flex-row gap-6 text-xl">*/}
                {/*        <NavLink*/}
                {/*            to="/"*/}
                {/*            className={({ isActive }) =>*/}
                {/*                `px-4 py-2 rounded-md hover:bg-[#DCEAFE] hover:text-[#2463EB] ${*/}
                {/*                    isActive ? "bg-[#DCEAFE] text-[#2463EB]" : ""*/}
                {/*                }`*/}
                {/*            }*/}
                {/*        > Home </NavLink>*/}
                {/*        <NavLink*/}
                {/*            to="/about"*/}
                {/*            className={({ isActive }) =>*/}
                {/*                `px-4 py-2 rounded-md hover:bg-[#DCEAFE] hover:text-[#2463EB] ${*/}
                {/*                    isActive ? "bg-[#DCEAFE] text-[#2463EB]" : ""*/}
                {/*                }`*/}
                {/*            }*/}
                {/*        > Skills </NavLink>*/}
                {/*        <NavLink*/}
                {/*            to="/f"*/}
                {/*            className={({ isActive }) =>*/}
                {/*                `px-4 py-2 rounded-md hover:bg-[#DCEAFE] hover:text-[#2463EB] ${*/}
                {/*                    isActive ? "bg-[#DCEAFE] text-[#2463EB]" : ""*/}
                {/*                }`*/}
                {/*            }*/}
                {/*        > Projects </NavLink>*/}
                {/*        <NavLink*/}
                {/*            to="/f"*/}
                {/*            className={({ isActive }) =>*/}
                {/*                `px-4 py-2 rounded-md hover:bg-[#DCEAFE] hover:text-[#2463EB] ${*/}
                {/*                    isActive ? "bg-[#DCEAFE] text-[#2463EB]" : ""*/}
                {/*                }`*/}
                {/*            }*/}
                {/*        > Certificate </NavLink>*/}
                {/*        <NavLink*/}
                {/*            to="/f"*/}
                {/*            className={({ isActive }) =>*/}
                {/*                `px-4 py-2 rounded-md hover:bg-[#DCEAFE] hover:text-[#2463EB] ${*/}
                {/*                    isActive ? "bg-[#DCEAFE] text-[#2463EB]" : ""*/}
                {/*                }`*/}
                {/*            }*/}
                {/*        > Resume </NavLink>*/}
                {/*    </ul>*/}
                {/*</div>*/}
            </div>
        </>
    );
}

export default Navbar;