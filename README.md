# Ricette Verdiano

Un ricettario di famiglia statico per GitHub Pages, con Firebase Authentication e Cloud Firestore. Pubblica `index.html`, `style.css` e `app.js` insieme; non è necessaria una fase di compilazione.

Al primo accesso in ogni browser, inserisci l'ID del progetto Firebase esistente e la sua chiave API **web**. Abilita Email/Password e autorizza il dominio GitHub Pages in Firebase Authentication. La pagina iniziale include un esempio di regole Firestore: consentono a **qualsiasi utente autenticato nel progetto** di leggere e modificare tutte le ricette. La registrazione è abilitata; per un accesso ristretto, rimuovi il pulsante di registrazione e gestisci gli account nella console oppure configura una regola con elenco di utenti autorizzati. Non inserire mai credenziali amministrative o chiavi private.

Le ricette esistenti rimangono nel campo Firestore `payload` come JSON. I campi originali `name`, `description`, `base`, `ingredients` e `steps` restano compatibili. L'editor può aggiungere `originalLanguage`, `image` e `translations.it` / `translations.en`, contenenti nome, descrizione, ingredienti e passaggi tradotti. I campi senza traduzione usano il testo originale; nessun servizio traduce automaticamente i contenuti. Le righe tradotte di ingredienti e passaggi devono mantenere quantità, durate e ordine degli originali.

Le fotografie sono URL esterni facoltativi. Le liste della spesa si copiano negli appunti del browser; i timer funzionano mentre la pagina rimane aperta e si azzerano quando si chiude la ricetta. La lingua scelta è memorizzata nel browser.
