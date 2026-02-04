
import { createBrowserRouter, RouterProvider } from "react-router"
import { Bounce, ToastContainer } from "react-toastify"
import Home from "./pages/Home/Home"
import Login from "./pages/Login/Login"
import Signup from "./pages/Signup/Signup"
import Profile from "./pages/Profile/Profile"
import PostDetails from "./pages/PostDetails/PostDetails"
import NotFound from "./pages/NotFound/NotFound"
import AuthProvider from "./context/Auth.context"
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute"
import AuthGuard from "./components/AuthGuard/AuthGuard"

function App() {
  //  ==>Data Mode
  const router =createBrowserRouter([
    {path:"/" ,
    element:<ProtectedRoute>
      <Home/>
      </ProtectedRoute>},
    {path:"/login" ,
    element:<AuthGuard><Login/></AuthGuard>},
    {path:"/signup" ,
    element:<AuthGuard><Signup/></AuthGuard>},
    {path:"/profile" ,
    element:<ProtectedRoute><Profile/></ProtectedRoute>},
    {path:"/post/:id" ,
    element:<ProtectedRoute>
      <PostDetails/>
      </ProtectedRoute>},
    {path:"*" ,element:<NotFound/>},
  ])
  return (
    <>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
    </AuthProvider>
    </>
  )
}

export default App
