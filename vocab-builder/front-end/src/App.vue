<template>
  <!-- Root element of the whole application -->
  <div id="app">
    <!-- Global flash message area (success / error notifications) -->
    <flash-message class="myFlash"></flash-message>
    <!-- Top navigation bar (Semantic UI inverted segment) -->
    <div class="ui inverted segment navbar">
      <div class="ui container">
        <div class="ui large secondary inverted pointing menu">
          <!-- Logo on the left, links back to the home page -->
          <router-link to="/" exact class="item logo">
            <i class="book icon"></i> <b>Vocab Builder</b>
          </router-link>
          <!-- Remaining menu items pushed to the right side -->
          <div class="right menu">
            <!-- Link to the words list page -->
            <router-link to="/words" exact class="item">
              <i class="comment outline icon"></i> Words
            </router-link>
            <!-- Link to the create-new-word page -->
            <router-link to="/words/new" class="item">
              <i class="plus circle icon"></i> New
            </router-link>
            <!-- Link to the vocabulary test page -->
            <router-link to="/test" class="item">
              <i class="graduation cap icon"></i> Test
            </router-link>
            <!-- Link to the about-me page -->
            <router-link to="/aboutMe" class="item">
              <i class="user icon"></i> nh5997s
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Main content area -->
    <div class="ui text container">
      <div class="ui one column grid">
        <div class="column">
          <!-- The component matching the current URL is rendered here -->
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Root component: only provides the layout (navbar + router-view)
export default {
  name: 'app'
};
</script>

<style>
/* Space between the navbar and the page content */
#app > div.navbar {
  margin-bottom: 1.5em;
}
/* Position flash messages in the top-right corner */
.myFlash {
  width: 250px;
  margin: 10px;
  position: absolute;
  top: 50;
  right: 0;
}
/* Default width for text inputs */
input {
  width: 300px;
}
/* Width of the labels in front of form inputs */
div.label {
  width: 160px;
}
/* Vertical spacing between form inputs */
div.input {
  margin-bottom: 10px;
}
/* Spacing and display for form buttons */
button.ui.button {
  margin-top: 15px;
  display: block;
}
</style>
