const VideoBayan = require('../models/VideoBayan');

const getVideos = async (req, res) => {
  try {
    const videos = await VideoBayan.find().sort({ uploaded_date: -1 });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createVideo = async (req, res) => {
  try {
    const video = await VideoBayan.create(req.body);
    res.status(201).json(video);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteVideo = async (req, res) => {
  try {
    const video = await VideoBayan.findByIdAndDelete(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });
    res.json({ message: 'Video removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateVideo = async (req, res) => {
  try {
    const video = await VideoBayan.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!video) return res.status(404).json({ message: 'Video not found' });
    res.json(video);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getVideos, createVideo, deleteVideo, updateVideo };
