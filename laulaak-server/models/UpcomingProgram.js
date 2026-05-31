const mongoose = require('mongoose');

const upcomingProgramSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  event_date: {
    type: Date,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  slider_image: {
    type: String
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('UpcomingProgram', upcomingProgramSchema);
