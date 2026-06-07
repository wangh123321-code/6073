import './app.css';
import App from './App.svelte';
import { currentUser } from './stores/user';

currentUser.loadCurrentUser();

const app = new App({
  target: document.getElementById('app')!,
});

export default app;
