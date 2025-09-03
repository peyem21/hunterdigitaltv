import React, { useEffect, useState } from "react";
import client from "../api/contentful";

export default function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    client.getEntries({ content_type: "blogPost" })
      .then((res) => setPosts(res.items))
      .catch(console.error);
  }, []);

  return (
    <section className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-6 text-center">Latest News</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div key={post.sys.id} className="bg-gray-900 rounded-xl shadow-lg p-4 hover:scale-105 transition">
            <img 
              src={post.fields.image?.fields?.file?.url} 
              alt={post.fields.title} 
              className="rounded-xl mb-4 w-full h-48 object-cover"
            />
            <h2 className="text-xl font-semibold">{post.fields.title}</h2>
            <p className="text-gray-400">{post.fields.body?.content[0]?.content[0]?.value?.substring(0, 100)}...</p>
          </div>
        ))}
      </div>
    </section>
  );
}
