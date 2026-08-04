// Import Vue, the axios HTTP client and the flash message plugin
import Vue from 'vue';
import axios from 'axios';
import VueFlashMessage from 'vue-flash-message';
// Stylesheet required by the flash message plugin
import 'vue-flash-message/dist/vue-flash-message.min.css';

// Register the plugin: every component gets a this.flash() method
Vue.use(VueFlashMessage, {
  messageOptions: {
    timeout: 3000, // messages disappear after 3 seconds
    pauseOnInteract: true // pause the timer while the user hovers the message
  }
});

// Standalone Vue instance used to flash errors from outside a component
const vm = new Vue();
// Base URL of the back-end REST API
const baseURL = 'http://localhost:3000/words/';

// Higher-order function: wraps an async function and catches any request
// error, showing it as a flash message instead of crashing the app
const handleError = fn => (...params) =>
  fn(...params).catch(error => {
    vm.flash(`${error.response.status}: ${error.response.statusText}`, 'error');
  });

// The api object groups all calls to the REST API in one place
export const api = {
  // GET /words/:id - fetch a single word by its id
  getWord: handleError(async id => {
    const res = await axios.get(baseURL + id);
    return res.data; // return only the JSON body
  }),
  // GET /words - fetch all words
  getWords: handleError(async () => {
    const res = await axios.get(baseURL);
    return res.data;
  }),
  // DELETE /words/:id - remove a word
  deleteWord: handleError(async id => {
    const res = await axios.delete(baseURL + id);
    return res.data;
  }),
  // POST /words - create a new word (payload = {english, german, vietnamese})
  createWord: handleError(async payload => {
    const res = await axios.post(baseURL, payload);
    return res.data;
  }),
  // PUT /words/:id - update an existing word
  updateWord: handleError(async payload => {
    const res = await axios.put(baseURL + payload._id, payload);
    return res.data;
  })
};
