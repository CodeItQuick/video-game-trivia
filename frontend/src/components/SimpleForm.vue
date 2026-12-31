<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'date' | 'time' | 'datetime-local' | 'textarea' | 'select';
  placeholder?: string;
  required?: boolean;
  value?: string | number;
  options?: { value: string | number; label: string }[]; // For select fields
  rows?: number; // For textarea
}

interface Properties {
  title: string;
  fields: FormField[];
  submitButtonText?: string;
  cancelButtonText?: string;
  showCancelButton?: boolean;
  gridColumns?: 1 | 2 | 3;
  buttonAlignment?: 'left' | 'center' | 'right';
}

const {
  title,
  fields,
  submitButtonText = 'Save',
  cancelButtonText = 'Cancel',
  showCancelButton = false,
  gridColumns = 2,
  buttonAlignment = 'right'
} = defineProps<Properties>();

const emit = defineEmits<{
  submit: [formData: Record<string, string | number>];
  cancel: [];
  fieldChange: [fieldId: string, value: string | number];
}>();

const formData = ref<Record<string, string | number>>({});

// Initialize form data with default values
onMounted(() => {
  for (const field of fields) {
    if (field.value !== undefined) {
      formData.value[field.id] = field.value;
    }
  }
});

const handleSubmit = (event: Event) => {
  event.preventDefault();
  emit('submit', { ...formData.value });
};

const handleCancel = () => {
  emit('cancel');
};

const handleFieldChange = (fieldId: string, value: string | number) => {
  formData.value[fieldId] = value;
  emit('fieldChange', fieldId, value);
};

const getGridClass = () => {
  const cols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
  };
  return cols[gridColumns];
};

const getButtonAlignmentClass = () => {
  const alignment = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end'
  };
  return alignment[buttonAlignment];
};
</script>

<template>
  <section class="max-w-4xl p-6 mx-auto rounded-xl border border-border shadow-sm bg-surface">
    <h2 class="text-lg font-semibold capitalize font-heading text-text-primary">
      {{ title }}
    </h2>

    <form @submit="handleSubmit">
      <div :class="['grid gap-6 mt-4', getGridClass()]">
        <div v-for="field in fields" :key="field.id">
          <label
            class="block text-text-primary"
            :for="field.id"
          >
            {{ field.label }}
            <span v-if="field.required" class="text-error-text">*</span>
          </label>

          <!-- Text inputs -->
          <input
            v-if="['text', 'email', 'password', 'number', 'tel', 'url', 'date', 'time', 'datetime-local'].includes(field.type)"
            :id="field.id"
            :type="field.type"
            :placeholder="field.placeholder"
            :required="field.required"
            :value="formData[field.id]"
            :class="[
              'block w-full px-4 py-2 mt-2 rounded-md border',
              'focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40',
              'bg-surface text-text-primary border-border-control'
            ]"
            @input="handleFieldChange(field.id, ($event.target as HTMLInputElement).value)"
          >

          <!-- Textarea -->
          <textarea
            v-else-if="field.type === 'textarea'"
            :id="field.id"
            :placeholder="field.placeholder"
            :required="field.required"
            :rows="field.rows || 4"
            :value="formData[field.id]"
            :class="[
              'block w-full px-4 py-2 mt-2 rounded-md border',
              'focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40',
              'bg-surface text-text-primary border-border-control'
            ]"
            @input="handleFieldChange(field.id, ($event.target as HTMLTextAreaElement).value)"
          />

          <!-- Select -->
          <select
            v-else-if="field.type === 'select'"
            :id="field.id"
            :required="field.required"
            :value="formData[field.id]"
            :class="[
              'block w-full px-4 py-2 mt-2 rounded-md border',
              'focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40',
              'bg-surface text-text-primary border-border-control'
            ]"
            @change="handleFieldChange(field.id, ($event.target as HTMLSelectElement).value)"
          >
            <option value="">{{ field.placeholder || 'Select an option' }}</option>
            <option
              v-for="option in field.options"
              :key="option.value"
              :value="option.value"
            >
              {{ option.label }}
            </option>
          </select>
        </div>
      </div>

      <div :class="['flex gap-4 mt-6', getButtonAlignmentClass()]">
        <button
          v-if="showCancelButton"
          type="button"
          class="px-8 py-2.5 leading-5 text-text-primary transition-colors duration-200 bg-surface border border-border rounded-md hover:bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          @click="handleCancel"
        >
          {{ cancelButtonText }}
        </button>
        <button
          type="submit"
          class="px-8 py-2.5 leading-5 text-white transition-colors duration-200 bg-accent rounded-md hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {{ submitButtonText }}
        </button>
      </div>
    </form>
  </section>
</template>

