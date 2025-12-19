const mongoose = require('mongoose');

const weatherSchema = new mongoose.Schema({
  cityName: {
    type: String,
    required: true,
    trim: true
  },
  searchedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Weather', weatherSchema);