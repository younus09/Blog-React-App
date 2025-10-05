import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './store/store.js'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Hero from './pages/Hero.jsx'
import Login from './pages/Login.jsx'
import AllPosts from './pages/AllPosts.jsx'
import Signup from './pages/Signup.jsx'
import AddPost from './pages/AddPost.jsx'
import PostView from './pages/PostView.jsx'
import EditPost from './pages/EditPost.jsx'
import { AuthLayout } from './components/index.js'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

<AuthLayout authentication>

</AuthLayout>

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: '/',
        element: (
          <AuthLayout authentication>
        <Hero />
        </AuthLayout>)
      }, {
        path: '/login',
        element: (
          <AuthLayout authentication={false}>
            <Login />
          </AuthLayout>
        )
      }, {
        path: '/allpost',
        element: (
          <AuthLayout authentication>
            <AllPosts />
          </AuthLayout>
        )
      },
      {
        path: '/signup',
        element: (
          <AuthLayout authentication ={false}>
            <Signup />
          </AuthLayout>
        )

      },
      {
        path: '/addpost',
        element: (
         <AuthLayout authentication>
             <AddPost />
          </AuthLayout>
       )
      },
      {
        path: '/post/:slug',
        element: (
         <AuthLayout authentication>
           <PostView />
          </AuthLayout>)
      },
      {
        path: '/editpost/:slug',
        element: (
          <AuthLayout authentication >
            
          <EditPost />

          </AuthLayout>
        )
      },
      {
        path : '/about',
        element : <About/>
      },
      {
        path:'contact',
        element : <Contact/>
      }
    ]
  },
])


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>,
)
