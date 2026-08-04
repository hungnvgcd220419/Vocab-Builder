// Import the controller containing the CRUD handler functions
const vocabBuilder = require('../controllers/vocabController');

// Export a function that attaches all routes to the Express app
module.exports = app => {
  // Endpoints for the whole collection
  app
    .route('/words')
    .get(vocabBuilder.list_all_words) // GET /words -> list all words
    .post(vocabBuilder.create_a_word); // POST /words -> create a word

  // Endpoints for a single word; :wordId is a URL parameter
  app
    .route('/words/:wordId')
    .get(vocabBuilder.read_a_word) // GET /words/:wordId -> one word
    .put(vocabBuilder.update_a_word) // PUT /words/:wordId -> update
    .delete(vocabBuilder.delete_a_word); // DELETE /words/:wordId -> remove
};
