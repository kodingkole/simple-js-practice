"use client";
import {useState,useEffect} from "react";
import PostCard from "../components/PostCard";
export default function Home(){
  const[posts,setPosts]=useState([]);
  useEffect(()=>{
     fetch("http://jsonplaceholder.typicode.com/posts")
    .then((res)=>res.json())
    .then((data)=>setPosts(data));
  },[]);
  return(
    <main className="p-10 bg-gray-50 min-h-screen">
       <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Simple Post Explorer
      </h1>
      <div className="grid md:grid-cols-3 gap-4">
        {posts.slice(0, 9).map((post) => (
  <PostCard key={post.id} title={post.title} body={post.body} />
))}
</div>
</main>
  );
}