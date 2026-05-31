import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import hazratImg from '../assets/hazrat.png';
import { API_URL } from '../config/api';
import './Home.css';

const Home = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/programs`);
        setPrograms(res.data);
      } catch (error) {
        console.error('Error fetching programs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPrograms();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="home-page container"
    >
      <header className="hero-section text-center">
        <motion.h1 
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8 }}
          className="glow-text title-large"
        >
          Welcome to Khanqah-E-Laulaak
        </motion.h1>
        <p className="hero-subtitle">Embrace the divine journey of love, peace, and spiritual awakening.</p>
      </header>

      <section className="about-section">
        <div className="about-top">
          <motion.div 
            className="about-image"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img src={hazratImg} alt="Hazrat Alhaj Maulana Mufti Khalil-Ur-Rahman Qasmi Sahab" />
          </motion.div>
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="greeting">Assalamu Alaikum wa Rahmatullahi wa Barakatuh</h3>
            <p>Welcome to the official website of Khanqah-e-Laulaak, under the guidance of Khateeb-e-Shariat, Aarif-e-Tareeqat, Mufti-e-Awwal Maharashtra wa Ilaqa-e-Deccan, <strong>Hazrat Alhaj Maulana Mufti Khalil-Ur-Rahman Qasmi Sahab (Db.)</strong>.</p>
            <p>Hazrat is a distinguished Shaikh of the Silsila-e-Chishtiya and the founder of Khanqah-e-Laulaak, located in Nanded, Maharashtra, India. The Khanqah is dedicated to the spiritual reformation, purification of the heart, and guidance of seekers on the path of Tasawwuf, Zikr, and Sulook.</p>
          </motion.div>
        </div>

        <motion.div 
          className="about-bottom text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h4>Through this platform, In Sha Allah, you will have access to:</h4>
          <ul className="offerings-list">
            <li>Weekly Khanqah Bayanaat on Tasawwuf, Zikr, and Sulook</li>
            <li>Jumu'ah (Friday) Bayanaat</li>
            <li>Islaah-e-Muaasharah (Social Reformation) Lectures</li>
            <li>Spiritual Guidance and Educational Content</li>
            <li>Audio and Video Bayanaat Archives</li>
            <li>Updates on Upcoming Programs and Events</li>
          </ul>
          <p className="mission-text">Our mission is to spread authentic Islamic teachings, spiritual development, and the message of love, sincerity, and remembrance of Allah through the blessed teachings of the Ahlus Sunnah wal Jama'ah.</p>
          <p className="prayer-text">May Allah Ta'ala make this platform a source of guidance, benefit, and spiritual growth for all. Aameen.</p>
        </motion.div>
      </section>

      <section className="programs-section">
        <h2 className="section-title">Upcoming Programs</h2>
        {loading ? (
          <p className="text-center">Loading programs...</p>
        ) : programs.length === 0 ? (
          <p className="text-center">No upcoming programs at the moment.</p>
        ) : (
          <div className="programs-grid">
            {programs.map((program, index) => (
              <motion.div 
                key={program._id} 
                className="card program-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {program.slider_image && (
                  <div className="program-image-container">
                    <img src={program.slider_image} alt={program.title} className="program-image" />
                  </div>
                )}
                <div className="program-content">
                  <h3>{program.title}</h3>
                  <p className="program-desc">{program.description}</p>
                  <div className="program-meta">
                    <span className="meta-item"><Calendar size={16} /> {new Date(program.event_date).toLocaleDateString()}</span>
                    <span className="meta-item"><MapPin size={16} /> {program.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
};

export default Home;
