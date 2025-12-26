import { navLinks } from '@/constant/constant'
import Link from 'next/link'
import { CgClose } from 'react-icons/cg'

// props type

type Props = {
    showNav: boolean;
    closeNav: () => void
}

const MobileNav = ({ showNav, closeNav }: Props) => {

    const handleScroll = (section: any) => {
        if(section) {
            window.scrollTo({
                top: document.getElementById(section)?.offsetTop,
                behavior: 'smooth'
            })
        }
        closeNav()
    }

    const navOpen = showNav ? 'translate-x-0' : 'translate-x-[-100%]'

    return (
        <div>
            {/* overlay */}
            <div className={`fixed ${navOpen} transform transition-all duration-500 inset-0 z-[1000] bg-black opacity-70 w-full h-screen `}>

            </div>
            {/* nav links */}
            <div className={`text-white ${navOpen} transform transition-all duration-500 delay-300 fixed justify-center flex flex-col h-full w-[80%] sm:w-[60%] bg-[#0f0715] space-y-6 z-[10000]`}>
                {navLinks.map((navLink) => (
                    <button key={navLink.id} onClick={()=>handleScroll(navLink.url)}>
                        <p className="nav__link text-[20px] sm:text-[30px] ml-12 border-b-[1.5px] pb-2 border-white after:content-[''] after:block after:absolute after:h-[3px] after:w-full after:bg-yellow-400 after:scale-x-0 after:origin-right after:transition after:duration-300 hover:after:scale-x-100">
                            {navLink.label}
                        </p>
                    </button>
                ))}
                {/* close btn */}
                <CgClose onClick={closeNav} className='absolute top-[0.7rem] right-[1.4rem] sm:w-8 sm:h-8 w-6 h-6 text-white cursor-pointer' />
            </div>
        </div>
    )
}

export default MobileNav