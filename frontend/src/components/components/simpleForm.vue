<script setup lang="ts">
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

interface Props {
  title: string;
  fields: FormField[];
  submitButtonText?: string;
  cancelButtonText?: string;
  showCancelButton?: boolean;
  isDark?: boolean;
  gridColumns?: 1 | 2 | 3;
  buttonAlignment?: 'left' | 'center' | 'right';
}

const props = withDefaults(defineProps<Props>(), {
  submitButtonText: 'Save',
  cancelButtonText: 'Cancel',
  showCancelButton: false,
  isDark: false,
  gridColumns: 2,
  buttonAlignment: 'right'
});

const emit = defineEmits<{
  submit: [formData: Record<string, string | number>];
  cancel: [];
  fieldChange: [fieldId: string, value: string | number];
}>();

const formData = ref<Record<string, string | number>>({});

// Initialize form data with default values
onMounted(() => {
  props.fields.forEach(field => {
    if (field.value !== undefined) {
      formData.value[field.id] = field.value;
    }
  });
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
  return cols[props.gridColumns];
};

const getButtonAlignmentClass = () => {
  const alignment = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end'
  };
  return alignment[props.buttonAlignment];
};
</script>

<template>
  <section :class="['max-w-4xl p-6 mx-auto rounded-md shadow-md', isDark ? 'bg-gray-800' : 'bg-white']">
    <h2 :class="['text-lg font-semibold capitalize', isDark ? 'text-white' : 'text-gray-700']">
      {{ title }}
    </h2>

    <form @submit="handleSubmit">
      <div :class="['grid gap-6 mt-4', getGridClass()]">
        <div v-for="field in fields" :key="field.id">
          <label
            :class="['block', isDark ? 'text-gray-200' : 'text-gray-700']"
            :for="field.id"
          >
            {{ field.label }}
            <span v-if="field.required" class="text-red-500">*</span>
          </label>

          <!-- Text inputs -->
          <input
            v-if="['text', 'email', 'password', 'number', 'tel', 'url', 'date', 'time', 'datetime-local'].includes(field.type)"
            :id="field.id"
            :type="field.type"
            :placeholder="field.placeholder"
            :required="field.required"
            :value="formData[field.id]"
            @input="handleFieldChange(field.id, ($event.target as HTMLInputElement).value)"
            :class="[
              'block w-full px-4 py-2 mt-2 rounded-md border',
              'focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring',
              isDark
                ? 'bg-gray-800 text-gray-300 border-gray-600 focus:border-blue-300'
                : 'bg-white text-gray-700 border-gray-200'
            ]"
          >

          <!-- Textarea -->
          <textarea
            v-else-if="field.type === 'textarea'"
            :id="field.id"
            :placeholder="field.placeholder"
            :required="field.required"
            :rows="field.rows || 4"
            :value="formData[field.id]"
            @input="handleFieldChange(field.id, ($event.target as HTMLTextAreaElement).value)"
            :class="[
              'block w-full px-4 py-2 mt-2 rounded-md border',
              'focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring',
              isDark
                ? 'bg-gray-800 text-gray-300 border-gray-600 focus:border-blue-300'
                : 'bg-white text-gray-700 border-gray-200'
            ]"
          />

          <!-- Select -->
          <select
            v-else-if="field.type === 'select'"
            :id="field.id"
            :required="field.required"
            :value="formData[field.id]"
            @change="handleFieldChange(field.id, ($event.target as HTMLSelectElement).value)"
            :class="[
              'block w-full px-4 py-2 mt-2 rounded-md border',
              'focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring',
              isDark
                ? 'bg-gray-800 text-gray-300 border-gray-600 focus:border-blue-300'
                : 'bg-white text-gray-700 border-gray-200'
            ]"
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
          @click="handleCancel"
          class="px-8 py-2.5 leading-5 text-gray-700 transition-colors duration-300 transform bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:bg-gray-300"
        >
          {{ cancelButtonText }}
        </button>
        <button
          type="submit"
          class="px-8 py-2.5 leading-5 text-white transition-colors duration-300 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600"
        >
          {{ submitButtonText }}
        </button>
      </div>
    </form>
  </section>
</template>

<script lang="ts">
import { ref, onMounted } from 'vue';
export default {
  name: 'SimpleForm'
};
</script>

