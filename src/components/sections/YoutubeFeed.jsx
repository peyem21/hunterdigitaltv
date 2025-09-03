import React, { useEffect, useState } from "react";

const YouTubeFeed = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY; // ✅ from .env
        const channelId = "UCX6OQ3DkcsbYNE6H8uQQuVA"; // MrBeast’s channel ID
        const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${channelId}&part=snippet,id&order=date&maxResults=3`;

        const res = await fetch(url);
        const data = await res.json();
        setVideos(data.items);
      } catch (error) {
        console.error("Error fetching videos:", error);
      }
    };

    fetchVideos();
  }, []);

  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-10">Latest Videos</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div
            key={video.id.videoId}
            className="bg-gray-900 p-4 rounded-xl shadow-lg"
          >
            <iframe
              className="w-full h-64 rounded-lg"
              src={`https://www.youtube.com/embed/${video.id.videoId}`}
              title={video.snippet.title}
              allowFullScreen
            ></iframe>
            <h3 className="text-lg font-semibold mt-3">
              {video.snippet.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default YouTubeFeed;
