<template>
  <div>
    <h1>Words</h1>
    <!-- Search box, two-way bound to searchTerm -->
    <div class="ui fluid icon input" style="margin-bottom: 15px">
      <input type="text" placeholder="Search..." v-model="searchTerm" />
      <i class="search icon"></i>
    </div>
    <table id="words" class="ui celled compact table">
      <thead>
        <tr>
          <th>
            <!-- Flag of the currently selected first language -->
            <i :class="flags[firstLang]"></i>
            <!-- Language selector embedded in the column header -->
            <select v-model="firstLang" class="ui dropdown lang-header">
              <option value="english">English</option>
              <option value="german">German</option>
              <option value="vietnamese">Vietnamese</option>
            </select>
          </th>
          <th>
            <!-- Flag and selector for the second language -->
            <i :class="flags[secondLang]"></i>
            <select v-model="secondLang" class="ui dropdown lang-header">
              <option value="english">English</option>
              <option value="german">German</option>
              <option value="vietnamese">Vietnamese</option>
            </select>
          </th>
          <!-- Empty header spanning the three action columns -->
          <th colspan="3"></th>
        </tr>
      </thead>
      <!-- One row per word matching the search -->
      <tr v-for="(word, i) in filteredWords" :key="i">
        <!-- Show only the two selected languages -->
        <td>{{ word[firstLang] }}</td>
        <td>{{ word[secondLang] }}</td>
        <!-- Link to the read-only detail page -->
        <td width="75" class="center aligned">
          <router-link :to="{ name: 'show', params: { id: word._id } }">Show</router-link>
        </td>
        <!-- Link to the edit form -->
        <td width="75" class="center aligned">
          <router-link :to="{ name: 'edit', params: { id: word._id } }">Edit</router-link>
        </td>
        <!-- Delete action; .prevent stops the link navigation -->
        <td width="75" class="center aligned" @click.prevent="onDestroy(word._id)">
          <a :href="`/words/${word._id}`">Destroy</a>
        </td>
      </tr>
    </table>
  </div>
</template>

<script>
// Shared API helper (axios calls to the back end)
import { api } from '../helpers/helpers';

export default {
  name: 'words',
  data() {
    return {
      words: [], // all words fetched from the API
      searchTerm: '', // current text in the search box
      firstLang: 'english', // language shown in the first column
      secondLang: 'vietnamese', // language shown in the second column
      // Maps each language to its Semantic UI flag icon class
      flags: {
        german: 'germany flag',
        english: 'united kingdom flag',
        vietnamese: 'vietnam flag'
      }
    };
  },
  computed: {
    // Words matching the search term in one of the two shown languages
    filteredWords() {
      const term = this.searchTerm.toLowerCase();
      return this.words.filter(
        w =>
          w[this.firstLang].toLowerCase().includes(term) ||
          w[this.secondLang].toLowerCase().includes(term)
      );
    }
  },
  watch: {
    // If the first language is changed to match the second, swap them
    firstLang(newVal, oldVal) {
      if (newVal === this.secondLang) this.secondLang = oldVal;
    },
    // Same swap logic in the other direction
    secondLang(newVal, oldVal) {
      if (newVal === this.firstLang) this.firstLang = oldVal;
    }
  },
  methods: {
    async onDestroy(id) {
      // Ask the user to confirm before deleting
      const sure = window.confirm('Are you sure?');
      if (!sure) return;
      // Delete the word in the database via the API
      await api.deleteWord(id);
      this.flash('Word deleted', 'success');
      // Remove the word from the local list so the row disappears
      this.words = this.words.filter(word => word._id !== id);
    }
  },
  // Lifecycle hook: fetch all words once the component is on the page
  async mounted() {
    this.words = await api.getWords();
  }
};
</script>

<style scoped>
/* Make the header dropdowns look like plain header text */
select.lang-header {
  border: none;
  background: transparent;
  font-weight: bold;
  cursor: pointer;
}
</style>
