import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import("./index.css")

function SongDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [song, setSong] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch('https://robo-music-api.onrender.com/music/my-api')
            .then(res => res.json())
            .then(data => {
                const found = data.find(s => String(s.id) === id);
                setSong(found || null);
                found && setError("Song not found");
            })
            .catch(() => setError("Failed to fetch song"));
    }, [id]);

    return (
        <div className="song-detail-page">
            <button onClick={() => navigate(-1)} className="back-button">← Back to Playlist</button>

            {/* {error && <p className="error">{error}</p>} */}

            {song && (
                <div className="song-detail-card">
                    <img src={song.songImage} alt={song.songTitle} className="song-image-large" />
                    <div className="song-info">
                        <h2>{song.songTitle}</h2>
                        <h4>{song.artistName}</h4>
                        <audio src={song.songUrl} controls />
                        <p><strong>Album:</strong> {song.albumName || "N/A"}</p>
                        <p><strong>Released:</strong> {song.releaseDate}</p>
                        <p><strong>Description:</strong> {song.description || "No description available."}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
export default SongDetail;