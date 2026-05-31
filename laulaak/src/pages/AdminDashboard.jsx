import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('programs');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const [programsList, setProgramsList] = useState([]);
  const [audiosList, setAudiosList] = useState([]);
  const [videosList, setVideosList] = useState([]);

  const [editingId, setEditingId] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('');

  // Form states
  const initialProgramForm = { title: '', description: '', event_date: '', location: '', slider_image: '' };
  const initialAudioForm = { title: '', speaker: '', audio: null };
  const initialVideoForm = { title: '', youtube_url: '' };

  const [programForm, setProgramForm] = useState(initialProgramForm);
  const [audioForm, setAudioForm] = useState(initialAudioForm);
  const [videoForm, setVideoForm] = useState(initialVideoForm);

  const getAuthConfig = () => ({
    headers: { Authorization: `Bearer ${user.token}` }
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [progRes, audRes, vidRes] = await Promise.all([
        axios.get('http://localhost:5000/api/programs'),
        axios.get('http://localhost:5000/api/audio'),
        axios.get('http://localhost:5000/api/video')
      ]);
      setProgramsList(progRes.data);
      setAudiosList(audRes.data);
      setVideosList(vidRes.data);
    } catch (error) {
      console.error('Error fetching data', error);
    }
  };

  const resetForms = () => {
    setProgramForm(initialProgramForm);
    setAudioForm(initialAudioForm);
    setVideoForm(initialVideoForm);
    setEditingId(null);
    setMessage('');
    setSearchTerm('');
    setFilterDate('');
  };

  const getFilteredList = (list, type) => {
    return list.filter(item => {
      let matchesSearch = true;
      let matchesDate = true;
      
      const searchLower = searchTerm.toLowerCase();
      if (searchLower) {
        if (type === 'program') {
          matchesSearch = (item.title?.toLowerCase().includes(searchLower) || item.description?.toLowerCase().includes(searchLower) || item.location?.toLowerCase().includes(searchLower));
        } else if (type === 'audio') {
          matchesSearch = (item.title?.toLowerCase().includes(searchLower) || item.speaker?.toLowerCase().includes(searchLower));
        } else if (type === 'video') {
          matchesSearch = item.title?.toLowerCase().includes(searchLower);
        }
      }

      if (filterDate) {
        const itemDateStr = type === 'program' ? item.event_date : item.uploaded_date;
        if (itemDateStr) {
          const itemDate = new Date(itemDateStr).toISOString().substring(0, 10);
          matchesDate = (itemDate === filterDate);
        } else {
          matchesDate = false;
        }
      }

      return matchesSearch && matchesDate;
    });
  };

  const filteredPrograms = getFilteredList(programsList, 'program');
  const filteredAudios = getFilteredList(audiosList, 'audio');
  const filteredVideos = getFilteredList(videosList, 'video');

  const handleProgramSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/programs/${editingId}`, programForm, getAuthConfig());
        setMessage('Program updated successfully!');
      } else {
        await axios.post('http://localhost:5000/api/programs', programForm, getAuthConfig());
        setMessage('Program added successfully!');
      }
      resetForms();
      fetchData();
    } catch (error) {
      setMessage('Error saving program: ' + (error.response?.data?.message || error.message));
    }
    setLoading(false);
  };

  const handleAudioSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append('title', audioForm.title);
    formData.append('speaker', audioForm.speaker);
    if (audioForm.audio) {
      formData.append('audio', audioForm.audio);
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}`
        }
      };
      if (editingId) {
        await axios.put(`http://localhost:5000/api/audio/${editingId}`, formData, config);
        setMessage('Audio updated successfully!');
      } else {
        await axios.post('http://localhost:5000/api/audio', formData, config);
        setMessage('Audio added successfully!');
      }
      resetForms();
      fetchData();
    } catch (error) {
      setMessage('Error saving audio: ' + (error.response?.data?.message || error.message));
    }
    setLoading(false);
  };

  const handleVideoSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/video/${editingId}`, videoForm, getAuthConfig());
        setMessage('Video updated successfully!');
      } else {
        await axios.post('http://localhost:5000/api/video', videoForm, getAuthConfig());
        setMessage('Video added successfully!');
      }
      resetForms();
      fetchData();
    } catch (error) {
      setMessage('Error saving video: ' + (error.response?.data?.message || error.message));
    }
    setLoading(false);
  };

  const handleEdit = (type, item) => {
    setEditingId(item._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (type === 'program') {
      setActiveTab('programs');
      setProgramForm({
        title: item.title,
        description: item.description,
        event_date: new Date(item.event_date).toISOString().slice(0, 16),
        location: item.location,
        slider_image: item.slider_image || ''
      });
    } else if (type === 'audio') {
      setActiveTab('audio');
      setAudioForm({ title: item.title, speaker: item.speaker, audio: null });
    } else if (type === 'video') {
      setActiveTab('video');
      setVideoForm({ title: item.title, youtube_url: item.youtube_url });
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/${type}/${id}`, getAuthConfig());
      setMessage('Item deleted successfully!');
      fetchData();
    } catch (error) {
      setMessage('Error deleting item: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="container admin-container"
    >
      <h2 className="section-title">Admin Dashboard</h2>
      
      <div className="admin-tabs">
        <button className={`tab-btn ${activeTab === 'programs' ? 'active' : ''}`} onClick={() => {setActiveTab('programs'); resetForms();}}>Programs</button>
        <button className={`tab-btn ${activeTab === 'audio' ? 'active' : ''}`} onClick={() => {setActiveTab('audio'); resetForms();}}>Audio Bayanaat</button>
        <button className={`tab-btn ${activeTab === 'video' ? 'active' : ''}`} onClick={() => {setActiveTab('video'); resetForms();}}>Video Bayanaat</button>
      </div>

      <div className="card admin-content">
        {message && <div className="admin-message">{message}</div>}

        {activeTab === 'programs' && (
          <>
            <form onSubmit={handleProgramSubmit}>
              <h3>{editingId ? 'Edit Program' : 'Add Upcoming Program'}</h3>
              <div className="input-group">
                <label>Title</label>
                <input type="text" value={programForm.title} onChange={e => setProgramForm({...programForm, title: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>Description</label>
                <textarea value={programForm.description} onChange={e => setProgramForm({...programForm, description: e.target.value})} required rows="3"></textarea>
              </div>
              <div className="input-group">
                <label>Event Date</label>
                <input type="datetime-local" value={programForm.event_date} onChange={e => setProgramForm({...programForm, event_date: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>Location</label>
                <input type="text" value={programForm.location} onChange={e => setProgramForm({...programForm, location: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>Image URL (Optional)</label>
                <input type="url" value={programForm.slider_image} onChange={e => setProgramForm({...programForm, slider_image: e.target.value})} />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn" disabled={loading}>{loading ? 'Saving...' : (editingId ? 'Update Program' : 'Add Program')}</button>
                {editingId && <button type="button" className="btn btn-secondary" onClick={resetForms}>Cancel</button>}
              </div>
            </form>
            <div className="admin-list-section">
              <div className="list-header">
                <h3>Existing Programs</h3>
                <div className="filter-container">
                  <input type="text" placeholder="Search..." className="filter-input" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                  <input type="date" className="filter-input" value={filterDate} onChange={e => setFilterDate(e.target.value)} />
                  {(searchTerm || filterDate) && <button type="button" className="btn btn-secondary" onClick={() => {setSearchTerm(''); setFilterDate('');}}>Clear</button>}
                </div>
              </div>
              <div className="admin-list">
                {filteredPrograms.map(item => (
                  <div key={item._id} className="admin-list-item">
                    <div>
                      <h4>{item.title}</h4>
                      <p>{new Date(item.event_date).toLocaleString()}</p>
                    </div>
                    <div className="admin-list-actions">
                      <button onClick={() => handleEdit('program', item)} className="btn-edit">Edit</button>
                      <button onClick={() => handleDelete('programs', item._id)} className="btn-delete">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'audio' && (
          <>
            <form onSubmit={handleAudioSubmit}>
              <h3>{editingId ? 'Edit Audio Bayan' : 'Add Audio Bayan'}</h3>
              <div className="input-group">
                <label>Title</label>
                <input type="text" value={audioForm.title} onChange={e => setAudioForm({...audioForm, title: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>Speaker</label>
                <input type="text" value={audioForm.speaker} onChange={e => setAudioForm({...audioForm, speaker: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>Audio File {editingId ? '(Upload new to replace)' : '(Upload to Cloudinary)'}</label>
                <input type="file" accept="audio/*" onChange={e => setAudioForm({...audioForm, audio: e.target.files[0]})} required={!editingId} />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn" disabled={loading}>{loading ? 'Saving...' : (editingId ? 'Update Audio' : 'Add Audio')}</button>
                {editingId && <button type="button" className="btn btn-secondary" onClick={resetForms}>Cancel</button>}
              </div>
            </form>
            <div className="admin-list-section">
              <div className="list-header">
                <h3>Existing Audio Bayanaat</h3>
                <div className="filter-container">
                  <input type="text" placeholder="Search..." className="filter-input" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                  <input type="date" className="filter-input" value={filterDate} onChange={e => setFilterDate(e.target.value)} />
                  {(searchTerm || filterDate) && <button type="button" className="btn btn-secondary" onClick={() => {setSearchTerm(''); setFilterDate('');}}>Clear</button>}
                </div>
              </div>
              <div className="admin-list">
                {filteredAudios.map(item => (
                  <div key={item._id} className="admin-list-item">
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.speaker}</p>
                      <p className="admin-list-date">Date: {new Date(item.uploaded_date).toLocaleString()}</p>
                    </div>
                    <div className="admin-list-actions">
                      <button onClick={() => handleEdit('audio', item)} className="btn-edit">Edit</button>
                      <button onClick={() => handleDelete('audio', item._id)} className="btn-delete">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'video' && (
          <>
            <form onSubmit={handleVideoSubmit}>
              <h3>{editingId ? 'Edit Video Bayan' : 'Add Video Bayan'}</h3>
              <div className="input-group">
                <label>Title</label>
                <input type="text" value={videoForm.title} onChange={e => setVideoForm({...videoForm, title: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>YouTube URL</label>
                <input type="url" value={videoForm.youtube_url} onChange={e => setVideoForm({...videoForm, youtube_url: e.target.value})} placeholder="https://www.youtube.com/watch?v=..." required />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn" disabled={loading}>{loading ? 'Saving...' : (editingId ? 'Update Video' : 'Add Video')}</button>
                {editingId && <button type="button" className="btn btn-secondary" onClick={resetForms}>Cancel</button>}
              </div>
            </form>
            <div className="admin-list-section">
              <div className="list-header">
                <h3>Existing Video Bayanaat</h3>
                <div className="filter-container">
                  <input type="text" placeholder="Search..." className="filter-input" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                  <input type="date" className="filter-input" value={filterDate} onChange={e => setFilterDate(e.target.value)} />
                  {(searchTerm || filterDate) && <button type="button" className="btn btn-secondary" onClick={() => {setSearchTerm(''); setFilterDate('');}}>Clear</button>}
                </div>
              </div>
              <div className="admin-list">
                {filteredVideos.map(item => (
                  <div key={item._id} className="admin-list-item">
                    <div>
                      <h4>{item.title}</h4>
                      <p className="admin-list-date">Date: {new Date(item.uploaded_date).toLocaleString()}</p>
                    </div>
                    <div className="admin-list-actions">
                      <button onClick={() => handleEdit('video', item)} className="btn-edit">Edit</button>
                      <button onClick={() => handleDelete('video', item._id)} className="btn-delete">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
