import React from "react";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router";
export default function PostCard({ post , onClick}) {
  let imageUrl = null;

  if (post.featuredImage) {
    imageUrl = appwriteService.getFilePreview(post.featuredImage);
  }
  return (
    <div onClick={onClick}  className="bg-white rounded-xl  shadow-lg hover:shadow-2xl transition cursor-pointer overflow-hidden">
      {/* Image */}
      {post && (
        <img
          src={imageUrl}
          alt={post.title}
          className="w-full h-48 object-cover"
        />
      )}

      {/* Title */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 truncate">
          {post?.title || "Untitled"}
        </h2>
      </div>
    </div>
  );
}
