<script setup>
import { reactive } from 'vue'

const formData = reactive({
  name: null,
  phone: null,
  email: null,
  favColor: null,
  yada: null,
  phone2: null,
  dob: null,
})
const colors = ['Red', 'Blue', 'Green']
</script>
<template>
  <div>
    <v-row>
      <v-col cols="12" md="4"><BaseInput label="Name" v-model="formData.name" /></v-col>
      <v-col cols="12" md="4"
        ><BaseInput label="Phone" v-model="formData.phone" type="tel"
      /></v-col>
      <v-col cols="12" md="4"
        ><BaseInput label="Email" v-model="formData.email" type="email"
      /></v-col>
    </v-row>
    <v-row>
      <v-col cols="12" md="4"
        ><BaseSelect label="Favorite Color" v-model="formData.favColor" :items="colors"
      /></v-col>
      <v-col cols="12" md="4"><BaseDate label="Date of Birth" v-model="formData.dob" /></v-col>
    </v-row>
    <v-row>
      <v-col cols="12" md="4"></v-col>
      <v-col cols="12" md="4"></v-col>
      <v-col cols="12" md="4"></v-col>
    </v-row>
    <BaseButton label="Submit" prepend-icon="mdi-content-save" color="success" />
  </div>
</template>
