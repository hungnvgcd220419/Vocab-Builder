<template>
  <div>
    <h1>New Word</h1>
    <!-- Reusable form; listen for its createOrUpdate event -->
    <word-form @createOrUpdate="onCreate"></word-form>
  </div>
</template>

<script>
// The shared form component and the API helper
import WordForm from '../components/WordForm.vue';
import { api } from '../helpers/helpers';

export default {
  name: 'new-word',
  components: {
    WordForm // register the child component
  },
  methods: {
    // Runs when the form emits createOrUpdate with the entered word
    async onCreate(word) {
      // POST the new word to the API and wait for it to be saved
      await api.createWord(word);
      // Show a success notification
      this.flash('Word created', 'success');
      // Navigate back to the words list
      this.$router.push('/words');
    }
  }
};
</script>
