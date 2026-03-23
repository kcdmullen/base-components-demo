<script setup>
import { ref } from 'vue';

const props = defineProps({ text: String, color: String, timeout: String/Number})
const snackbar = ref(false)
defineExpose({snackbar})
</script>
<template>
  <div class="text-center ma-2">
    <v-snackbar
      v-model="snackbar"
      :color="props.color || 'success'"
      :timeout="props.timeout || 5000"
    >
      {{ props.text || 'Testing...' }}

      <template v-slot:actions>
        <v-icon @click="snackbar = false"> mdi-close </v-icon>
      </template>
    </v-snackbar>
  </div>
</template>
