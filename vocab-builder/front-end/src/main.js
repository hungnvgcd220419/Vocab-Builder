// Import the Vue framework
import Vue from 'vue';
// Import the root component of the app
import App from './App.vue';
// Import the router configuration (URL -> view mapping)
import router from './router';
// Import Semantic UI stylesheet for the whole app
import 'semantic-ui-css/semantic.css';

// Hide the "You are running Vue in development mode" console message
Vue.config.productionTip = false;

// Create the root Vue instance
new Vue({
  router, // register the router so <router-view> and <router-link> work
  render: h => h(App) // render the App component as the root of the page
}).$mount('#app'); // attach the app to the <div id="app"> in public/index.html
