// Import Vue and the official router plugin
import Vue from 'vue';
import Router from 'vue-router';
// Import all view components used by the routes
import Home from './views/Home.vue';
import Words from './views/Words.vue';
import New from './views/New.vue';
import Show from './views/Show.vue';
import Edit from './views/Edit.vue';
import Test from './views/Test.vue';
import AboutMe from './views/AboutMe.vue';

// Register the router plugin with Vue
Vue.use(Router);

// Export the router instance used in main.js
export default new Router({
  mode: 'history', // use clean URLs without the # symbol
  base: process.env.BASE_URL, // base path of the app
  linkActiveClass: 'active', // CSS class added to the active nav link
  routes: [
    {
      path: '/', // root URL
      name: 'home',
      component: Home // read-only home page with search
    },
    {
      path: '/words', // words list page
      name: 'words',
      component: Words
    },
    {
      path: '/words/new', // form to create a new word
      name: 'new-word',
      component: New
    },
    {
      path: '/words/:id', // :id is a dynamic route parameter (word _id)
      name: 'show',
      component: Show // read-only detail of one word
    },
    {
      path: '/words/:id/edit', // edit form for one word
      name: 'edit',
      component: Edit
    },
    {
      path: '/test', // vocabulary test page
      name: 'test',
      component: Test
    },
    {
      path: '/aboutMe', // student info page
      name: 'aboutMe',
      component: AboutMe
    }
  ]
});
