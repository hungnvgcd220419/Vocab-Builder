<template>
  <div>
    <!-- Current score out of the total number of words -->
    <h2>Score: {{ score }} out of {{ this.words.length }}</h2>

    <!-- Dropdown to pick the language of the question -->
    <div class="ui form" style="margin-bottom: 15px">
      <label>Choose question language: </label>
      <select v-model="questionLang" class="ui dropdown">
        <option value="german">German</option>
        <option value="english">English</option>
        <option value="vietnamese">Vietnamese</option>
      </select>
    </div>

    <!-- Dropdown to pick the language of the answer -->
    <div class="ui form" style="margin-bottom: 15px">
      <label>Choose answer language: </label>
      <select v-model="answerLang" class="ui dropdown">
        <option value="german">German</option>
        <option value="english">English</option>
        <option value="vietnamese">Vietnamese</option>
      </select>
    </div>

    <!-- Answer form; .prevent stops the page reload on submit -->
    <form action="#" @submit.prevent="onSubmit">
      <!-- Question word: read-only, shown in the chosen question language -->
      <div class="ui labeled input fluid">
        <div class="ui label">
          <i :class="flags[questionLang]"></i> {{ questionLang }}
        </div>
        <input type="text" readonly :disabled="testOver" :value="currWord[questionLang]" />
      </div>
      <!-- Answer input: bound to the user's typed answer -->
      <div class="ui labeled input fluid">
        <div class="ui label">
          <i :class="flags[answerLang]"></i> {{ answerLang }}
        </div>
        <input type="text" placeholder="Enter word..." v-model="answer" :disabled="testOver" autocomplete="off" />
      </div>

      <!-- Submit the current answer; disabled when the test is finished -->
      <button class="positive ui button" :disabled="testOver">Submit</button>
    </form>

    <!-- Final results box, filled in when the test ends -->
    <p :class="['results', resultClass]">
      <span v-html="result"></span>
    </p>
  </div>
</template>

<script>
export default {
  name: 'vocab-test',
  props: {
    // Full list of words, passed down from Test.vue
    words: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      // Shuffled copy of the words (random comparator = shuffle trick)
      randWords: [...this.words.sort(() => 0.5 - Math.random())],
      incorrectGuesses: [], // question words the user got wrong
      result: '', // final result message (HTML)
      resultClass: '', // CSS class of the result box (success/error)
      answer: '', // the user's current typed answer
      score: 0, // number of correct answers
      testOver: false, // true when all words have been asked
      questionLang: 'german', // language the question is shown in
      answerLang: 'english', // language the user must answer in
      // Maps each language to its Semantic UI flag icon class
      flags: {
        german: 'germany flag',
        english: 'united kingdom flag',
        vietnamese: 'vietnam flag'
      }
    };
  },
  computed: {
    // The word currently being asked = first item of the shuffled list
    currWord: function() {
      return this.randWords.length ? this.randWords[0] : '';
    }
  },
  watch: {
    // If the question language is changed to match the answer language,
    // swap them (the answer side takes the old question language)
    questionLang(newVal, oldVal) {
      if (newVal === this.answerLang) this.answerLang = oldVal;
    },
    // Same swap logic in the other direction
    answerLang(newVal, oldVal) {
      if (newVal === this.questionLang) this.questionLang = oldVal;
    }
  },
  methods: {
    onSubmit: function() {
      // Compare the typed answer with the correct translation
      if (this.answer === this.currWord[this.answerLang]) {
        this.flash('Correct!', 'success', { timeout: 1000 });
        this.score += 1; // increase the score
      } else {
        this.flash('Wrong!', 'error', { timeout: 1000 });
        // Remember the question word to show in the final results
        this.incorrectGuesses.push(this.currWord[this.questionLang]);
      }

      this.answer = ''; // clear the input for the next question
      this.randWords.shift(); // remove the asked word from the queue

      // No words left -> the test is finished
      if (this.randWords.length === 0) {
        this.testOver = true;
        this.displayResults();
      }
    },
    displayResults: function() {
      // Build the final message depending on the mistakes made
      if (this.incorrectGuesses.length === 0) {
        this.result = 'You got everything correct. Well done!';
        this.resultClass = 'success';
      } else {
        const incorrect = this.incorrectGuesses.join(', ');
        this.result = `<strong>You got the following words wrong:</strong> ${incorrect}`;
        this.resultClass = 'error';
      }
    }
  }
};
</script>

<style scoped>
/* Box that displays the final results */
.results {
  margin: 25px auto;
  padding: 15px;
  border-radius: 5px;
}

/* Red style when there were wrong answers */
.error {
  border: 1px solid #ebccd1;
  color: #a94442;
  background-color: #f2dede;
}

/* Green style when everything was correct */
.success {
  border: 1px solid #d6e9c6;
  color: #3c763d;
  background-color: #dff0d8;
}
</style>
