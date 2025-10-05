import React ,{useState, useEffect}from 'react'
import {Input, Button, Logo, Container} from '../index'
import { useDispatch } from 'react-redux'
import { Link , useNavigate} from 'react-router'
import {useForm} from 'react-hook-form'
import { login as authLogin } from '../../store/authSlice'
import authService from '../../appwrite/auth'


export default function Login() {
    const [error, setError] = useState("")
    const {register, handleSubmit} = useForm()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleLogin = async (data) => {
        setError("")
        try {
            const session = await authService.login(data)
            if  (session) {
                const userData = await authService.getCurrentUser()
                if (userData) dispatch(authLogin(userData));
                navigate("/allpost")
            }
        } catch (error) {
            console.log(error);
            setError(error.message)
        }
    } 
    useEffect(()=>{
            try {

                authService.getCurrentUser()
                    .then((data) => {
                    if (data) {
                      dispatch(authLogin(data))
                      navigate('/allpost')
                    }
                })
                .catch((error)=>{
                    console.log(error.message);
                })
                
                
            } catch (error) {
                console.log(error.message);
            }
        },[dispatch])


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Welcome Back 👋
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Sign in to continue to your account
        </p>
        {error && <p className='text-red-600 mt-8 text-center'>{error}</p>}


        {/* Form */}

        <form className="space-y-6" onSubmit={handleSubmit(handleLogin)}>
          {/* Email */}
          <div>
            <Input 
              label = "Email"
              placeholder = "you@example.com"
              type ="email"
              {...register("email",{
                required : true,
                validate : {
                        matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                        "Email address must be a valid address",
                    }
              })}
            />
          </div>

          {/* Password */}
          <div>
            <Input 
              label = "Password"
              placeholder = "••••••••"
              type ="password"
              {...register("password",{
                required:true
              })}
            />
          </div>

          {/* Forgot Password */}
        

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-3 cursor-pointer rounded-xl font-semibold hover:bg-white hover:text-black transition shadow-md hover:outline"
          >
            Sign In
          </button>
        </form>

        {/* Sign Up Link */}
        <p className="mt-8 text-center text-gray-600">
          Don’t have an account?{" "}
          <Link to="/signup">
          <span className="text-black font-semibold">
            Sign Up
          </span>
          </Link>
        </p>
      </div>
    </div>
  );
}
