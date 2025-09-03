import React, { useEffect, useState } from "react";
import YouTubeFeed from "../components/sections/YoutubeFeed";
import { motion } from "framer-motion";
import { createClient } from "contentful";

const Blog = () => {
  const [articles, setArticles] = useState([]);

  // Contentful Client
  const client = createClient({
    space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
    accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
  });

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await client.getEntries({ content_type: "article" }); // ✅ "article" is your Content Model ID in Contentful
        setArticles(res.items);
      } catch (error) {
        console.error("Error fetching articles:", error);
      }
    };

    fetchArticles();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* YouTube Section */}
      <YouTubeFeed />

      {/* Articles Section */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">Latest Articles</h2>
        <div className="space-y-8">
          {articles.map((article, index) => (
            <motion.div
              key={article.sys.id}
              className="bg-gray-900 p-6 rounded-xl shadow-lg"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-semibold">{article.fields.title}</h3>
              <p className="text-gray-400 text-sm">{article.fields.date}</p>
              <p className="mt-2 text-gray-300">{article.fields.description}</p>
              <a
                href={article.fields.link}
                className="inline-block mt-3 text-blue-400 hover:underline"
              >
                Read More →
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;
