import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import HomePage from '../pages/homePage'
import AboutUsPage from '../pages/aboutUsPage'
import DashboardIndex from '../pages/dashboard/dashboardIndexPage'
import UserList from '../pages/dashboard/userListPage'
import TypesUtilsContextsDemo from '../components/demo/TypesUtilsContextsDemo'
import Header from '../components/layouts/header'
import NotificationToast from '../components/general/NotificationToast'
import PATH from './paths'

// Layout component that includes Header and Notifications
const Layout = () => {
    return (
        <div className='bg-gray-100 min-h-screen'>
            <Header />
            <main className="container mx-auto px-4 py-8">
                <Outlet />
            </main>
            <NotificationToast />
        </div>
    )
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: PATH.HOME,
                element: <HomePage />,
            },
            {
                path: PATH.ABOUT_US,
                element: <AboutUsPage />,
            },
            {
                path: PATH.DASHBOARD.INDEX,
                element: <DashboardIndex />,
            },
                {
                    path: PATH.DASHBOARD.USER_LIST,
                    element: <UserList />,
                },
                {
                    path: PATH.DEMO,
                    element: <TypesUtilsContextsDemo />,
                },
        ]
    },
])

const Router = () => {
    return <RouterProvider router={router} />
}

export default Router