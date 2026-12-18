# Ricette Verdiano

Ricettario statico per GitHub Pages con Supabase Auth, Postgres e Storage. Pubblica `index.html`, `style.css`, `app.js`, `languages.js`, `manifest.json` e `icons/` insieme. Italiano è la lingua predefinita; sono disponibili anche inglese, spagnolo e russo.

## Migrazione da Firebase (da completare prima della pubblicazione)

**La migrazione non è automatica.** Conserva Firebase e il sito attuale finché il nuovo progetto non è configurato e verificato. Il file esportato dalla vecchia app contiene le ricette e i nomi degli autori, ma non le valutazioni, le fotografie di galleria o gli ID dei documenti Firestore. Questo progetto di migrazione presuppone che non ci siano valutazioni o foto da trasferire. Se ne esistono, esportale separatamente e non procedere finché non è stata preparata una migrazione appropriata.

1. Nel progetto Supabase corretto, controlla le policy esistenti e poi esegui `supabase.sql` nel SQL Editor. Lo script crea tabelle, policy RLS e il bucket pubblico `recipe-photos`; non modifica Firebase. Eseguilo una sola volta su un progetto vuoto, dopo averne verificato il contenuto. Non attivare deployment automatici verso produzione prima di averlo testato.
2. In Authentication → Providers → Email, disattiva **Confirm email** per consentire l'iscrizione senza SMTP. **Attenzione:** senza conferma chiunque può registrare l'indirizzo di un'altra persona prima del legittimo proprietario. Usare solo se il rischio è accettabile; disattivare la registrazione pubblica o configurare SMTP per maggiore sicurezza. Gli utenti esistenti dovranno creare nuovi account con una nuova password. I login Firebase precedenti non funzioneranno nel nuovo progetto.
3. L'amministratore crea per primo il proprio account nell'app di prova. Nella pagina Authentication → Users copia il suo **User UID** Supabase (è diverso dall'UID Firebase). Nel SQL Editor esegui `insert into public.recipe_admins (user_id) values ('UID-SUPABASE');` sostituendo il valore con l'UID copiato. Non usare l'email o metadati modificabili dall'utente per conferire privilegi.
4. Su un computer fidato con Node.js, genera un file SQL **privato** dalla copia JSON esportata:

   ```sh
   node prepare-import.js family-recipes-backup.json 0=fish,pasta 1=dessert > private-import.sql
   ```

   Gli indici partono da zero e le assegnazioni vanno verificate rispetto all'ordine del proprio backup. I nomi delle categorie sono `meat`, `fish`, `vegetarian`, `pasta`, `pizza`, `dessert`. Senza assegnazioni le categorie esistenti vengono conservate. Esegui il contenuto del file generato nel SQL Editor e confronta tutte le ricette con Firebase. Il file SQL contiene dati privati: **non commetterlo né pubblicarlo**. L'import è ripetibile con lo stesso file e ordine, senza sovrascrivere righe già importate.
5. Gli UID Firebase originali vengono conservati in `legacy_owner_uid`; non corrispondono agli UID Supabase. Il nome autore viene conservato quando presente; alcune vecchie ricette non lo contengono. La proprietà non viene assegnata automaticamente ai nuovi account.
6. Verifica accesso, creazione, amministrazione, divieti RLS, categorie, valutazioni e foto con account diversi. I file nel bucket pubblico sono accessibili a chiunque conosca l'URL. Verifica anche la rimozione delle proprie foto e il blocco della rimozione di una copertina; solo l'amministratore può cambiare la copertina. Eliminare una ricetta, oppure un errore di rete durante la rimozione di una foto, può lasciare file orfani nello Storage: controllare il bucket. Solo dopo il confronto dei dati e dei permessi pubblica il nuovo sito.

Per ora non sono configurate email di recupero: l'utente deve contattare l'amministratore. Un amministratore può impostare una nuova password tramite [`updateUserById`](https://supabase.com/docs/reference/javascript/auth-admin-updateuserbyid) in un ambiente fidato; **non inserire mai chiavi `secret`/`service_role` nell'app, nel repository o in chat**. Il normale recupero via email richiede una configurazione SMTP e una funzione di recupero nell'app.

## Modifica delle proprie ricette

Per abilitare la modifica delle proprie ricette in un progetto Supabase già configurato, esegui `supabase-owner-edit.sql` nel SQL Editor dopo averlo verificato. L'amministratore può modificare o eliminare tutte le ricette e cambiarne le copertine; gli altri utenti possono modificare solo le proprie ricette, senza cambiare autore o copertina.

Le ricette importate da Firebase possono avere `owner_uid` vuoto e quindi restano modificabili solo dall'amministratore. Se necessario, identifica con certezza la ricetta e l'UID Supabase del suo autore in Authentication → Users, poi assegna la proprietà dal SQL Editor:

```sql
update public.recipes set owner_uid = 'UID-SUPABASE'
where id = 'ID-RICETTA' and owner_uid is null;
```

Non assegnare proprietà basandoti soltanto sul nome visualizzato; verifica l'identità e la ricetta prima di eseguire l'aggiornamento.

## Uso

Gli ingredienti e i passaggi si aggiungono e riordinano nell'editor. Lasciare vuota la quantità per «sale q.b.»; i valori numerici si adattano alle porzioni. Per le traduzioni degli ingredienti usare una riga `quantità | unità | nome`, e per i passaggi `minuti | istruzione`; lasciare vuota la sezione per usare l'originale. I timer funzionano mentre la pagina rimane aperta. La timeline conta a ritroso dall'ora del servizio.

Nell'editor si possono aggiungere più fotografie a ciascun passaggio; le immagini seguono il passaggio quando viene riordinato e sono visibili in tutte le lingue. Sono accettati JPEG, PNG e WebP fino a 5 MiB ciascuno. I file vengono caricati al salvataggio. L'autore e l'amministratore possono modificare i passaggi. Per un progetto Supabase già configurato, **prima di usare questa funzione**, eseguire `supabase-step-photos.sql` nel SQL Editor: estende la protezione dei file alle fotografie usate nei passaggi. Le ricette precedenti restano compatibili. Rimuovere una fotografia dal passaggio non elimina il file dal bucket, perché potrebbe essere usato altrove; l'amministratore può eliminare manualmente i file non più utilizzati dopo averne verificato i riferimenti. In caso di errore durante il salvataggio, l'app segnala se non riesce a cancellare i nuovi caricamenti.

Il menu delle categorie filtra le ricette insieme alla ricerca. Nell'editor si possono selezionare più categorie per la stessa ricetta. Le ricette senza categorie rimangono in «Tutte» e «Senza categoria».

Le nuove ricette vengono tradotte automaticamente nelle altre tre lingue da [MyMemory](https://mymemory.translated.net/doc/spec.php), salvo disattivazione nell'editor. Il testo viene inviato al servizio di terze parti; non inviare contenuti riservati. Il servizio gratuito ha limiti e può non essere disponibile. Le traduzioni automatiche possono contenere errori: verificarle prima di cucinare. Se la traduzione fallisce, riprovare oppure disattivarla per salvare il testo originale. Le traduzioni si possono correggere scegliendo la lingua nell'editor. Modificando l'originale, una traduzione automatica non più aggiornata viene conservata ma sostituita nella visualizzazione dal testo originale, con un avviso, finché non viene corretta manualmente. Le ricette precedenti non vengono tradotte automaticamente.

Il progetto conserva il manifest e le icone esistenti. Non include un service worker, quindi non promette funzionamento offline.
