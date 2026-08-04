<template>
  <div>
    <h1>Test</h1>

    <!-- The test needs at least five words to be meaningful -->
    <div v-if="words.length < 5">
      <p>You need to enter at least five words to begin the test</p>
    </div>
    <div v-else>
      <!-- Pass the word list down to the test component as a prop -->
      <vocab-test :words="words"></vocab-test>
    </div>
  </div>
</template>

<script>
// Shared API helper and the test component
import { api } from '../helpers/helpers';
import VocabTest from '../components/VocabTest.vue';

export default {
  name: 'test',
  components: {
    'vocab-test': VocabTest // register the child component
  },
  data() {
    return {
      words: [] // all words fetched from the API
    };
  },
  // Fetch all words once the component is on the page
  async mounted() {
    this.words = await api.getWords();
  }
};
</script>
