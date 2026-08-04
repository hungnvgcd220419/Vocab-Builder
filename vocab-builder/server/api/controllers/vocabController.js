// Import mongoose and get the Vocab model registered in vocabModel.js
const mongoose = require('mongoose');
const Vocab = mongoose.model('Vocab');

// GET /words - return every word in the collection
exports.list_all_words = async (req, res) => {
  try {
    // Empty filter {} matches all documents
    const words = await Vocab.find({});
    res.json(words); // send the array back as JSON
  } catch (err) {
    res.status(500).send(err); // database error -> 500 Internal Server Error
  }
};

// POST /words - create a new word from the request body
exports.create_a_word = async (req, res) => {
  try {
    // req.body = {english, german, vietnamese} parsed by body-parser
    const newWord = new Vocab(req.body);
    // save() validates against the schema and inserts into MongoDB
    const word = await newWord.save();
    res.json(word); // send back the saved word, now including its _id
  } catch (err) {
    res.status(500).send(err);
  }
};

// GET /words/:wordId - return a single word by its id
exports.read_a_word = async (req, res) => {
  try {
    // req.params.wordId comes from the :wordId part of the URL
    const word = await Vocab.findById(req.params.wordId);
    res.json(word);
  } catch (err) {
    res.status(500).send(err);
  }
};

// PUT /words/:wordId - update an existing word
exports.update_a_word = async (req, res) => {
  try {
    const word = await Vocab.findOneAndUpdate(
      { _id: req.params.wordId }, // which document to update
      req.body, // the new field values
      { new: true } // return the updated document, not the old one
    );
    res.json(word);
  } catch (err) {
    res.status(500).send(err);
  }
};

// DELETE /words/:wordId - remove a word from the collection
exports.delete_a_word = async (req, res) => {
  try {
    await Vocab.deleteOne({ _id: req.params.wordId });
    // Confirm the deletion and echo back the deleted id
    res.json({
      message: 'Word successfully deleted',
      _id: req.params.wordId
    });
  } catch (err) {
    res.status(500).send(err);
  }
};
