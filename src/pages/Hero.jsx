import React from "react"
import { useSelector } from "react-redux"
import {Container} from '../components/index'
import { useNavigate } from "react-router"


function Hero() {
    const authStatus = useSelector(state => state.auth.status)
    const navigate = useNavigate()
    return (
        <section className="min-h-screen flex items-center bg-gradient-to-r from-blue-50 via-white to-blue-100">
            <Container>
            <div className="max-w-7xl mx-auto px-6 text-center">
                {/* Heading */}
                <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                    Welcome to <span className="text-blue-600">MyBlog</span>
                </h1>

                {/* Subtitle */}
                <p className="text-lg md:text-2xl text-gray-700 max-w-3xl mx-auto mb-10">
                    Discover insightful articles, tutorials, and stories. Share your knowledge, inspire others, and be part of a thriving community.
                </p>

                {/* Call to Action Buttons */}

                {authStatus
                    ?
                    <div className="flex flex-col sm:flex-row justify-center gap-6 mb-20">
                        <button onClick={() => navigate("/addpost")} className="px-8 py-4 bg-black text-white text-lg rounded-full shadow-lg hover:bg-gray-900 hover:scale-105 transition">
                            Add Post
                        </button>
                        <button onClick={() => navigate("/allpost")} className="px-8 py-4 bg-white text-black text-lg border border-black rounded-full shadow-lg hover:bg-blue-50 hover:scale-105 transition">
                            Explore Posts
                        </button>
                    </div>
                    : 
                    <div className="flex flex-col sm:flex-row justify-center gap-6 mb-20">
                        <button onClick={() => navigate("/login")} className="px-8 py-4 bg-black text-white text-lg rounded-full shadow-lg hover:bg-gray-900 hover:scale-105 transition">
                            Login
                        </button>
                        <button onClick={() => navigate("/signup")} className="px-8 py-4 bg-white text-black text-lg border border-black rounded-full shadow-lg hover:bg-blue-50 hover:scale-105 transition">
                            Signup
                        </button>
                    </div>
            }



                {/* Extra Section: Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2">
                        <h3 className="text-2xl font-semibold text-gray-800 mb-3">Latest Posts</h3>
                        <p className="text-gray-600 text-base">
                            Stay updated with the freshest articles and trending insights from our community.
                        </p>
                    </div>
                    <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2">
                        <h3 className="text-2xl font-semibold text-gray-800 mb-3">Write & Share</h3>
                        <p className="text-gray-600 text-base">
                            Express your ideas and publish your stories to inspire the world.
                        </p>
                    </div>
                    <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2">
                        <h3 className="text-2xl font-semibold text-gray-800 mb-3">Community</h3>
                        <p className="text-gray-600 text-base">
                            Connect with passionate writers and readers, and grow together.
                        </p>
                    </div>
                </div>
            </div>
            </Container>
        </section>
    )
}

export default Hero