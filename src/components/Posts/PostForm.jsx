import React, { useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import RTE from '../RTE/RTE';
import {Button , Input , Select} from '../index'
import appwriteService from '../../appwrite/config';
import { useSelector, useDispatch } from 'react-redux';
import { addNewPost, updatePost} from '../../store/postSlice'
import { useNavigate } from 'react-router';

export default function PostForm({ post }) {
    const userData = useSelector(state => state.auth.userData)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    // Initialize react-hook-form
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || '',
            slug: post?.slug || '',
            content: post?.content || '',
            status: post?.status || 'active',
        },
    });

    // Handle form submission
    const submit =async (data) => {
        try {
            if (post){
                const file = await appwriteService.uploadFile(data.image[0])

                if (file) {
                    console.log("fileuplode done");
                    appwriteService.deleteFile(post.featuredImage)
                }

                const dbpost = await appwriteService.updatePost(post.$id,{...data, 
                    featuredImage : file ? file.$id : undefined
                })
                if (dbpost){
                     dispatch(updatePost(dbpost))    

                    navigate(`/post/${dbpost.$id}`)
                }
            }
            else{
                const file = await appwriteService.uploadFile(data.image[0])
                if (file){
                    data.featuredImage = file.$id
                    const dbPost = await appwriteService.addPost({...data,
                        userId : userData.$id
                    })
                    if (dbPost){
                        dispatch(addNewPost(dbPost))    
                        navigate(`/post/${dbPost.$id}`)
                    }
                }

            }
        } catch (error) {
            console.log(error.message)
        }
    };

    // Function to generate a slug from the title
    const slugTransform = useCallback((value) => {
        if (value && typeof value === 'string') {
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-") // remove special characters
                .replace(/\s/g, "-"); // replace spaces with hyphens
        }
        return '';
    }, []);

    // Subscribe to title changes to auto-update the slug
    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === 'title') {
                setValue('slug', slugTransform(value.title), { shouldValidate: true });
            }
        });
        // Unsubscribe on component unmount
        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        // Use react-hook-form's handleSubmit to wrap your submit function
        <div className='h-screen bg-gray-200'>
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap m-12">
            {/* Left Column */}
            <div className="w-full md:w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4 outline"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4 outline"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        // Allow manual changes to the slug if needed
                        setValue("slug", slugTransform(e.currentTarget.value));
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>

            {/* Right Column */}
            <div className="w-full md:w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    {...register("image", { required: true })} // Image is required only for new posts
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={post.featuredImage} // Assuming you have a URL for the image
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button onClick={()=>{}} type="submit" className="w-full bg-black text-white py-2 cursor-pointer rounded-xl font-semibold hover:bg-white hover:text-black transition shadow-md hover:outline">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
        </div>
    );
}
