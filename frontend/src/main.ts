import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { mountAfterAuth0 } from './auth'

const app = createApp(App)

// QUIZ-134. The plugin is installed before the mount, so no component's setup
// can run while the SDK is still loading. A checkout with no tenant, or a
// tenant that will not load, mounts anonymous rather than blank.
void mountAfterAuth0(app, '#app')
