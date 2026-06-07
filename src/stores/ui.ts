import { writable } from 'svelte/store';

interface UIState {
  showPostModal: boolean;
  showLoginModal: boolean;
  showImagePreview: boolean;
  previewImages: string[];
  previewIndex: number;
  activeTab: string;
  mobileMenuOpen: boolean;
}

function createUIStore() {
  const { subscribe, set, update } = writable<UIState>({
    showPostModal: false,
    showLoginModal: false,
    showImagePreview: false,
    previewImages: [],
    previewIndex: 0,
    activeTab: 'home',
    mobileMenuOpen: false,
  });

  return {
    subscribe,
    
    openPostModal: () => update(s => ({ ...s, showPostModal: true })),
    closePostModal: () => update(s => ({ ...s, showPostModal: false })),
    
    openLoginModal: () => update(s => ({ ...s, showLoginModal: true })),
    closeLoginModal: () => update(s => ({ ...s, showLoginModal: false })),
    
    openImagePreview: (images: string[], index: number = 0) => update(s => ({
      ...s,
      showImagePreview: true,
      previewImages: images,
      previewIndex: index,
    })),
    closeImagePreview: () => update(s => ({ ...s, showImagePreview: false })),
    setPreviewIndex: (index: number) => update(s => ({ ...s, previewIndex: index })),
    
    setActiveTab: (tab: string) => update(s => ({ ...s, activeTab: tab })),
    
    toggleMobileMenu: () => update(s => ({ ...s, mobileMenuOpen: !s.mobileMenuOpen })),
    closeMobileMenu: () => update(s => ({ ...s, mobileMenuOpen: false })),
    
    reset: () => set({
      showPostModal: false,
      showLoginModal: false,
      showImagePreview: false,
      previewImages: [],
      previewIndex: 0,
      activeTab: 'home',
      mobileMenuOpen: false,
    }),
  };
}

export const uiStore = createUIStore();

export const toastStore = writable<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

let toastTimer: number | null = null;

export function showToast(message: string, type: 'success' | 'error' | 'info' = 'info') {
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastStore.set({ message, type });
  toastTimer = window.setTimeout(() => {
    toastStore.set(null);
  }, 3000);
}

export const ui = {
  ...uiStore,
  showToast,
};
