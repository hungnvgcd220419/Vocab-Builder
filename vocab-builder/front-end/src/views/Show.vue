<template>
  <div>
    <h1>Show Word</h1>

    <!-- German value, read-only (display only, no editing) -->
    <div class="ui labeled input fluid">
      <div class="ui label">
        <i class="germany flag"></i> German
      </div>
      <input type="text" readonly :value="word.german" />
    </div>

    <!-- English value, read-only -->
    <div class="ui labeled input fluid">
      <div class="ui label">
        <i class="united kingdom flag"></i> English
      </div>
      <input type="text" readonly :value="word.english" />
    </div>

    <!-- Vietnamese value, read-only -->
    <div class="ui labeled input fluid">
      <div class="ui label">
        <i class="vietnam flag"></i> Vietnamese
      </div>
      <input type="text" readonly :value="word.vietnamese" />
    </div>

    <!-- Link to the edit page for this same word -->
    <div class="actions">
      <router-link :to="{ name: 'edit', params: { id: this.$route.params.id } }">
        Edit word
      </router-link>
    </div>
  </div>
</template>

<script>
// Shared API helper (axios calls to the back end)
import { api } from '../helpers/helpers';

export default {
  name: 'show',
  data() {
    return {
      word: {} // the word being displayed, loaded in mounted()
    };
  },
  // Fetch the word whose id is in the URL (/words/:id)
  async mounted() {
    this.word = await api.getWord(this.$route.params.id);
  }
};
</script>

<style scoped>
/* Style for the edit link below the fields */
.actions a {
  display: block;
  text-decoration: underline;
  margin: 20px 10px;
}
</style>
