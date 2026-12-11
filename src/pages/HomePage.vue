<template>
  <q-page class="flex flex-center bg-grey-2 q-pa-md">
    <div class="text-center" style="max-width: 480px">
      <q-icon name="auto_awesome" size="56px" color="primary" class="q-mb-md" />

      <div class="text-h4 text-weight-bold text-dark q-mb-sm">Veille Tech Admin</div>

      <p class="text-body1 text-grey-7 q-mb-lg">
        Espace de contrôle et de validation de ton pipeline de veille automatisé.
      </p>

      <q-btn
        unelevated
        color="primary"
        size="md"
        icon-right="arrow_forward"
        label="Accéder à la validation"
        to="/validation"
      />
    </div>
  </q-page>
</template>

<script setup lang="ts">
// Page d'accueil statique
</script>
