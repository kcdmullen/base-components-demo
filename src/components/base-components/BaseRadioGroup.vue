<script setup>
import { ref } from 'vue'
import { validationRules } from './validation'

defineOptions({
  inheritAttrs: false,
})

const emit = defineEmits(['newValue'])
const groupValue = ref()
const props = defineProps({
  id: String,
  required: { type: Boolean, default: true},
  items: { type: Array },
})

function emitVal(val) {
  emit('newValue', val)
}
</script>
<template>
  <div>
    <v-radio-group
      :required="props.required"
      v-bind="$attrs"
      :id="props.id"
      v-model="groupValue"
      @update:modelValue="emitVal"
      :rules="props.required ? validationRules.requiredRule : []"
    >
      <v-radio
        v-for="item in props.items"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      ></v-radio>
    </v-radio-group>
  </div>
</template>
