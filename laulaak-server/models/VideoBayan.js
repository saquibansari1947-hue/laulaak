const mongoose = require('mongoose');

const videoBayanSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  youtube_url: {
    type: String,
    required: true
  },
  uploaded_date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('VideoBayan', videoBayanSchema);
