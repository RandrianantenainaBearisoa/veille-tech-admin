import { defineStore } from 'pinia';

export const useLinkedinTokenUpdateModalStore = defineStore('linkedin-token-update-modal', {
  state: () => ({
    is_modal_shown: false,
  }),

  actions: {
    show() {
      this.is_modal_shown = true;
    },
    hide() {
      this.is_modal_shown = false;
    },
  },
});
