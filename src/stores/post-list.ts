import { defineStore } from 'pinia';
import type { Publication } from '@/static/interfaces';
import { ref } from 'vue';
import { get_pending_publications } from '@/static/services/dbAPI';
import { Loading } from 'quasar';
import { showNotifError } from '@/components/notification/notification';

export const usePostListStore = defineStore('post-to-valid', {
  state: () => ({
    publications: ref<Publication[]>([]),
  }),

  getters: {
    get_list: (state) => state.publications,
    // is_list_validated: () comment on fait pour les lots oubliés ???
  },

  actions: {
    async fetch_publications() {
      try {
        Loading.show();
        this.publications = await get_pending_publications();
      } catch (error) {
        showNotifError('Erreur Pendant le chargement des données');
        console.error('this is an error:', error);
        this.publications = []
      } finally {
        Loading.hide();
      }
    },
    validate(edition_index: number, post_index: number) {
      if (this.publications[edition_index]?.posts[post_index] !== undefined) {
        this.publications[edition_index].posts[post_index].status = true;
      }
    },
    reject(edition_index: number, post_index: number) {
      if (this.publications[edition_index]?.posts[post_index] !== undefined) {
        this.publications[edition_index].posts[post_index].status = false;
      }
    },
  },
});
