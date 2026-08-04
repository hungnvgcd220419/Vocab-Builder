<template>
  <!-- Reusable form, shared by the New and Edit pages -->
  <!-- .prevent stops the browser from reloading the page on submit -->
  <form action="#" @submit.prevent="onSubmit">
    <!-- Validation message, only shown when a field is empty -->
    <p v-if="errorsPresent" class="error">Please fill out both fields!</p>

    <!-- German input, two-way bound to word.german -->
    <div class="ui labeled input fluid">
      <div class="ui label">
        <i class="germany flag"></i> German
      </div>
      <input type="text" placeholder="Enter word..." v-model="word.german" />
    </div>

    <!-- English input, two-way bound to word.english -->
    <div class="ui labeled input fluid">
      <div class="ui label">
        <i class="united kingdom flag"></i> English
      </div>
      <input type="text" placeholder="Enter word..." v-model="word.english" />
    </div>

    <!-- Vietnamese input, two-way bound to word.vietnamese -->
    <div class="ui labeled input fluid">
      <div class="ui label">
        <i class="vietnam flag"></i> Viet Nam
      </div>
      <input type="text" placeholder="Enter word..." v-model="word.vietnamese" />
    </div>

    <!-- Triggers the form submit event handled above -->
    <button class="positive ui button">Submit</button>
  </form>
</template>

<script>
export default {
  name: 'word-form',
  props: {
    // The word being edited; passed in by Edit.vue.
    // New.vue passes nothing, so the default empty object is used.
    word: {
      type: Object,
      required: false,
      default: () => ({
        english: '',
        german: '',
        vietnamese: ''
      })
    }
  },
  data() {
    return {
      errorsPresent: false // controls the validation message
    };
  },
  methods: {
    onSubmit: function() {
      // Simple validation: all three fields must be filled in
      if (this.word.english === '' || this.word.german === '' || this.word.vietnamese === '') {
        this.errorsPresent = true; // show the error message
      } else {
        // Emit a custom event to the parent (New or Edit decides what to do)
        this.$emit('createOrUpdate', this.word);
      }
    }
  }
};
</script>

<style scoped>
/* Style for the validation message */
.error {
  color: red;
}
</style>
