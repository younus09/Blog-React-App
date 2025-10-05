import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import { useSelector } from "react-redux";
import appwriteService from "../../appwrite/config";
import parse from 'html-react-parser'

export default function PostView() {
    const [post, setPost] = useState(null)
    const {slug} = useParams();
    const navigate = useNavigate()
    const userData = useSelector(state => state.auth.userData);
    const isAuthor = post && userData ? (post.userId && userData.$id) : false
    useEffect( ()=>{
        if (slug){
            appwriteService.getPost(slug)
                .then((post) => {
                    if (post){
                        setPost(post)
                        console.log(post);
                    }
                })
        }else{
            navigate("/")
        }
    },[slug, navigate])

    const handleDelete = () => {
      appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage);
                dispatch(deletePost(post.$id))
                navigate("/");
            }
        });
      }

  return post  ? (
    <div className="min-h-screen bg-white text-black flex items-center justify-center px-4">
    
      <div className="max-w-3xl w-full">
        {/* Image */}
        {post && (
          <img
            src={appwriteService.getFilePreview(post.featuredImage)}
            alt={post.title}
            className="w-full h-80 object-cover rounded-2xl mb-6 shadow"
          />
        )}

        {/* Title */}
        <h1 className="text-3xl font-bold mb-4 tracking-tight">
          {post.title}
        </h1>

        {/* Content */}
        <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
          {parse(post.content)}
        </div>

        {isAuthor ?
        <div className="flex gap-4">
            <Link to={`/editpost/${post.$id}`}>
              <button className="px-4 py-2 border border-black rounded-lg hover:bg-black hover:text-white transition">
                Edit
              </button>
            </Link>
            <button
              onClick={handleDelete}
              className="px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition"
            >
              Delete
            </button>
          </div>
        : null}
          
      </div>
    </div>
  ) :
  null
}
