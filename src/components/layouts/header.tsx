import { Link } from "react-router-dom"
import PATH from "../../router/paths"
import UserProfile from "../general/UserProfile"
import ThemeToggle from "../general/ThemeToggle"

const headerMenu = [
    {id: 1, name: 'Home', href: PATH.HOME},
    {id: 2, name: 'About Us', href: PATH.ABOUT_US},
    {id: 3, name: 'Demo', href: PATH.DEMO}, // Types, Utils & Contexts demo
    {id: 4, name: 'Dashboard', href: PATH.DASHBOARD.INDEX},
    {id: 5, name: 'User List', href: PATH.DASHBOARD.USER_LIST},
]

const Header = () => {
  return (
    <div className='py-4 px-8 bg-sky-500 text-white flex justify-between items-center shadow-lg'>
        {/* Navigation Menu */}
        <nav className="flex space-x-6">
            {headerMenu.map((item) => (
                <Link 
                    key={item.id} 
                    to={item.href} 
                    className='text-white hover:text-blue-200 transition-colors duration-200 font-medium'
                >
                    {item.name}
                </Link>
            ))}
        </nav>

        {/* Right side controls */}
        <div className="flex items-center space-x-4">
            <ThemeToggle />
            <UserProfile />
        </div>
    </div>
  )
}

export default Header