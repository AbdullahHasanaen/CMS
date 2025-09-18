import { useState, useEffect } from "react";
import axios from "axios";

export default function Display() {
  interface MediaItem {
    id: number;
    title: string;
    avatar: string; // image or video URL
  }

  const [item, setItem] = useState<MediaItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://68a04cea6e38a02c58184c4b.mockapi.io/users/users"
      );

      // Pick just ONE item instead of all
      const firstItem = res.data[0];
      setItem(firstItem);
      setIsLoading(false);
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (isLoading) {
    return <div className="p-6">Loading...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">Error: {error}</div>;
  }

  if (!item) {
    return <div className="p-6">No data found</div>;
  }

  const isVideo = item.avatar.endsWith(".mp4") || item.avatar.endsWith(".webm");

  return (
    <div className="w-screen h-screen bg-black flex items-center justify-center">
      {isVideo ? (
        <video
          src={item.avatar}
          controls
          autoPlay
          className="w-full h-full object-cover"
        />
      ) : (
        <img
          src={item.avatar}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
}
