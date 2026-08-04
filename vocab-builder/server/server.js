// Import the web framework, the MongoDB ODM and middleware packages
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

// Load the model so mongoose.model('Vocab') is registered
const Vocab = require('./api/models/vocabModel');
// Load the function that attaches the API routes to the app
const routes = require('./api/routes/vocabRoutes');

// Use the port from the environment, or 3000 by default
const port = process.env.PORT || 3000;
// Create the Express application
const app = express();

// Suppress a mongoose deprecation warning
mongoose.set('strictQuery', false);
// Connect to the local MongoDB database named vocab-builder
mongoose
  .connect('mongodb://localhost:27017/vocab-builder')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Allow cross-origin requests (front end runs on a different port: 8080)
app.use(cors());
// Parse URL-encoded form bodies into req.body
app.use(bodyParser.urlencoded({ extended: true }));
// Parse JSON request bodies into req.body
app.use(bodyParser.json());

// Register all /words endpoints on the app
routes(app);

// Start listening for incoming requests
app.listen(port);

// Fallback for any unmatched URL: respond with 404 and a message
app.use((req, res) => {
  res.status(404).send({ url: `${req.originalUrl} not found` });
});

console.log(`Server started on port ${port}`);
