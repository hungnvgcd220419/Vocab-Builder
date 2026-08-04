<template>
  <div>
    <h1>Edit Word</h1>
    <!-- Reuse the same form as New, but pass in the existing word -->
    <!-- :word fills the inputs; @createOrUpdate handles the submit -->
    <word-form @createOrUpdate="onUpdate" :word="this.word"></word-form>
  </div>
</template>

<script>
// The shared form component and the API helper
import WordForm from '../components/WordForm.vue';
import { api } from '../helpers/helpers';

export default {
  name: 'edit',
  components: {
    WordForm // register the child component
  },
  data() {
    return {
      word: {} // the word being edited, loaded in mounted()
    };
  },
  // Fetch the word whose id is in the URL (/words/:id/edit)
  async mounted() {
    this.word = await api.getWord(this.$route.params.id);
  },
  methods: {
    // Runs when the form emits createOrUpdate with the edited word
    async onUpdate(word) {
      // PUT the changes to the API and wait for the update
      await api.updateWord(word);
      // Show a success notification
      this.flash('Word updated', 'success');
      // Navigate to the detail page of the updated word
      this.$router.push(`/words/${word._id}`);
    }
  }
};
</script>
