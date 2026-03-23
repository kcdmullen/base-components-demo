<script setup>
import { onMounted, ref, watch } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps({
  id: String,
  label: String,
  required: { type: Boolean, default: false },
  error: { type: Boolean, default: false },
  modelValue: String,
})

const validationRules = {
  dateRule: [
    // MM-DD-YYYY checks for days in month, allows 29 days for any February
    (v) => {
      if (!v) return true // allow blank if not required
      const isValid =
        /^(?:(?:0[13578]|1[02])-(?:0[1-9]|[12][0-9]|3[01])|(?:0[469]|11)-(?:0[1-9]|[12][0-9]|30)|02-(?:0[1-9]|1[0-9]|2[0-9]))-\d{4}$/.test(
          v,
        )
      return isValid || 'Please enter a valid date.'
    },
    (v) => {
      if (!v) return true // allow blank if not required
      return v.length === 10 || 'Please enter a valid date.'
    },
  ],
  requiredRule: [(v) => !!v || 'This field is required.'],
}

const dateRule = ref(validationRules.dateRule)
const dateInput = ref('')
const localValue = ref(props.modelValue)

function onDateInput(event) {
  let val = event.target.value

  // If cleared, propagate empty value
  if (!val) {
    dateInput.value = ''
    localValue.value = ''
    emit('update:modelValue', '')
    return
  }

  // Remove invalid characters and normalize separators
  val = val.replace(/[^\d/.-]/g, '').replace(/[-.]/g, '/')

  // update the displayed value immediately
  localValue.value = val

  // Match 1–2 digit month, day, and 1–4 digit year
  const match = val.match(/^(\d{1,2})\/?(\d{1,2})?\/?(\d{1,4})?$/)
  if (!match) {
    dateInput.value = val
    return
  }

  let [raw, mm, dd, yyyy] = match
  if (raw.length === 2 && raw.includes('/')) {
    mm = '0' + mm
  }
  if (raw.length === 5 && raw.charAt(raw.length - 1) === '/') {
    dd = '0' + dd
  }

  const allComplete = mm && dd && yyyy?.length === 4
  if (allComplete) {
    dateInput.value = `${mm}-${dd}-${yyyy}`
  } else {
    // Show partial input as-is, using original values (no padding)
    dateInput.value = [mm, dd, yyyy].filter(Boolean).join('-')
  }
  emit('update:modelValue', dateInput.value)
}

const emit = defineEmits(['update:modelValue', 'hitEnter'])

watch(
  () => props.modelValue,
  (newVal) => {
    localValue.value = newVal
  },
)

function preventSubmit(e) {
  if (e.key === 'Enter') {
    // Keep from submitting the form, and instead emit an event to possibly
    // be used to do a search
    e.preventDefault()
    emit('hitEnter')
  }
}
defineExpose({ forceClear })

function forceClear() {
  dateInput.value = ''
  localValue.value = ''
}

onMounted(() => {
  if (props.required) {
    dateRule.value = validationRules.requiredRule.concat(dateRule.value)
  }
})
</script>

<template>
  <div>
    <v-text-field
      :id="props.id"
      :label="props.required ? `${props.label}*` : props.label"
      placeholder="MM-DD-YYYY"
      variant="outlined"
      v-bind="$attrs"
      :required="props.required"
      :rules="dateRule"
      :error="props.error"
      :maxLength="10"
      density="comfortable"
      @input="onDateInput"
      v-model="localValue"
      @keydown="preventSubmit"
      :tabindex="1"
    ></v-text-field>
  </div>
</template>
