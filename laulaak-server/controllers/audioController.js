const AudioBayan = require('../models/AudioBayan');

const getAudios = async (req, res) => {
  try {
    const audios = await AudioBayan.find().sort({ uploaded_date: -1 });
    res.json(audios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createAudio = async (req, res) => {
  try {
    const { title, speaker } = req.body;
    let audio_url = '';

    if (req.file) {
      audio_url = req.file.path; // Cloudinary URL
    } else if (req.body.audio_url) {
      audio_url = req.body.audio_url;
    }

    if (!audio_url) {
      return res.status(400).json({ message: 'Audio file or URL is required' });
    }

    const audio = await AudioBayan.create({ title, speaker, audio_url });
    res.status(201).json(audio);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteAudio = async (req, res) => {
  try {
    const audio = await AudioBayan.findByIdAndDelete(req.params.id);
    if (!audio) return res.status(404).json({ message: 'Audio not found' });
    res.json({ message: 'Audio removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateAudio = async (req, res) => {
  try {
    const { title, speaker } = req.body;
    let updateData = { title, speaker };

    if (req.file) {
      updateData.audio_url = req.file.path; // Cloudinary URL
    } else if (req.body.audio_url) {
      updateData.audio_url = req.body.audio_url;
    }

    const audio = await AudioBayan.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!audio) return res.status(404).json({ message: 'Audio not found' });
    res.json(audio);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getAudios, createAudio, deleteAudio, updateAudio };
