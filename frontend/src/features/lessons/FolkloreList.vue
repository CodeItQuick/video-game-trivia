<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { withTrack } from '../../lesson-link';

const properties = defineProps<{
  hostAddress: string;
  area: string;
  track?: string;
}>();

type Claim = { claimId: string; claim: string; boundary: string };
type Listing = { claims: Claim[]; trackId: string | null };

const listing = ref<Listing>();
const loading = ref(true);
const error = ref<string>();

const load = async () => {
  loading.value = true;
  error.value = undefined;
  try {
    const area = encodeURIComponent(properties.area);
    const url = withTrack(`${properties.hostAddress}/api/folklore?area=${area}`, properties.track);
    const response = await fetch(url);
    if (!response.ok) {
      const message = `Server error: ${response.status}`;
      throw new Error(message);
    }
    listing.value = await response.json();
  } catch {
    error.value = 'Failed to load the folklore.';
  } finally {
    loading.value = false;
  }
};

onMounted(load);

const backHref = () => (listing.value?.trackId ? `?track=${listing.value.trackId}` : '/');
</script>

<template>
  <section class="folklore-list">
    <p v-if="loading">Loading the folklore…</p>

    <div v-else-if="!listing" class="error-banner" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>

    <template v-else>
      <h1 class="text-2xl font-semibold mb-4">Folklore</h1>
      <p v-if="listing.claims.length === 0" class="folklore-empty mb-4">No folklore recorded</p>
      <ul v-else class="space-y-4 mb-4">
        <li v-for="item in listing.claims" :key="item.claimId">
          <p class="folklore-claim font-semibold">{{ item.claim }}</p>
          <p class="folklore-boundary text-sm">{{ item.boundary }}</p>
        </li>
      </ul>
      <a :href="backHref()" class="text-accent-text underline folklore-back">
        {{ listing.trackId ? 'Back to the track' : 'Go to the start' }}
      </a>
    </template>
  </section>
</template>
