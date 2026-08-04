// Import mongoose and grab the Schema constructor
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the shape of a word document in MongoDB
const VocabSchema = new Schema({
  english: {
    type: String, // must be a string
    required: 'English word cannot be blank' // error message if missing
  },
  german: {
    type: String,
    required: 'German word cannot be blank'
  },
  vietnamese: {
    type: String,
    required: 'VietNamese word cannot be blank'
  }
});

// Register the model: name 'Vocab', schema above, collection 'vocab3'
module.exports = mongoose.model('Vocab', VocabSchema, 'vocab3');
