import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from '../pages/homePage'
import AboutUsPage from '../pages/aboutUsPage'
import DashboardIndex from '../pages/dashboard/dashboardIndexPage'
import UserList from '../pages/dashboard/userListPage'
import PATH from './paths'


const router = createBrowserRouter([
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
])

const Router = () => {
    return <RouterProvider router={router} />
}

export default Router