# Ricette Verdiano

Ricettario statico per GitHub Pages. Pubblica `index.html`, `style.css`, `app.js`, `manifest.json` e `icons/` insieme. Firebase Authentication e Cloud Firestore rimangono nel progetto esistente; non eseguire migrazioni né cancellare dati. Il login resta memorizzato nel browser. Italiano è la lingua predefinita.

## Ricette e autorizzazioni

Le ricette continuano a usare `recipes/{id}` con `payload` JSON, `ownerUid` e `ownerName`. Gli ingredienti restano array `[quantità, unità, nome]` (la quantità può essere `null`); i passaggi restano `[minuti, istruzione]`. Le traduzioni facoltative mantengono lo stesso ordine e le stesse quantità/durate. Gli URL delle vecchie copertine non vengono modificati. Le ricette più vecchie senza nome autore non hanno un nome da mostrare.

Valutazioni e foto sono rispettivamente in `recipes/{id}/ratings/{uid}` e `recipes/{id}/photos/{id}`. Le valutazioni vengono lette dal server quando si apre la ricetta: non si aggiorna automaticamente una schermata già aperta su un altro dispositivo. La cancellazione di una ricetta non cancella automaticamente le sottocollezioni o i file ospitati.

**Prima di distribuire l'interfaccia**, verificare e pubblicare manualmente `firestore.rules` nella console Firestore. Questo file sostituisce le regole del database: confrontarlo prima con eventuali regole di altre applicazioni, conservarne una copia e testarlo nell'emulatore. Il solo amministratore `qNDKaacEopQZOmTAN8JxoWH0wye2` può modificare o eliminare ricette; tutti gli utenti autenticati possono crearle. Le regole proteggono inoltre valutazioni e metadati delle foto. Non sono state pubblicate automaticamente.

## Fotografie: configurazione facoltativa

Senza configurazione, anteprime e scelta file funzionano ma il caricamento mostra un messaggio esplicito. Un'opzione senza server sempre attivo è [Supabase Storage con autenticazione Firebase](https://supabase.com/docs/guides/auth/third-party/firebase-auth). Verificare [limiti e condizioni del piano gratuito](https://supabase.com/pricing) prima di attivarlo; non passare a un piano a pagamento senza consenso. I file in un bucket pubblico sono accessibili a chiunque conosca l'URL: non caricare immagini private.

1. Creare un progetto Supabase sul piano gratuito. In Authentication, Third-Party Auth, registrare il progetto Firebase `ricette-verdiano` come da documentazione Supabase. Non registrare progetti Firebase non affidabili.
2. Creare il bucket **pubblico** `recipe-photos`, limitando i tipi a `image/jpeg`, `image/png`, `image/webp` e la dimensione a 5 MiB. Il bucket pubblico consente solo la lettura pubblica; scrittura e cancellazione richiedono le policy seguenti.
3. Eseguire nel SQL Editor del progetto Supabase queste policy. Controllare ed eliminare eventuali policy preesistenti più permissive sul bucket: le policy permissive PostgreSQL si combinano con OR. Non applicare queste policy ad altri bucket.

```sql
create policy "recipe photo uploads"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'recipe-photos'
  and (storage.foldername(name))[1] = (auth.jwt() ->> 'sub')
  and array_length(storage.foldername(name), 1) = 1
);

create policy "recipe photo admin deletion"
on storage.objects for delete to authenticated
using (
  bucket_id = 'recipe-photos'
  and (auth.jwt() ->> 'sub') = 'qNDKaacEopQZOmTAN8JxoWH0wye2'
);
```

Non aggiungere policy di update o cancellazione per gli altri utenti. L'app non usa chiavi di servizio o upload anonimi. **Limite importante:** un utente può rimuovere dalla galleria i propri metadati, ma il file pubblico resta nel bucket; solo l'amministratore può eliminarlo dal dashboard. Questa restrizione evita che un utente cancelli il file usato come copertina ufficiale, ma non costituisce cancellazione definitiva. Per la rimozione definitiva, chiedere all'amministratore di rimuovere l'oggetto dopo aver verificato che non sia una copertina. Anche upload interrotti o ricette eliminate possono lasciare file orfani: controllare il bucket periodicamente.

4. Supabase richiede il custom claim Firebase `role: "authenticated"` per ogni utente che carica foto. Un amministratore deve assegnarlo **anche agli account esistenti e a ogni nuovo account**, preservando gli altri custom claim, tramite Firebase Admin SDK in un ambiente fidato; fare rinnovare il token disconnettendo e ricollegando l'utente. Esempio concettuale: leggere `user.customClaims`, poi chiamare `setCustomUserClaims(uid, {...user.customClaims, role: 'authenticated'})`. Le credenziali Admin SDK non vanno mai nel repository o nel browser. Consultare la documentazione Supabase per la procedura completa. Senza questo passaggio gli upload vengono rifiutati.
5. In `app.js`, impostare `PHOTO_STORAGE.url` all'URL HTTPS del progetto Supabase senza slash finale e `PHOTO_STORAGE.anonKey` alla chiave pubblica anon/publishable compatibile con le API Storage. Lasciare `bucket` invariato. In `firestore.rules`, sostituire `https://YOUR_PROJECT.supabase.co` con lo **stesso URL**, poi pubblicare le regole solo dopo averle verificate. Non inserire mai la `service_role` key. Le chiavi pubbliche non sostituiscono le policy RLS.
6. Verificare con due account distinti che ognuno possa caricare solo nel proprio percorso, che non possa sovrascrivere o cancellare oggetti e che solo l'amministratore possa eliminare file. Verificare anche le regole Firestore prima dell'uso reale. La foto scelta durante la creazione diventa la copertina; successivamente solo l'amministratore può cambiare il campo copertina. Le foto di galleria non modificano la ricetta.

## Uso

Gli ingredienti e i passaggi si aggiungono e riordinano nell'editor. Lasciare vuota la quantità per «sale q.b.»; i valori numerici si adattano alle porzioni. Per le traduzioni degli ingredienti usare una riga `quantità | unità | nome`, e per i passaggi `minuti | istruzione`; lasciare vuota la sezione per usare l'originale. I timer funzionano mentre la pagina rimane aperta. La timeline conta a ritroso dall'ora del servizio.

Il menu delle categorie filtra le ricette insieme alla ricerca. Nell'editor si possono selezionare più categorie per la stessa ricetta. Le ricette esistenti senza categorie rimangono in «Tutte» e «Senza categoria»; l'amministratore può assegnare loro le categorie modificandole. Le categorie sono salvate nel `payload` della ricetta, senza migrazioni.

Il progetto conserva il manifest e le icone esistenti. Non include un service worker, quindi non promette funzionamento offline. Per l'installazione usare un'origine HTTPS e le opzioni del browser; su iOS usare «Aggiungi alla schermata Home».
