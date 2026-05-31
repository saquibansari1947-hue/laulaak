import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Headphones, Download } from 'lucide-react';
import { API_URL } from '../config/api';
import './AudioBayanaat.css';

const AudioBayanaat = () => {
  const [audios, setAudios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    const fetchAudios = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/audio`);
        setAudios(res.data);
      } catch (error) {
        console.error('Error fetching audios:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAudios();
  }, []);

  // Modify Cloudinary URL to force download
  const getDownloadUrl = (url) => {
    if (url.includes('upload/')) {
      return url.replace('upload/', 'upload/fl_attachment/');
    }
    return url;
  };

  const filteredAudios = audios.filter(audio => {
    let matchesSearch = true;
    let matchesDate = true;
    
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      matchesSearch = (audio.title?.toLowerCase().includes(searchLower) || audio.speaker?.toLowerCase().includes(searchLower));
    }

    if (filterDate) {
      if (audio.uploaded_date) {
        const itemDate = new Date(audio.uploaded_date).toISOString().substring(0, 10);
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
      <h2 className="section-title">Audio Bayanaat</h2>
      
      {!loading && audios.length > 0 && (
        <div className="public-filter-container">
          <input type="text" placeholder="Search by title or speaker..." className="filter-input" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <input type="date" className="filter-input" value={filterDate} onChange={e => setFilterDate(e.target.value)} />
          {(searchTerm || filterDate) && <button className="btn btn-outline clear-btn" onClick={() => {setSearchTerm(''); setFilterDate('');}}>Clear</button>}
        </div>
      )}

      {loading ? (
        <p className="text-center">Loading audio bayanaat...</p>
      ) : audios.length === 0 ? (
        <p className="text-center">No audio bayanaat available yet.</p>
      ) : filteredAudios.length === 0 ? (
        <p className="text-center">No matching audio found.</p>
      ) : (
        <div className="audio-list">
          {filteredAudios.map((audio, index) => (
            <motion.div 
              key={audio._id} 
              className="card audio-card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="audio-info">
                <div className="audio-icon">
                  <Headphones size={24} />
                </div>
                <div>
                  <h3>{audio.title}</h3>
                  <p className="audio-speaker">{audio.speaker}</p>
                  <p className="audio-date">Uploaded: {new Date(audio.uploaded_date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="audio-player-container">
                <audio controls className="custom-audio-player">
                  <source src={audio.audio_url} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
                <a href={getDownloadUrl(audio.audio_url)} target="_blank" rel="noopener noreferrer" className="btn btn-outline download-btn">
                  <Download size={18} /> Download
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default AudioBayanaat;
