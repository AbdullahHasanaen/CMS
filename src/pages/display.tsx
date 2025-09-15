import React, { useEffect, useState } from "react";

type MediaItem = {
    id: string;
    type: "image" | "video";
    url: string;
};

const fetchMedia = async (): Promise<MediaItem[]> => {
    // Replace with your backend API endpoint
    const response = await fetch("/api/media");
    return response.json();
};

const DisplayPage: React.FC = () => {
    const [media, setMedia] = useState<MediaItem[]>([]);
    const [newMediaUrl, setNewMediaUrl] = useState("");
    const [newMediaType, setNewMediaType] = useState<"image" | "video">("image");

    useEffect(() => {
        fetchMedia().then(setMedia);
    }, []);

    const handleAddMedia = async () => {
        // Replace with your backend POST logic
        await fetch("/api/media", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: newMediaUrl, type: newMediaType }),
        });
        setNewMediaUrl("");
        fetchMedia().then(setMedia);
    };

    return (
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            <main style={{ flex: 1, padding: "2rem" }}>
                <h2>Media Display</h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                    {media.map((item) =>
                        item.type === "image" ? (
                            <img key={item.id} src={item.url} alt="" style={{ maxWidth: 300, maxHeight: 200 }} />
                        ) : (
                            <video key={item.id} src={item.url} controls style={{ maxWidth: 300, maxHeight: 200 }} />
                        )
                    )}
                </div>
            </main>
            <footer style={{ borderTop: "1px solid #ccc", padding: "1rem", background: "#f9f9f9" }}>
                <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <select value={newMediaType} onChange={e => setNewMediaType(e.target.value as "image" | "video")}>
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                    </select>
                    <input
                        type="text"
                        placeholder="Media URL"
                        value={newMediaUrl}
                        onChange={e => setNewMediaUrl(e.target.value)}
                        style={{ flex: 1 }}
                    />
                    <button onClick={handleAddMedia}>Add</button>
                </div>
            </footer>
        </div>
    );
};

export default DisplayPage;