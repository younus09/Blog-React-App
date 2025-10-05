import React ,{useState}from 'react'
import {Input, Button, Logo, Container} from '../index'
import { useDispatch } from 'react-redux'
import { Link , useNavigate} from 'react-router'
import {useForm} from 'react-hook-form'
import { login as authLogin } from '../../store/authSlice'
import authService from '../../appwrite/auth'



export default function Signup() {
    const [error, setError] = useState("")
    const {register, handleSubmit} = useForm()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleSignup = async (data) => {
        console.log("clicked");
        setError("")
        try {
            const userData = await authService.createAccount(data)
            if (userData) {
                const userData = await authService.getCurrentUser()
                console.log(userData);
                if (userData) dispatch(authLogin(userData))
                navigate("/allpost")
            }
        } catch (error) {
            console.log(error);
            setError(error.message)
        }
    } 


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Sign Up
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Create Account to continue 
        </p>
        {error && <p className='text-red-600 mt-8 text-center'>{error}</p>}


        {/* Form */}

        <form className="space-y-6" onSubmit={handleSubmit(handleSignup)}>

              <div>
            <Input 
              label = "Name"
              placeholder = "Enter your name"
              type ="text"
              {...register("name",{
                required:true
              })}
            />
          </div>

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
          Already have an account?&nbsp;{" "}
          <Link to="/login">
          <span className="text-black font-semibold">
            Login
          </span>
          </Link>
        </p>
      </div>
    </div>
  );
}
