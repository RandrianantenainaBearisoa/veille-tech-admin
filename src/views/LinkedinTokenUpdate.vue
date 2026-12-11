<!-- TokenRenewal.vue -->
<template>
  <div class="renewal">
    <h2>Renouvellement token LinkedIn</h2>

    <ol>
      <p>
        <strong> <u> Pour avoir le code à usage unique pour la requete POST </u></strong>
      </p>
      <li>
        Ouvrir ce lien dans le navigateur :
        <code
          >https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=LINKEDIN_CLIENT_ID&redirect_uri=http://localhost:8080/callback&state=foobar&scope=openid%20profile%20email%20w_member_social</code
        >
      </li>
      <li>Cliquer <strong>Autoriser</strong></li>
      <p>
        <strong>
          <u>
            Vous ête redirigé vers le callback, il y a un code dans l'url de redirection
          </u></strong
        >
      </p>
      <li>
        Copier le <code>code</code> depuis la barre d'adresse :
        <code>http://localhost:8080/callback?code=<strong>AQFxyz123abc</strong>&state=foobar</code>
      </li>
      <p>
        <strong>
          <u>
            Il faut utiliser ce code dans la requete POST dans le but d'avoir le token
          </u></strong
        >
      </p>
      <li>
        Envoyer la requête POST vers comme il faut puis recevoir la reponse , le token y est
        normallement
      </li>
    </ol>

    <p class="note">⚠️ LinkedIn n'envoie aucun rappel. À refaire tous les ~55 jours.</p>
  </div>
</template>

<style scoped>
.renewal {
  max-width: 600px;
  padding: 1rem;
  background-color: #ffffff;
  border: solid 3px #6c757d;
  border-radius: 10px;
}
ol li {
  margin-bottom: 0.75rem;
  line-height: 1.5;
}
code {
  background: #f1f3f5;
  padding: 0.15rem 0.3rem;
  border-radius: 3px;
  font-size: 0.85em;
  word-break: break-all;
}
.note {
  color: #6c757d;
  font-size: 0.9rem;
}
</style>
