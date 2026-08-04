<template>
  <div>
    <h1>Vocab Builder</h1>

    <!-- Two-column layout: intro on the left, word list on the right -->
    <div class="ui stackable grid">
      <!-- Left column: intro segment -->
      <div class="five wide column">
        <div class="ui segment center aligned">
          <!-- Short description of the app -->
          <p>Learn and practice vocabulary in English, German and Vietnamese.</p>
          <!-- Total number of words in the database -->
          <div class="ui small statistic">
            <div class="value">{{ words.length }}</div>
            <div class="label">Words</div>
          </div>
          <!-- Quick navigation buttons -->
          <div style="margin-top: 10px">
            <router-link to="/test" class="ui primary button fluid" style="margin-bottom: 8px">
              <i class="graduation cap icon"></i> Take a Test
            </router-link>
            <router-link to="/words/new" class="ui button fluid">
              <i class="plus circle icon"></i> Add Word
            </router-link>
          </div>
        </div>
      </div>

      <!-- Right column: search, table, pagination -->
      <div class="eleven wide column">
        <!-- Toolbar: search input on the left, sort dropdown on the right -->
        <div class="toolbar">
          <div class="ui icon input" style="flex: 1">
            <!-- Two-way bound search box -->
            <input type="text" placeholder="Search..." v-model="searchTerm" />
            <i class="search icon"></i>
          </div>
          <!-- Sort order selector (default / A-Z / Z-A by first language) -->
          <select v-model="sortOrder" class="sort-select">
            <option value="">Sort: Default</option>
            <option value="asc">Sort: A &rarr; Z</option>
            <option value="desc">Sort: Z &rarr; A</option>
          </select>
        </div>

        <!-- Read-only word table (no edit/delete on the home page) -->
        <table id="words" class="ui celled striped selectable compact table">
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
                <!-- Button that swaps the two selected languages -->
                <button
                  class="ui mini icon button right floated"
                  title="Swap languages"
                  @click="swapLangs"
                >
                  <i class="exchange icon"></i>
                </button>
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
            </tr>
          </thead>
          <!-- One row per word of the current page -->
          <tr v-for="(word, i) in pagedWords" :key="i">
            <!-- Show only the two selected languages -->
            <td>{{ word[firstLang] }}</td>
            <td>{{ word[secondLang] }}</td>
          </tr>
        </table>

        <!-- Empty state shown when the search has no results -->
        <div v-if="filteredWords.length === 0" class="ui placeholder segment center aligned">
          <div class="ui icon header">
            <i class="search icon"></i>
            No words found
          </div>
        </div>

        <!-- Pagination controls, only shown when there is more than one page -->
        <div v-if="totalPages > 1" class="ui pagination menu">
          <!-- Previous page button, disabled on the first page -->
          <a class="item" :class="{ disabled: currentPage === 1 }" @click="currentPage--">
            <i class="chevron left icon"></i>
          </a>
          <!-- One numbered button per page; the current page is highlighted -->
          <a
            v-for="page in totalPages"
            :key="page"
            class="item"
            :class="{ active: page === currentPage }"
            @click="currentPage = page"
          >
            {{ page }}
          </a>
          <!-- Next page button, disabled on the last page -->
          <a class="item" :class="{ disabled: currentPage === totalPages }" @click="currentPage++">
            <i class="chevron right icon"></i>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Shared API helper (axios calls to the back end)
import { api } from '../helpers/helpers';

export default {
  name: 'home',
  data() {
    return {
      words: [], // all words fetched from the API
      searchTerm: '', // current text in the search box
      firstLang: 'english', // language shown in the first column
      secondLang: 'vietnamese', // language shown in the second column
      sortOrder: '', // '' = no sort, 'asc' = A-Z, 'desc' = Z-A
      currentPage: 1, // current pagination page
      pageSize: 10, // number of words per page
      // Maps each language to its Semantic UI flag icon class
      flags: {
        german: 'germany flag',
        english: 'united kingdom flag',
        vietnamese: 'vietnam flag'
      }
    };
  },
  computed: {
    // Words matching the search term, optionally sorted.
    // Recomputed automatically whenever a dependency changes.
    filteredWords() {
      const term = this.searchTerm.toLowerCase();
      // Keep only words that contain the term in one of the two shown languages
      const result = this.words.filter(
        w =>
          w[this.firstLang].toLowerCase().includes(term) ||
          w[this.secondLang].toLowerCase().includes(term)
      );
      // Apply alphabetical sort on the first language if requested
      if (this.sortOrder) {
        const dir = this.sortOrder === 'asc' ? 1 : -1;
        result.sort(
          (a, b) => a[this.firstLang].localeCompare(b[this.firstLang]) * dir
        );
      }
      return result;
    },
    // Total number of pages for the pagination bar
    totalPages() {
      return Math.ceil(this.filteredWords.length / this.pageSize);
    },
    // Slice of filteredWords belonging to the current page
    pagedWords() {
      const start = (this.currentPage - 1) * this.pageSize;
      return this.filteredWords.slice(start, start + this.pageSize);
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
    },
    // Jump back to page 1 whenever the search term changes
    searchTerm() {
      this.currentPage = 1;
    },
    // Keep the current page valid when the number of pages shrinks
    totalPages(val) {
      if (this.currentPage > val) this.currentPage = Math.max(1, val);
    }
  },
  methods: {
    // Swap the two selected languages with each other
    swapLangs() {
      [this.firstLang, this.secondLang] = [this.secondLang, this.firstLang];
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
/* Flex row holding the search input and the sort dropdown */
.toolbar {
  display: flex;
  align-items: stretch;
  gap: 10px;
  margin-bottom: 15px;
}
/* Style the sort dropdown to match a Semantic UI input */
.toolbar select.sort-select {
  cursor: pointer;
  font-family: inherit;
  font-size: 1em;
  color: rgba(0, 0, 0, 0.87);
  background: #fff;
  border: 1px solid rgba(34, 36, 38, 0.15);
  border-radius: 0.28571429rem;
  padding: 0 0.8em;
  width: auto;
  outline: none;
  transition: border-color 0.1s ease;
}
/* Blue border on focus, same as Semantic UI inputs */
.toolbar select.sort-select:focus {
  border-color: #85b7d9;
}
/* Spacing above the pagination bar */
.ui.pagination.menu {
  margin-top: 10px;
}
/* Page buttons look clickable */
.ui.pagination.menu .item {
  cursor: pointer;
}
/* Disabled prev/next buttons are faded and not clickable */
.ui.pagination.menu .item.disabled {
  pointer-events: none;
  opacity: 0.4;
}
</style>
