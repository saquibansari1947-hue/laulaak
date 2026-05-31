import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { API_URL } from '../config/api';
import './VideoBayanaat.css';

const VideoBayanaat = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/video`);
        setVideos(res.data);
      } catch (error) {
        console.error('Error fetching videos:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  const getEmbedUrl = (url) => {
    // Basic conversion from regular youtube url to embed url
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}`;
    }
    return url;
  };

  const filteredVideos = videos.filter(video => {
    let matchesSearch = true;
    let matchesDate = true;
    
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      matchesSearch = (video.title?.toLowerCase().includes(searchLower));
    }

    if (filterDate) {
      if (video.uploaded_date) {
        const itemDate = new Date(video.uploaded_date).toISOString().substring(0, 10);
        matchesDate = (itemDate === filterDate);
      } else {
        matchesDate = false;
      }
    }

    return matchesSearch && matchesDate;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="container"
    >
      <h2 className="section-title">Video Bayanaat</h2>
      
      {!loading && videos.length > 0 && (
        <div className="public-filter-container">
          <input type="text" placeholder="Search by title..." className="filter-input" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <input type="date" className="filter-input" value={filterDate} onChange={e => setFilterDate(e.target.value)} />
          {(searchTerm || filterDate) && <button className="btn btn-outline clear-btn" onClick={() => {setSearchTerm(''); setFilterDate('');}}>Clear</button>}
        </div>
      )}

      {loading ? (
        <p className="text-center">Loading video bayanaat...</p>
      ) : videos.length === 0 ? (
        <p className="text-center">No video bayanaat available yet.</p>
      ) : filteredVideos.length === 0 ? (
        <p className="text-center">No matching video found.</p>
      ) : (
        <div className="video-grid">
          {filteredVideos.map((video, index) => (
            <motion.div 
              key={video._id} 
              className="card video-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="video-wrapper">
                <iframe 
                  src={getEmbedUrl(video.youtube_url)} 
                  title={video.title}
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <div className="video-info">
                <h3>{video.title}</h3>
                <p className="video-date">Uploaded: {new Date(video.uploaded_date).toLocaleDateString()}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default VideoBayanaat;
