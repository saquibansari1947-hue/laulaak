const mongoose = require('mongoose');

const audioBayanSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  speaker: {
    type: String,
    required: true
  },
  audio_url: {
    type: String,
    required: true
  },
  uploaded_date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('AudioBayan', audioBayanSchema);
