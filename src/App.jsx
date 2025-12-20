
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Register from './Pages/Register';
import AuthLayOut from './LayOuts/AuthLayOut';
import NotFound from './Pages/NotFound';
import MainLayOut from './LayOuts/MainLayOut';
import Feed from './Pages/Feed';
import PostDEtails from './Pages/PostDEtails';
import Profile from './Pages/Profile';
import ProtectedRoute from './ProtectedRoute/ProtectedRoute';
import ProtectedAuthRoute from './ProtectedRoute/ProtectedAuthRoute';
import LogIn from './Pages/LogIn';

function App() {

  const routes = createBrowserRouter([
    {path: "/",element: <AuthLayOut />,
     children: [
        { path: "/register", element: <ProtectedAuthRoute><Register /></ProtectedAuthRoute>  },
        { path: "/login", element: <ProtectedAuthRoute><LogIn /></ProtectedAuthRoute> },
      ],
    },
     {path: "/",element: <MainLayOut />,
     children: [
        { index: true, element: <ProtectedRoute><Feed/></ProtectedRoute> },
        { path: "/post-details/:id", element: <ProtectedRoute><PostDEtails /></ProtectedRoute> },
        { path: "/profile", element: <ProtectedRoute><Profile /></ProtectedRoute> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);

  return (
    <>
  <RouterProvider router={routes} />
    </>
  )
}

export default App
