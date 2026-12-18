(() => {
 'use strict';

 const SUPABASE = {url:'https://kphdhujezaexqkmzgkmq.supabase.co', key:'sb_publishable_b02fFcX7iUwL5matV-B0uA_777QHYY_', bucket:'recipe-photos'};
 const PHOTO_STORAGE = {url:SUPABASE.url, anonKey:SUPABASE.key, bucket:SUPABASE.bucket};

 const $ = id => document.getElementById(id);
 const translations = {
 it: {
 languageLabel:'Lingua', brandSubtitle:'IL NOSTRO RICETTARIO DI FAMIGLIA', signOut:'Esci', welcomeEyebrow:'BUON CIBO, BEI MOMENTI', welcomeTitle:'Le ricette più belle<br>sono <em>quelle condivise.</em>', welcomeDescription:'Un posto speciale per custodire i sapori di famiglia, organizzare la tavola e cucinare insieme.', getStarted:'Cominciamo ↗', welcomeNote:'Fatto per le ricette che sanno di casa', heroImageAlt:'Una tavola italiana apparecchiata', heroOverline:'LA CUCINA DI FAMIGLIA', heroCaption:'Un pizzico d’amore, sempre.',
 setupEyebrow:'PER INIZIARE', setupTitle:'Connetti Firebase', setupIntro:'Configurazione iniziale a cura del proprietario. La famiglia avrà bisogno solo del sito e del proprio accesso.', projectLabel:'ID progetto Firebase', keyLabel:'Chiave API web Firebase', saveConnection:'Salva connessione', setupGuide:'Configurazione Firebase e regole di sicurezza', setupStep1:'Crea un progetto nella <a href="https://console.firebase.google.com/" target="_blank" rel="noopener">Firebase Console</a>, registra un’app web e copia <strong>projectId</strong> e <strong>apiKey</strong>.', setupStep2:'In Authentication → Sign-in method, abilita Email/Password.', setupStep3:'Crea un database Cloud Firestore e pubblica le regole di sicurezza.', setupStep4:'Tutti gli utenti registrati possono aggiungere ricette; solo l’amministratore può modificarle o eliminarle.', setupStep5:'La connessione Firebase è configurata direttamente in app.js.', securityNote:'Le regole Firestore limitano modifiche ed eliminazioni all’amministratore.',
 authEyebrow:'BENTORNATI A CASA', authTitle:'La cucina di famiglia ti aspetta.', authIntro:'Accedi per ritrovare le vostre ricette preferite.', email:'Email', password:'Password', signIn:'Accedi', createAccount:'Crea account', authNote:'Per creare un account inserisci anche il tuo nome: comparirà sulle ricette che aggiungi.', displayName:'Il tuo nome (solo per nuovi account)',
 collectionEyebrow:'IL NOSTRO RICETTARIO', collectionTitle:'A tavola, <em>insieme.</em>', collectionIntro:'Le ricette di famiglia, tutti i ricordi e tanti nuovi piatti da condividere.', addRecipe:'Aggiungi ricetta', browseEyebrow:'DA CUCINARE CON AMORE', allRecipes:'Tutte le ricette', searchPlaceholder:'Cerca una ricetta...', searchLabel:'Cerca ricette', addStarter:'Ricetta di esempio', export:'Esporta', recipeEyebrow:'DALLA NOSTRA CUCINA', edit:'Modifica', delete:'Elimina', close:'Chiudi', people:'Persone', servingTime:'Ora del servizio', shoppingEyebrow:'TUTTO IL NECESSARIO', ingredients:'Ingredienti', copyList:'Copia lista della spesa', cookingEyebrow:'PASSO DOPO PASSO', timeline:'In cucina', timelineHelp:'Gli orari sono calcolati a ritroso dal servizio. Le durate sono indicative: prevedi tempo extra per preparazione e imprevisti.',
 editorEyebrow:'DAL TUO RICETTARIO', editorIntro:'Conserva una ricetta da condividere con tutta la famiglia.', originalLanguage:'Lingua originale', baseServings:'Porzioni della ricetta', recipeName:'Nome della ricetta', description:'Descrizione', imageUrl:'URL della fotografia (facoltativo)', ingredientsFormat:'Ingredienti (uno per riga: quantità | unità | ingrediente)', ingredientsPlaceholder:'600 | g | Spaghettoni\n5 | spicchi | Aglio', stepsFormat:'Preparazione (un passaggio per riga: minuti | istruzione)', stepsPlaceholder:'10 | Prepara gli ingredienti\n15 | Cuoci la pasta', translationHelp:'Facoltativo. Lascia vuoti i campi senza traduzione: verrà mostrato il testo originale. Per ingredienti e passaggi usa lo stesso formato sopra.', translatedName:'Nome tradotto', translatedDesc:'Descrizione tradotta', translatedIngredients:'Ingredienti tradotti', translatedSteps:'Preparazione tradotta', saveRecipe:'Salva ricetta', cancel:'Annulla', footer:'Fatto con amore, da condividere a tavola.', footerTag:'RICETTE VERDIANO · FATTO CON AMORE',
 translationTo:'Traduzione in {language} (facoltativa)', italian:'italiano', english:'inglese', editRecipe:'Modifica ricetta', newRecipe:'Aggiungi ricetta', servings:'{count} porzioni', addedBy:'Aggiunta da {name}', noRecipes:'Nessuna ricetta ancora. Aggiungi la prima ricetta!', noResults:'Nessuna ricetta trovata. Prova un’altra ricerca.', cardEyebrow:'RICETTA DI FAMIGLIA', estimated:'Inizio previsto: {start} · Servizio: {end}', timerStart:'Avvia timer', timerStop:'Ferma', timerFinished:'Timer terminato: {step}', signedIn:'Accesso effettuato', signedOut:'Disconnessione effettuata', connectionSaved:'Connessione salvata.', saved:'Ricetta salvata', deleted:'Ricetta eliminata', copied:'Lista della spesa copiata', starterLoaded:'Ricetta di esempio caricata. Salvala per condividerla.', deleteConfirm:'Eliminare questa ricetta per tutti?', loadError:'Impossibile caricare le ricette: {error}', genericError:'Errore: {error}', invalidConfig:'Configurazione Firebase non valida in app.js: controlla ID progetto e chiave API.', configureFirst:'Configura prima Firebase in app.js.', invalidLogin:'Inserisci un’email e una password di almeno 6 caratteri.', nameRequired:'Inserisci il tuo nome per creare un account.', signInRequired:'Effettua l’accesso.', sessionExpired:'Sessione scaduta. Accedi di nuovo.', reloginNeeded:'Aggiornamento: accedi di nuovo una volta.', notAllowed:'Solo l’amministratore può modificare o eliminare le ricette.', invalidRecipe:'Inserisci un nome e un numero di porzioni intero tra 1 e 100.', missingLines:'Aggiungi almeno un ingrediente e un passaggio.', invalidLine:'Riga {line} non valida: usa il formato richiesto con |.', invalidNumber:'Quantità o durata non valida alla riga {line}.', missingDescription:'Descrizione mancante alla riga {line}.', translationMismatch:'Le traduzioni di ingredienti e passaggi devono avere lo stesso numero di righe e le stesse quantità o durate degli originali.', invalidImage:'Inserisci un URL della fotografia che inizi con http:// o https://.', unknownError:'Si è verificato un errore imprevisto.', networkError:'Impossibile contattare il servizio. Controlla la connessione.', firebaseError:'Errore del servizio ({code}).', authInvalid:'Email o password non corretti.', emailExists:'Questa email è già registrata.', weakPassword:'La password è troppo debole.', invalidEmail:'L’indirizzo email non è valido.', permissionDenied:'Non hai il permesso di eseguire questa operazione.', tooMany:'Troppi tentativi. Riprova più tardi.', clipboardError:'Impossibile copiare la lista. Verifica i permessi del browser.'
 },
 en: {
 languageLabel:'Language', brandSubtitle:'OUR FAMILY RECIPE BOOK', signOut:'Sign out', welcomeEyebrow:'GOOD FOOD, GOOD MOMENTS', welcomeTitle:'The best recipes<br>are <em>shared together.</em>', welcomeDescription:'A special place to keep family flavours, plan your table and cook together.', getStarted:'Let’s begin ↗', welcomeNote:'Made for recipes that taste like home', heroImageAlt:'An Italian table set for a meal', heroOverline:'THE FAMILY KITCHEN', heroCaption:'A little love, always.',
 setupEyebrow:'GETTING STARTED', setupTitle:'Connect Firebase', setupIntro:'One-time setup by the owner. Your family only needs the website and their own login.', projectLabel:'Firebase project ID', keyLabel:'Firebase web API key', saveConnection:'Save connection', setupGuide:'Firebase setup and security rules', setupStep1:'Create a project in the <a href="https://console.firebase.google.com/" target="_blank" rel="noopener">Firebase Console</a>, register a web app and copy its <strong>projectId</strong> and <strong>apiKey</strong>.', setupStep2:'Enable Email/Password under Authentication → Sign-in method.', setupStep3:'Create a Cloud Firestore database and publish the security rules.', setupStep4:'All registered users can add recipes; only the administrator can edit or delete them.', setupStep5:'The Firebase connection is set directly in app.js.', securityNote:'Firestore rules restrict editing and deleting to the administrator.',
 authEyebrow:'WELCOME HOME', authTitle:'The family kitchen awaits.', authIntro:'Sign in to find your favourite recipes.', email:'Email', password:'Password', signIn:'Sign in', createAccount:'Create account', authNote:'To create an account, also enter your name: it will appear on the recipes you add.', displayName:'Your name (new accounts only)',
 collectionEyebrow:'OUR RECIPE BOOK', collectionTitle:'At the table, <em>together.</em>', collectionIntro:'Family recipes, treasured memories and new dishes to share.', addRecipe:'Add recipe', browseEyebrow:'MADE WITH LOVE', allRecipes:'All recipes', searchPlaceholder:'Find a recipe...', searchLabel:'Search recipes', addStarter:'Example recipe', export:'Export', recipeEyebrow:'FROM OUR KITCHEN', edit:'Edit', delete:'Delete', close:'Close', people:'People', servingTime:'Serving time', shoppingEyebrow:'EVERYTHING YOU NEED', ingredients:'Ingredients', copyList:'Copy shopping list', cookingEyebrow:'STEP BY STEP', timeline:'In the kitchen', timelineHelp:'Times are calculated backwards from serving time. Durations are estimates; allow extra time for preparation and delays.',
 editorEyebrow:'FROM YOUR RECIPE BOOK', editorIntro:'Save a recipe to share with the whole family.', originalLanguage:'Original language', baseServings:'Recipe servings', recipeName:'Recipe name', description:'Description', imageUrl:'Photo URL (optional)', ingredientsFormat:'Ingredients (one per line: quantity | unit | ingredient)', ingredientsPlaceholder:'600 | g | Spaghettoni\n5 | cloves | Garlic', stepsFormat:'Preparation (one step per line: minutes | instruction)', stepsPlaceholder:'10 | Prepare the ingredients\n15 | Cook the pasta', translationHelp:'Optional. Leave untranslated fields blank to show the original text. Use the same format above for ingredients and steps.', translatedName:'Translated name', translatedDesc:'Translated description', translatedIngredients:'Translated ingredients', translatedSteps:'Translated preparation', saveRecipe:'Save recipe', cancel:'Cancel', footer:'Made with love, to share at the table.', footerTag:'RICETTE VERDIANO · MADE WITH LOVE',
 translationTo:'{language} translation (optional)', italian:'Italian', english:'English', editRecipe:'Edit recipe', newRecipe:'Add recipe', servings:'{count} servings', addedBy:'Added by {name}', noRecipes:'No recipes yet. Add your first recipe!', noResults:'No recipes found. Try another search.', cardEyebrow:'FAMILY RECIPE', estimated:'Estimated start: {start} · Serve: {end}', timerStart:'Start timer', timerStop:'Stop', timerFinished:'Timer finished: {step}', signedIn:'Signed in', signedOut:'Signed out', connectionSaved:'Connection saved.', saved:'Recipe saved', deleted:'Recipe deleted', copied:'Shopping list copied', starterLoaded:'Example recipe loaded. Save it to share it.', deleteConfirm:'Delete this recipe for everyone?', loadError:'Cannot load recipes: {error}', genericError:'Error: {error}', invalidConfig:'Invalid Firebase configuration in app.js: check the project ID and API key.', configureFirst:'Configure Firebase in app.js first.', invalidLogin:'Enter an email and a password of at least 6 characters.', nameRequired:'Enter your name to create an account.', signInRequired:'Please sign in.', sessionExpired:'Session expired. Sign in again.', reloginNeeded:'Update: please sign in again once.', notAllowed:'Only the administrator can edit or delete recipes.', invalidRecipe:'Enter a name and a whole number of servings between 1 and 100.', missingLines:'Add at least one ingredient and step.', invalidLine:'Invalid line {line}: use the requested format with | separators.', invalidNumber:'Invalid quantity or duration on line {line}.', missingDescription:'Missing description on line {line}.', translationMismatch:'Translated ingredients and steps must have the same number of lines and the same quantities or durations as the originals.', invalidImage:'Enter a photo URL starting with http:// or https://.', unknownError:'An unexpected error occurred.', networkError:'Unable to reach the service. Check your connection.', firebaseError:'Service error ({code}).', authInvalid:'Incorrect email or password.', emailExists:'This email is already registered.', weakPassword:'The password is too weak.', invalidEmail:'The email address is invalid.', permissionDenied:'You do not have permission to perform this action.', tooMany:'Too many attempts. Try again later.', clipboardError:'Could not copy the list. Check your browser permissions.'
 }
 };
 Object.assign(translations.it, {
 editNotAllowed:'Puoi modificare solo le tue ricette.',coverAdminOnly:'Solo l’amministratore può cambiare la copertina dopo la creazione.',
 stepPhotos:'Fotografie del passaggio',stepPhotosHelp:'Puoi selezionare più immagini (JPEG, PNG o WebP, massimo 5 MB ciascuna).',stepPhotoRemove:'Rimuovi fotografia',stepPhotoConfirm:'Rimuovere questa fotografia dal passaggio?',stepPhotoAlt:'Fotografia del passaggio {count}',stepPhotoUploading:'Caricamento fotografie dei passaggi…',stepPhotoCleanup:'Impossibile eliminare alcune fotografie caricate dallo spazio di archiviazione: {error}',
 autoTranslate:'Traduci automaticamente nelle altre lingue',translationDisclosure:'Il testo della ricetta sarà inviato a MyMemory per la traduzione. Le traduzioni automatiche possono contenere errori.',translationWorking:'Traduzione della ricetta in corso…',translationFailed:'Impossibile tradurre la ricetta: {error}. Riprova oppure disattiva la traduzione automatica per salvare l’originale.',draftChanged:'La ricetta è cambiata durante la traduzione. Salvala di nuovo.',translationTarget:'Lingua della traduzione',translationOutdated:'Alcune traduzioni automatiche non sono aggiornate. Viene mostrato il testo originale: verifica il contenuto prima di cucinare.',spanish:'spagnolo',russian:'russo',confirmationRequired:'La conferma email è abilitata. Contatta l’amministratore.',authNote:'La registrazione non verifica l’email. Per reimpostare la password contatta l’amministratore.',
 categoryMenuLabel:'Categorie delle ricette', categoryAll:'Tutte', categoryMeat:'Carne', categoryFish:'Pesce', categoryVegetarian:'Vegetariano', categoryPasta:'Pasta', categoryPizza:'Pizza', categoryDessert:'Dolci', categoryFit:'Fit', categoryUncategorized:'Senza categoria', categoryEditor:'Categorie', categoryHelp:'Seleziona tutte le categorie adatte alla ricetta.', categoryEmpty:'Nessuna ricetta in questa categoria.', categorySearchEmpty:'Nessuna ricetta trovata in questa categoria.',
 ratingsTitle:'Le vostre valutazioni', yourRating:'La tua valutazione', ratingSummary:'{average}/5 · {count} valutazioni', noRatings:'Ancora nessuna valutazione', rateStar:'{count} stelle', deleteRating:'Elimina valutazione', deleteRatingConfirm:'Eliminare questa valutazione?',
 photosTitle:'Le vostre fotografie', photosHelp:'Condividi un momento dalla tua cucina.', choosePhotos:'Scegli fotografie', takePhoto:'Scatta una fotografia', uploadPhotos:'Carica fotografie', photoNotConfigured:'Il caricamento delle foto non è ancora configurato. Consulta il README.', photoLoading:'Caricamento…', photoUploaded:'Fotografie caricate.', photoDelete:'Elimina fotografia', photoDeleteConfirm:'Eliminare questa fotografia? La copertina deve essere cambiata prima.', photoCover:'Imposta come copertina', photoCoverConfirm:'Cambiare la copertina della ricetta?', photoInvalid:'Scegli immagini JPEG, PNG o WebP fino a 5 MB.', photoSelect:'Scegli almeno una fotografia.', photoBy:'Foto di {name}', photoError:'Impossibile caricare le fotografie: {error}',
 addIngredient:'+ Aggiungi ingrediente', addStep:'+ Aggiungi passaggio', quantity:'Quantità', unit:'Unità', ingredient:'Ingrediente', instruction:'Istruzione', duration:'Minuti', moveUp:'Sposta su', moveDown:'Sposta giù', remove:'Rimuovi', stepNumber:'Passaggio {count}', noUnit:'Nessuna unità', translationHelp:'Facoltativo. Per ingredienti e passaggi tradotti usa una riga per ciascun elemento, con quantità e durate uguali agli originali.',
 coverFile:'Oppure scegli una fotografia di copertina', coverFailed:'Ricetta creata, ma la fotografia non è stata aggiunta: {error}', securityNote:'Consulta il file firestore.rules prima di pubblicare le regole nella console Firebase.'
 });
 Object.assign(translations.en, {
 editNotAllowed:'You can only edit your own recipes.',coverAdminOnly:'Only the administrator can change the cover after creation.',
 stepPhotos:'Step photographs',stepPhotosHelp:'Choose multiple images (JPEG, PNG or WebP, up to 5 MB each).',stepPhotoRemove:'Remove photo',stepPhotoConfirm:'Remove this photo from the step?',stepPhotoAlt:'Photograph for step {count}',stepPhotoUploading:'Uploading step photographs…',stepPhotoCleanup:'Some uploaded photographs could not be deleted from storage: {error}',
 autoTranslate:'Automatically translate into the other languages',translationDisclosure:'Recipe text will be sent to MyMemory for translation. Machine translations may contain errors.',translationWorking:'Translating the recipe…',translationFailed:'Could not translate the recipe: {error}. Retry or turn off automatic translation to save the original.',draftChanged:'The recipe changed during translation. Please save it again.',translationTarget:'Translation language',translationOutdated:'Some automatic translations are out of date. The original text is shown: check the content before cooking.',spanish:'Spanish',russian:'Russian',confirmationRequired:'Email confirmation is enabled. Contact the administrator.',authNote:'Sign-up does not verify email addresses. Contact the administrator to reset your password.',
 categoryMenuLabel:'Recipe categories', categoryAll:'All', categoryMeat:'Meat', categoryFish:'Fish', categoryVegetarian:'Vegetarian', categoryPasta:'Pasta', categoryPizza:'Pizza', categoryDessert:'Dessert', categoryFit:'Fit', categoryUncategorized:'Uncategorized', categoryEditor:'Categories', categoryHelp:'Select all categories that fit this recipe.', categoryEmpty:'No recipes in this category yet.', categorySearchEmpty:'No recipes found in this category.',
 ratingsTitle:'Community ratings', yourRating:'Your rating', ratingSummary:'{average}/5 · {count} ratings', noRatings:'No ratings yet', rateStar:'{count} stars', deleteRating:'Delete rating', deleteRatingConfirm:'Delete this rating?',
 photosTitle:'Community photographs', photosHelp:'Share a moment from your kitchen.', choosePhotos:'Choose photos', takePhoto:'Take a photo', uploadPhotos:'Upload photos', photoNotConfigured:'Photo uploads are not configured yet. See the README.', photoLoading:'Uploading…', photoUploaded:'Photos uploaded.', photoDelete:'Delete photo', photoDeleteConfirm:'Delete this photo? A cover must be changed first.', photoCover:'Set as cover', photoCoverConfirm:'Change the recipe cover?', photoInvalid:'Choose JPEG, PNG or WebP images up to 5 MB.', photoSelect:'Choose at least one photo.', photoBy:'Photo by {name}', photoError:'Could not upload photos: {error}',
 addIngredient:'+ Add ingredient', addStep:'+ Add step', quantity:'Quantity', unit:'Unit', ingredient:'Ingredient', instruction:'Instruction', duration:'Minutes', moveUp:'Move up', moveDown:'Move down', remove:'Remove', stepNumber:'Step {count}', noUnit:'No unit', translationHelp:'Optional. Use one line per translated ingredient or step, with the same quantities and durations as the originals.',
 coverFile:'Or choose a cover photograph', coverFailed:'Recipe created, but the photo was not added: {error}', securityNote:'See firestore.rules before publishing rules in the Firebase console.'
 });
 Object.assign(translations, EXTRA_LANGUAGES);
 const supportedLanguages=['it','en','es','ru'];
 let language = supportedLanguages.includes(localStorage.getItem('recipeLanguage')) ? localStorage.getItem('recipeLanguage') : 'it';
 const t = (key, params = {}) => (translations[language][key] || key).replace(/\{(\w+)\}/g, (_, name) => params[name] ?? '');
 const show = (id, yes) => { const el = $(id); if (el) el.classList.toggle('hidden', !yes); };
 let status = null;
 function message(key, params = {}) { status = {key, params}; $('status').textContent = t(key, params); show('status', true); }

 // --- Inject "your name" field into the sign-in form (no index.html change needed)
 (function addNameField() {
 const pw = $('password'); if (!pw || $('displayName')) return;
 const wrap = document.createElement('div');
 const label = document.createElement('label'); label.htmlFor = 'displayName'; label.dataset.i18n = 'displayName';
 const input = document.createElement('input'); input.id = 'displayName'; input.autocomplete = 'name'; input.maxLength = 40;
 wrap.append(label, input);
 pw.closest('div').after(wrap);
 })();
 // --- Author line in recipe detail
 (function addAuthorLine() {
 const d = $('description'); if (!d || $('author')) return;
 const p = document.createElement('p'); p.id = 'author'; p.className = 'small muted'; d.after(p);
 })();

 let session = null, recipes = [], selected = null, editing = null, admin = false;
 const categoryKeys = {meat:'categoryMeat',fish:'categoryFish',vegetarian:'categoryVegetarian',pasta:'categoryPasta',pizza:'categoryPizza',dessert:'categoryDessert',fit:'categoryFit'};
 let activeCategory = 'all';
 let checkedSteps = new Set(), timers = new Map(), editorVersion = 0, editorRevision = 0;
 let ratings = [], photos = [], photoFiles = [], previewUrls = [], coverPreviewUrl = '', communityVersion = 0;
 const isAdmin = () => !!session && admin;
 const canEdit = recipe => !!session && !!recipe && (isAdmin() || recipe.ownerUid === session.uid);

 function localize() {
 document.documentElement.lang = language;
 document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
 document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
 document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
 document.querySelectorAll('[data-i18n-aria-label]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel)); });
 $('langIt').setAttribute('aria-pressed', String(language === 'it'));
 $('langEn').setAttribute('aria-pressed', String(language === 'en'));
 $('langEs').setAttribute('aria-pressed', String(language === 'es'));
 $('langRu').setAttribute('aria-pressed', String(language === 'ru'));
 if (status) $('status').textContent = t(status.key, status.params);
 $('editorHeading').textContent = t(editing ? 'editRecipe' : 'newRecipe');
 updateTranslationHeading();
 renderCards();
 if (selected) renderDetail();
 renderEditorRows();
 renderCommunity();
 }

 // Session kept in localStorage so users stay signed in.
 const SESSION_KEY = 'supabaseRecipeSession';
 const saveSession = () => localStorage.setItem(SESSION_KEY, JSON.stringify(session));
 const clearSession = () => { localStorage.removeItem(SESSION_KEY); sessionStorage.removeItem(SESSION_KEY); };
 localStorage.removeItem('recipeConfig');
 try { session = JSON.parse(localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY) || 'null'); } catch { session = null; }
 sessionStorage.removeItem(SESSION_KEY);
 let needRelogin = false;
 if (session && !session.uid) { session = null; clearSession(); needRelogin = true; } // old sessions had no UID
 if (session) saveSession();

 const seed = {name:'Spaghettoni con bisque di gamberi, vongole e pomodorini',description:'Italian seafood pasta with concentrated prawn-shell stock, clams and datterini. No cream.',base:5,ingredients:[[600,'g','Spaghettoni'],[550,'g','Whole prawns, heads on'],[450,'g','Shrimp meat'],[1,'kg','Live vongole'],[400,'g','Datterini tomatoes'],[5,'cloves','Garlic'],[250,'ml','Dry white wine'],[100,'ml','Extra virgin olive oil'],[1,'bunch','Parsley'],[1,'','Fresh chilli']],steps:[[15,'Peel prawns and shrimp; reserve heads and shells. Refrigerate the meat.'],[5,'Prepare garlic, parsley stems, tomatoes, wine and water.'],[8,'Toast shells and heads with garlic and olive oil, crushing heads.'],[5,'Deglaze with white wine; add a few tomatoes.'],[25,'Add about 800 ml water and gently simmer the shell stock.'],[7,'Strain through a fine sieve, pressing solids.'],[15,'Reduce stock to roughly 400–500 ml; do not salt yet.'],[10,'Cook cleaned vongole with garlic and wine, removing as they open. Discard unopened clams.'],[10,'Filter clam liquor; remove most clam meat from shells.'],[10,'Cook remaining datterini with garlic, chilli and olive oil.'],[5,'Add bisque and clam liquor gradually, tasting for salt.'],[10,'Prepare serving dishes and pasta station.'],[8,'Bring pasta water to a boil; reheat sauce.'],[10,'Boil pasta until about three minutes short of al dente (adjust to package).'],[3,'Finish pasta in sauce with raw shrimp and enough pasta water; cook shrimp fully.'],[2,'Add cooked clams, emulsify with olive oil and parsley, and plate immediately.']],originalLanguage:'en'};
 function init() {
 show('auth', !session); show('app', !!session);
 show('welcome', !session); show('logout', !!session);
 $('identity').textContent = session ? (session.name || session.email) + (isAdmin() ? ' ★' : '') : '';
 if (session) run(async()=>{const uid=session.uid, result=await api('rpc/is_recipe_admin',{method:'POST',body:'{}'});if(!session || session.uid!==uid)return;admin=result===true;$('identity').textContent=(session.name || session.email)+(admin?' ★':'');await loadRecipes();});
 }
 function serviceError(data) {
 const code = String(data?.error_code || data?.code || data?.error?.message || data?.error || '').split(' : ')[0];
 const map = {INVALID_LOGIN_CREDENTIALS:'authInvalid', INVALID_PASSWORD:'authInvalid', EMAIL_NOT_FOUND:'authInvalid', EMAIL_EXISTS:'emailExists', WEAK_PASSWORD:'weakPassword', INVALID_EMAIL:'invalidEmail', PERMISSION_DENIED:'permissionDenied', TOO_MANY_ATTEMPTS_TRY_LATER:'tooMany'};
 return map[code] ? t(map[code]) : data?.msg || data?.message || data?.error_description || (code ? t('firebaseError', {code}) : t('unknownError'));
 }
 async function request(url, options) {
 let response;
 try { response = await fetch(url, options); } catch { throw Error(t('networkError')); }
 const data = await response.json().catch(() => ({}));
 if (!response.ok) { const error = Error(serviceError(data)); error.status = response.status; throw error; }
 return data;
 }
 async function authCall(mode) {
 const email = $('email').value.trim(), password = $('password').value, nameInput = ($('displayName')?.value || '').trim();
 if (!email || password.length < 6) throw Error(t('invalidLogin'));
 if (mode === 'signup' && !nameInput) throw Error(t('nameRequired'));
 const data = await request(SUPABASE.url+'/auth/v1/'+(mode==='signup'?'signup':'token?grant_type=password'), {method:'POST', headers:{apikey:SUPABASE.key,'Content-Type':'application/json'}, body:JSON.stringify({email,password,...(mode==='signup'?{data:{display_name:nameInput}}:{})})});
 if (!data.access_token || !data.user) throw Error(t('confirmationRequired'));
 const name=data.user.user_metadata?.display_name || email.split('@')[0];
 session = {email:data.user.email, uid:data.user.id, name, idToken:data.access_token, refreshToken:data.refresh_token, expires:Date.now()+Number(data.expires_in)*1000-60000};
 admin=false;
 saveSession(); $('password').value = ''; init(); message('signedIn');
 }
 let refreshPromise = null;
 async function token() {
 if (!session) throw Error(t('signInRequired'));
 if (Date.now() < session.expires) return session.idToken;
 if (refreshPromise) return refreshPromise;
 refreshPromise=refreshSession();
 try {return await refreshPromise;} finally {refreshPromise=null;}
 }
 async function refreshSession() {
 const current=session;
 let data;
 try { data = await request(SUPABASE.url+'/auth/v1/token?grant_type=refresh_token', {method:'POST',headers:{apikey:SUPABASE.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:current.refreshToken})}); }
 catch (error) {
 if (session===current && (error.status === 400 || error.status === 401)) {
 editorVersion++; clearStepPreviews(); session=null; clearSession(); recipes=[]; selected=null; resetCooking();
 show('detail',false); show('editor',false); init(); throw Error(t('sessionExpired'));
 }
 throw error;
 }
 if (session!==current) throw Error(t('sessionExpired'));
 session.idToken=data.access_token; session.refreshToken=data.refresh_token; session.expires=Date.now()+Number(data.expires_in)*1000-60000;
 saveSession(); return session.idToken;
 }
 async function api(path, options={}) {return request(SUPABASE.url+'/rest/v1/'+path,{...options,headers:{apikey:SUPABASE.key,Authorization:'Bearer '+await token(),'Content-Type':'application/json',...(options.headers||{})}});}
 const filter = value => encodeURIComponent(value);
 async function loadRecipes() {
 try {
 let docs=[], offset=0, page;
 do {page=await api('recipes?select=id,payload,owner_uid,owner_name&order=id&limit=1000&offset='+offset);docs.push(...page);offset+=page.length;} while(page.length===1000);
 recipes=docs.map(doc=>({...doc.payload,id:doc.id,ownerUid:doc.owner_uid || '',ownerName:doc.owner_name || ''})).filter(r=>r?.name);
 renderCards();
 } catch (error) { message('loadError',{error:error.message}); }
 }
 function localized(recipe) {
 const translated = language === recipe.originalLanguage ? {} : recipe.translations?.[language] || {};
 const stale=key=>translated.machineSource && Object.hasOwn(translated.machineSource,key) && translated.machineSource[key]!==JSON.stringify(recipe[key]);
 return {...recipe, name:!stale('name') && translated.name || recipe.name, description:!stale('description') && translated.description || recipe.description, ingredients:!stale('ingredients') && translated.ingredients?.length ? translated.ingredients : recipe.ingredients, steps:!stale('steps') && translated.steps?.length ? translated.steps : recipe.steps, translationOutdated:['name','description','ingredients','steps'].some(stale)};
 }
 function imageUrl(value) { try { const u = new URL(value); return ['http:','https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } }
 function renderCards() {
 const box=$('cards'); box.replaceChildren();
 const q=$('search').value.trim().toLocaleLowerCase(language);
 $('collectionTitle').textContent=t(activeCategory==='all' ? 'allRecipes' : activeCategory==='uncategorized' ? 'categoryUncategorized' : categoryKeys[activeCategory]);
 $('categoryMenu').querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.category===activeCategory)));
 const filtered=recipes.filter(r => { const item=localized(r), categories=Array.isArray(r.categories) ? r.categories : []; const categoryMatch=activeCategory==='all' || (activeCategory==='uncategorized' ? !categories.some(c=>Object.hasOwn(categoryKeys,c)) : categories.includes(activeCategory)); return categoryMatch && [r.name,r.description,item.name,item.description,r.ownerName].join(' ').toLocaleLowerCase(language).includes(q); });
 if (!filtered.length) { const p=document.createElement('p'); p.className='empty'; p.textContent=t(!recipes.length ? 'noRecipes' : activeCategory==='all' ? 'noResults' : q ? 'categorySearchEmpty' : 'categoryEmpty'); box.append(p); }
 for (const recipe of filtered) {
 const r=localized(recipe), card=document.createElement('button'); card.className='recipe-card'; card.type='button';
 const photo=document.createElement('div'); photo.className='recipe-image';
 const src=imageUrl(r.image);
 if (src) { const img=document.createElement('img'); img.src=src; img.alt=''; img.loading='lazy'; img.onerror=()=>{photo.replaceChildren(document.createTextNode('V.'));}; photo.append(img); } else photo.textContent='V.';
 const content=document.createElement('div'); content.className='recipe-content';
 const eyebrow=document.createElement('div'); eyebrow.className='eyebrow'; eyebrow.textContent=t('cardEyebrow');
 const title=document.createElement('h3'); title.textContent=r.name;
 const desc=document.createElement('p'); desc.textContent=r.description || '';
 const meta=document.createElement('div'); meta.className='card-meta';
 meta.textContent=t('servings',{count:r.base}) + (r.ownerName ? ' · ' + t('addedBy',{name:r.ownerName}) : '');
 content.append(eyebrow,title,desc,meta); card.append(photo,content); card.addEventListener('click',()=>openRecipe(r.id)); box.append(card);
 }
 }
 const format = n => Number(n.toFixed(2)).toLocaleString(language,{maximumFractionDigits:2});
 const validN = (x,min,max) => { const n=Number(x); return Number.isFinite(n) ? Math.max(min,Math.min(max,n)) : min; };
 const clock = m => { m=((m%1440)+1440)%1440; return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); };
 function resetCooking() { checkedSteps.clear(); for (const timer of timers.values()) clearInterval(timer.interval); timers.clear(); }
 function openRecipe(id) {
 selected=recipes.find(r=>r.id===id); if (!selected) return;
 editorVersion++;
 clearStepPreviews();
 resetCooking(); ratings=[]; photos=[]; clearPhotoFiles(); show('editor',false); show('detail',true); $('servings').value=selected.base; renderDetail(); renderCommunity(); run(loadCommunity); $('detail').scrollIntoView({behavior:'smooth',block:'start'});
 }
 function renderDetail() {
 if (!selected) return;
 const r=localized(selected), count=validN($('servings').value,1,100), ratio=count/r.base;
 $('title').textContent=r.name; $('description').textContent=r.description || '';
 $('translationWarning').textContent=t('translationOutdated');show('translationWarning',r.translationOutdated);
 if ($('author')) $('author').textContent = r.ownerName ? t('addedBy',{name:r.ownerName}) : '';
 show('edit', canEdit(selected)); show('delete', isAdmin());
 const ul=$('ingredients'); ul.replaceChildren();
 for (const [n,u,name] of r.ingredients) { const li=document.createElement('li'); li.textContent=(n?format(n*ratio)+' ':'')+(u?u+' ':'')+name; ul.append(li); }
 const [hours,minutes]=($('dinner').value || '20:00').split(':').map(Number), end=hours*60+minutes;
 const total=r.steps.reduce((sum,step)=>sum+Number(step[0]),0), steps=$('steps'); steps.replaceChildren();
 const summary=document.createElement('p'); summary.className='timeline-summary'; summary.textContent=t('estimated',{start:clock(end-total),end:clock(end)}); steps.append(summary);
 let time=end-total;
 r.steps.forEach(([duration,text],i)=>{
 const row=document.createElement('div'); row.className='step'; row.classList.toggle('done',checkedSteps.has(i));
 const cb=document.createElement('input'); cb.type='checkbox'; cb.checked=checkedSteps.has(i); cb.setAttribute('aria-label',text);
 cb.addEventListener('change',()=>{ if(cb.checked) checkedSteps.add(i); else checkedSteps.delete(i); row.classList.toggle('done',cb.checked); });
 const content=document.createElement('div'), when=document.createElement('span'), instruction=document.createElement('span');
 when.className='step-time'; when.textContent=clock(time)+' – '+clock(time+Number(duration)); instruction.className='step-text'; instruction.textContent=text; content.append(when,instruction);
 const stepPhotos=selected.stepPhotos?.[i];
 if(Array.isArray(stepPhotos) && stepPhotos.length) {
 const gallery=document.createElement('div');gallery.className='step-photos';
 for(const photo of stepPhotos) {const src=imageUrl(photo?.url);if(!src)continue;const img=document.createElement('img');img.src=src;img.alt=t('stepPhotoAlt',{count:i+1});img.loading='lazy';gallery.append(img);}
 content.append(gallery);
 }
 const button=document.createElement('button'); button.className='timer-button'; button.type='button'; button.dataset.timer=String(i);
 button.onclick=()=>{ if(timers.has(i)){clearInterval(timers.get(i).interval); timers.delete(i); updateTimerButton(button,i);} else startTimer(i,Number(duration),text,button); };
 updateTimerButton(button,i); row.append(cb,content,button); steps.append(row); time+=Number(duration);
 });
 }
 function updateTimerButton(button,i) {
 const timer=timers.get(i);
 if (!timer) { button.textContent=t('timerStart'); return; }
 const seconds=Math.max(0,Math.ceil((timer.end-Date.now())/1000));
 button.textContent=t('timerStop')+' '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 }
 function startTimer(i,duration,text,button) {
 const timer={end:Date.now()+duration*60000,interval:null};
 timer.interval=setInterval(()=>{ if(Date.now()>=timer.end){ clearInterval(timer.interval); timers.delete(i); message('timerFinished',{step:selected ? localized(selected).steps[i]?.[1] || text : text}); } const current=$('steps').querySelector(`[data-timer="${i}"]`); if(current) updateTimerButton(current,i); },1000);
 timers.set(i,timer); updateTimerButton(button,i);
 }
 let ingredientRows=[], stepRows=[], translationDrafts={}, translationStored={}, currentTranslationTarget='';
 function clearStepPreviews() {for(const row of stepRows) for(const photo of row[2] || []) if(photo.preview) URL.revokeObjectURL(photo.preview);}
 const units=['','g','kg','ml','l','cucchiaino','cucchiaio','pezzo','spicchio','pizzico','q.b.','tazza','mazzo','fetta','confezione'];
 const translatedUnits={
 en:{cucchiaino:'teaspoon',cucchiaio:'tablespoon',pezzo:'piece',spicchio:'clove',pizzico:'pinch','q.b.':'to taste',tazza:'cup',mazzo:'bunch',fetta:'slice',confezione:'package'},
 es:{cucchiaino:'cucharadita',cucchiaio:'cucharada',pezzo:'pieza',spicchio:'diente',pizzico:'pizca','q.b.':'al gusto',tazza:'taza',mazzo:'manojo',fetta:'rebanada',confezione:'paquete'},
 ru:{cucchiaino:'чайная ложка',cucchiaio:'столовая ложка',pezzo:'штука',spicchio:'зубчик',pizzico:'щепотка','q.b.':'по вкусу',tazza:'чашка',mazzo:'пучок',fetta:'ломтик',confezione:'упаковка'}
 };
 function adjustTranslation(id, from, to, remove) {
 const field=$(id), lines=field.value.split('\n');
 if (!field.value.trim()) return;
 if (remove) lines.splice(from,1);
 else if (to !== null) lines.splice(to,0,lines.splice(from,1)[0]);
 field.value=lines.join('\n');
 }
 function renderEditorRows() {
 function field(label, value, oninput, attrs={}) {
 const wrap=document.createElement('label'); wrap.textContent=label;
 const input=document.createElement(attrs.tag || 'input');
 for (const [k,v] of Object.entries(attrs)) if(k!=='tag') input[k]=v;
 input.value=value ?? ''; input.oninput=()=>oninput(input.value); wrap.append(input); return wrap;
 }
 function controls(container, rows, i, translationId) {
 const group=document.createElement('div'); group.className='row-controls';
 for (const [label,action,disabled] of [
 ['moveUp',()=>{[rows[i-1],rows[i]]=[rows[i],rows[i-1]];adjustTranslation(translationId,i,i-1,false);},i===0],
 ['moveDown',()=>{[rows[i+1],rows[i]]=[rows[i],rows[i+1]];adjustTranslation(translationId,i,i+1,false);},i===rows.length-1],
 ['remove',()=>{if(rows===stepRows) for(const photo of rows[i][2] || []) if(photo.preview) URL.revokeObjectURL(photo.preview);rows.splice(i,1);adjustTranslation(translationId,i,null,true);},false]]) {
 const b=document.createElement('button'); b.type='button'; b.className='button subtle'; b.textContent=t(label); b.disabled=disabled;
 b.onclick=()=>{editorRevision++;action();renderEditorRows();}; group.append(b);
 } container.append(group);
 }
 const ingredients=$('ingredientRows'), steps=$('stepRows'); ingredients.replaceChildren(); steps.replaceChildren();
 ingredientRows.forEach((row,i)=>{
 const box=document.createElement('div'); box.className='editor-row ingredient-row';
 box.append(field(t('quantity'),row[0],v=>row[0]=v,{type:'number',min:'0',step:'any',inputMode:'decimal'}));
 const label=document.createElement('label'); label.textContent=t('unit'); const select=document.createElement('select');
 for (const unit of [...new Set([...units,row[1]])]) {const option=document.createElement('option');option.value=unit;option.textContent=translatedUnits[language]?.[unit] || unit || t('noUnit');select.append(option);}
 select.value=row[1];select.onchange=()=>row[1]=select.value;label.append(select);box.append(label);
 box.append(field(t('ingredient'),row[2],v=>row[2]=v,{type:'text'}));controls(box,ingredientRows,i,'translatedIngredients');ingredients.append(box);
 });
 stepRows.forEach((row,i)=>{
 const box=document.createElement('div');box.className='editor-row step-row';
 const title=document.createElement('strong');title.textContent=t('stepNumber',{count:i+1});box.append(title);
 box.append(field(t('instruction'),row[1],v=>row[1]=v,{tag:'textarea',rows:2}),field(t('duration'),row[0],v=>row[0]=v,{type:'number',min:'1',step:'1',inputMode:'numeric'}));
 const photoSection=document.createElement('div');photoSection.className='step-photo-editor';
 const label=document.createElement('label');label.textContent=t('stepPhotos');
 const input=document.createElement('input');input.type='file';input.accept='image/jpeg,image/png,image/webp';input.multiple=true;
 input.onchange=()=>{for(const file of input.files){if(!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>5*1024*1024){message('photoInvalid');continue;}row[2].push({file,preview:URL.createObjectURL(file)});}editorRevision++;renderEditorRows();};
 label.append(input);photoSection.append(label);
 const help=document.createElement('p');help.className='small muted';help.textContent=t('stepPhotosHelp');photoSection.append(help);
 const previews=document.createElement('div');previews.className='step-photos';
 for(const photo of row[2]) {
 const src=photo.preview || imageUrl(photo.url);if(!src)continue;
 const item=document.createElement('figure'),img=document.createElement('img'),remove=document.createElement('button');img.src=src;img.alt=t('stepPhotoAlt',{count:i+1});
 remove.type='button';remove.className='button subtle';remove.textContent=t('stepPhotoRemove');
 remove.onclick=()=>{if(!confirm(t('stepPhotoConfirm')))return;if(photo.preview)URL.revokeObjectURL(photo.preview);row[2].splice(row[2].indexOf(photo),1);editorRevision++;renderEditorRows();};
 item.append(img,remove);previews.append(item);
 }photoSection.append(previews);box.append(photoSection);
 controls(box,stepRows,i,'translatedSteps');steps.append(box);
 });
 }
 const translationFields={name:'translatedName',description:'translatedDesc',ingredients:'translatedIngredients',steps:'translatedSteps'};
 const languageNames={it:'italian',en:'english',es:'spanish',ru:'russian'};
 function updateTranslationHeading() { $('translationHeading').textContent=t('translationTo',{language:t(languageNames[currentTranslationTarget] || 'english')}); }
 function storeTranslationDraft() {
 if (!currentTranslationTarget) return;
 translationDrafts[currentTranslationTarget]=Object.fromEntries(Object.entries(translationFields).map(([key,id])=>[key,$(id).value]));
 }
 function loadTranslationDraft(target) {
 const saved=translationStored[target] || {}, draft=translationDrafts[target] || {name:saved.name || '',description:saved.description || '',ingredients:(saved.ingredients || []).map(x=>x.join(' | ')).join('\n'),steps:(saved.steps || []).map(x=>x.join(' | ')).join('\n')};
 for (const [key,id] of Object.entries(translationFields)) $(id).value=draft[key];
 currentTranslationTarget=target;updateTranslationHeading();
 }
 function resetTranslationTargets(preferred) {
 const select=$('translationTarget'), original=$('originalLanguage').value;
 select.replaceChildren();
 for(const code of supportedLanguages.filter(code=>code!==original)) {
 const option=document.createElement('option');option.value=code;option.textContent={it:'Italiano',en:'English',es:'Español',ru:'Русский'}[code];select.append(option);
 }
 select.value=preferred && preferred!==original ? preferred : original==='it' ? 'en' : 'it';
 loadTranslationDraft(select.value);
 }
 function editor(r) {
 editorVersion++;
 clearStepPreviews();
 editing=r?.id || null; show('detail',false); show('editor',true);
 show('autoTranslationOption',!editing);$('autoTranslate').checked=!editing;$('translationProgress').textContent='';
 show('editorError',false);
 $('coverFile').value='';if(coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);coverPreviewUrl='';show('coverPreview',false);show('coverUpload',!editing);
 $('image').readOnly=!!editing && !isAdmin();show('coverAdminNote',$('image').readOnly);
 $('editorHeading').textContent=t(editing?'editRecipe':'newRecipe');
 $('originalLanguage').value=r?.originalLanguage || 'it'; $('name').value=r?.name || ''; $('desc').value=r?.description || ''; $('image').value=r?.image || ''; $('base').value=r?.base || 5;
 $('categoryChoices').querySelectorAll('input').forEach(input=>{input.checked=Array.isArray(r?.categories) && r.categories.includes(input.value);});
 ingredientRows=(r?.ingredients || [[null,'','']]).map(x=>[...x]); stepRows=(r?.steps || [[10,'']]).map((x,i)=>[x[0],x[1],Array.isArray(r?.stepPhotos?.[i]) ? r.stepPhotos[i].map(photo=>({...photo})) : []]);
 translationDrafts={};translationStored=r?.translations || {};currentTranslationTarget='';resetTranslationTargets();
 renderEditorRows(); updateTranslationHeading(); $('editor').scrollIntoView({behavior:'smooth'});
 }
 function parseLines(text,type) {
 return text.split('\n').map(s=>s.trim()).filter(Boolean).map((line,i)=>{
 const parts=line.split('|').map(x=>x.trim());
 if(parts.length !== (type==='ingredient'?3:2)) throw Error(t('invalidLine',{line:i+1}));
 const n=Number(parts[0]);
 if((!parts[0] && type==='step') || !Number.isFinite(n) || n<0 || (type==='step' && n<=0)) throw Error(t('invalidNumber',{line:i+1}));
 if(!parts.at(-1)) throw Error(t('missingDescription',{line:i+1}));
 return [parts[0] ? n : null,...parts.slice(1)];
 });
 }
 async function translateText(text, source, target) {
 if (!text) return '';
 const chunks=[];let chunk='';
 for (const char of text) {
 if (new TextEncoder().encode(chunk+char).length>450) {chunks.push(chunk);chunk='';}
 chunk+=char;
 }
 if (chunk) chunks.push(chunk);
 const results=[];
 for (const part of chunks) {
 const query=new URLSearchParams({q:part,langpair:source+'|'+target});
 const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),15000);
 let response;
 try {response=await fetch('https://api.mymemory.translated.net/get?'+query,{signal:controller.signal,credentials:'omit'});}
 finally {clearTimeout(timeout);}
 if (!response.ok) throw Error('MyMemory HTTP '+response.status);
 const data=await response.json();
 if (data.responseStatus!==200 || typeof data.responseData?.translatedText!=='string' || !data.responseData.translatedText.trim()) throw Error(data.responseDetails || 'MyMemory error');
 const decoder=document.createElement('textarea');decoder.innerHTML=data.responseData.translatedText;
 results.push(decoder.value);
 }
 return results.join('');
 }
 async function translateRecipe(recipe) {
 const tasks=[], cache=new Map();
 const translate=(text,target)=>{
 const key=target+'\0'+text;
 if (!cache.has(key)) cache.set(key,translateText(text,recipe.originalLanguage,target));
 return cache.get(key);
 };
 for (const target of supportedLanguages.filter(l=>l!==recipe.originalLanguage)) {
 const manual=recipe.translations[target] || {};
 const translated={...manual};
 recipe.translations[target]=translated;
 const machineSource={...translated.machineSource};
 const add=(text,set)=>{if(text) tasks.push(async()=>set(await translate(text,target)));};
 if(!translated.name) {machineSource.name=JSON.stringify(recipe.name);add(recipe.name,value=>translated.name=value);}
 if(!translated.description && recipe.description) {machineSource.description=JSON.stringify(recipe.description);add(recipe.description,value=>translated.description=value);}
 if(!translated.ingredients?.length) {
 machineSource.ingredients=JSON.stringify(recipe.ingredients);
 translated.ingredients=recipe.ingredients.map(([n,u])=>[n,u,'']);
 recipe.ingredients.forEach(([,unit,name],i)=>{
 add(name,value=>translated.ingredients[i][2]=value);
 if(unit && !['g','kg','ml','l'].includes(unit)) add(unit,value=>translated.ingredients[i][1]=value);
 });
 }
 if(!translated.steps?.length) {
 machineSource.steps=JSON.stringify(recipe.steps);
 translated.steps=recipe.steps.map(([duration])=>[duration,'']);
 recipe.steps.forEach(([,text],i)=>add(text,value=>translated.steps[i][1]=value));
 }
 translated.machineSource=machineSource;
 }
 let next=0, failure;
 await Promise.all(Array.from({length:Math.min(4,tasks.length)},async()=>{while(!failure && next<tasks.length) {const task=tasks[next++];try {await task();} catch(error) {failure=error;}}}));
 if(failure) throw failure;
 }
 async function save() {
 const old=recipes.find(r=>r.id===editing);
 if (editing && !canEdit(old)) throw Error(t('editNotAllowed'));
 const version=editorVersion, revision=editorRevision, uid=session?.uid;
 const name=$('name').value.trim(), base=Number($('base').value), image=$('image').value.trim();
 if(!name || !Number.isInteger(base) || base<1 || base>100) throw Error(t('invalidRecipe'));
 if((!editing || isAdmin()) && image && !imageUrl(image)) throw Error(t('invalidImage'));
 const ingredients=ingredientRows.map(([n,u,text],i)=>{if (!text.trim() || (n!=='' && n!==null && (!Number.isFinite(Number(n)) || Number(n)<0))) throw Error(t('invalidNumber',{line:i+1})); return [n==='' || n===null ? null : Number(n),u,text.trim()];});
 const steps=stepRows.map(([n,text],i)=>{if (!text.trim() || !Number.isInteger(Number(n)) || Number(n)<=0) throw Error(t('invalidNumber',{line:i+1})); return [Number(n),text.trim()];});
 if(!ingredients.length || !steps.length) throw Error(t('missingLines'));
 storeTranslationDraft();
 const originalLanguage=$('originalLanguage').value, savedTranslations={...old?.translations};
 for(const [target,draft] of Object.entries(translationDrafts)) {
 if(target===originalLanguage) continue;
 const ti=parseLines(draft.ingredients,'ingredient'), ts=parseLines(draft.steps,'step');
 if ((ti.length && (ti.length!==ingredients.length || ti.some((x,i)=>x[0]!==ingredients[i][0]))) || (ts.length && (ts.length!==steps.length || ts.some((x,i)=>x[0]!==steps[i][0])))) throw Error(t('translationMismatch'));
 const previous=savedTranslations[target] || {}, tr={...previous,name:draft.name.trim(),description:draft.description.trim(),ingredients:ti,steps:ts};
 if(previous.machineSource) {
 tr.machineSource={...previous.machineSource};
 for(const key of ['name','description','ingredients','steps']) if(JSON.stringify(previous[key] ?? (key==='name' || key==='description' ? '' : []))!==JSON.stringify(tr[key])) delete tr.machineSource[key];
 }
 savedTranslations[target]=tr;
 }
 const {id:ignored, ownerUid:_o, ownerName:_n, ...existing}=old || {};
 const categories=[...(Array.isArray(existing.categories) ? existing.categories.filter(c=>!Object.hasOwn(categoryKeys,c)) : []),...Array.from($('categoryChoices').querySelectorAll('input:checked'),input=>input.value)];
 const recipe={...existing,name,description:$('desc').value.trim(),base,ingredients,steps,originalLanguage,categories,translations:savedTranslations};
 if(!editing || isAdmin()) recipe.image=image;
 if (!editing && $('autoTranslate').checked) {
 $('translationProgress').textContent=t('translationWorking');
 try {await translateRecipe(recipe);} catch(error) {throw Error(t('translationFailed',{error:error.message}));}
 finally {$('translationProgress').textContent='';}
 if (version!==editorVersion || !session || session.uid!==uid) throw Error(t('sessionExpired'));
 if (revision!==editorRevision) throw Error(t('draftChanged'));
 }
 const wasEditing=!!editing, id=editing || crypto.randomUUID(), pending=stepRows.map(row=>row[2].slice()), created=[];
 let cover, saved=false;
 const ensureUnchanged=()=>{if(version!==editorVersion || !session || session.uid!==uid) throw Error(t('sessionExpired'));if(revision!==editorRevision) throw Error(t('draftChanged'));};
 try {
 const total=pending.reduce((sum,items)=>sum+items.filter(p=>p.file).length,0);let completed=0;
 if(total) {$('stepPhotoStatus').textContent=t('stepPhotoUploading');$('stepPhotoProgress').value=0;show('stepPhotoProgress',true);}
 const stepPhotos=[];
 for(const items of pending) {
 const pictures=[];
 for(const photo of items) {
 if(photo.file) {const uploaded=await uploadStoredPhoto(photo.file,fraction=>{$('stepPhotoProgress').value=(completed+fraction)*100/total;});created.push(uploaded);completed++;ensureUnchanged();pictures.push(uploaded);}
 else pictures.push({...photo});
 }
 stepPhotos.push(pictures);
 }
 if(stepPhotos.some(items=>items.length) || old?.stepPhotos) recipe.stepPhotos=stepPhotos;
 const file=!wasEditing && $('coverFile').files[0];
 if(file) {if(!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>5*1024*1024) throw Error(t('photoInvalid'));show('coverProgress',true);try {cover=await uploadStoredPhoto(file,fraction=>{$('coverProgress').value=fraction*100;});created.push(cover);} finally {show('coverProgress',false);}ensureUnchanged();recipe.image=cover.url;}
 ensureUnchanged();
 if(wasEditing) {
 const updated=await api('recipes?id=eq.'+filter(id),{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify({payload:recipe})});if(!updated.length) throw Error(t('permissionDenied'));
 } else await api('recipes',{method:'POST',body:JSON.stringify({id,payload:recipe,owner_uid:uid,owner_name:session.name || session.email})});
 saved=true;
 } catch(error) {
 let cleanupError;
 for(const photo of created) try {await deleteStoredPhoto(photo.path);} catch(e) {cleanupError=e;console.error('Photo cleanup failed:',e);}
 if(cleanupError) {const warning=t('stepPhotoCleanup',{error:cleanupError.message});message('stepPhotoCleanup',{error:cleanupError.message});throw Error(error.message+' '+warning);}
 throw error;
 } finally {show('stepPhotoProgress',false);$('stepPhotoStatus').textContent='';}
 if(saved && cover) {
 try {await savePhotoMetadata(id,cover);} catch(error) {console.error('Cover metadata failed:',error);message('coverFailed',{error:error.message});clearStepPreviews();show('editor',false);editing=null;await loadRecipes();openRecipe(id);return;}
 }
 message('saved');clearStepPreviews();show('editor',false); editing=null; await loadRecipes(); openRecipe(id);
 }
 async function listCommunity(recipeId, collection) {
 let result=[], offset=0, page;
 do {page=await api(collection+'?recipe_id=eq.'+filter(recipeId)+'&select=*&order=id&limit=1000&offset='+offset);result.push(...page);offset+=page.length;} while(page.length===1000);
 return result;
 }
 async function loadCommunity() {
 if (!selected) return;
 const id=selected.id, version=++communityVersion;
 const [ratingDocs,photoDocs]=await Promise.all([listCommunity(id,'ratings'),listCommunity(id,'photos')]);
 if (!selected || selected.id!==id || version!==communityVersion) return;
 ratings=ratingDocs.map(r=>({id:r.id,value:Number(r.value),name:r.name || ''})).filter(r=>r.value>=1 && r.value<=5);
 photos=photoDocs.map(p=>({id:p.id,uid:p.uploader_uid,name:p.uploader_name,url:p.url,path:p.path}));
 renderCommunity();
 }
 function renderCommunity() {
 if (!selected) return;
 const summary=$('ratingSummary'), stars=$('ratingStars'), moderation=$('ratingModeration'), gallery=$('photoGallery');
 const average=ratings.length ? ratings.reduce((n,r)=>n+r.value,0)/ratings.length : 0;
 summary.textContent=ratings.length ? '★'.repeat(Math.round(average))+'☆'.repeat(5-Math.round(average))+' '+t('ratingSummary',{average:average.toFixed(1),count:ratings.length}) : t('noRatings');
 stars.replaceChildren(); moderation.replaceChildren(); gallery.replaceChildren();
 const mine=ratings.find(r=>r.id===session?.uid);
 for(let i=1;i<=5;i++) {
 const button=document.createElement('button');button.type='button';button.textContent=i<=(mine?.value || 0)?'★':'☆';button.setAttribute('aria-label',t('rateStar',{count:i}));button.setAttribute('aria-pressed',String(mine?.value===i));
 button.onclick=()=>run(async()=>{const id=selected.id;await api('ratings?on_conflict=recipe_id,id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({recipe_id:id,id:session.uid,value:i,name:session.name || session.email})});if(selected?.id===id) await loadCommunity();});stars.append(button);
 }
 if(isAdmin()) for(const rating of ratings) {
 const row=document.createElement('p'), button=document.createElement('button');row.className='small';row.textContent=(rating.name || rating.id)+' · '+rating.value+'/5 ';
 button.type='button';button.className='button subtle';button.textContent=t('deleteRating');button.onclick=()=>{if(confirm(t('deleteRatingConfirm'))) run(async()=>{const id=selected.id;const deleted=await api('ratings?recipe_id=eq.'+filter(id)+'&id=eq.'+filter(rating.id),{method:'DELETE',headers:{Prefer:'return=representation'}});if(!deleted.length) throw Error(t('permissionDenied'));if(selected?.id===id) await loadCommunity();});};row.append(button);moderation.append(row);
 }
 for(const photo of photos) {
 const src=imageUrl(photo.url);if(!src) continue;
 const figure=document.createElement('figure'), img=document.createElement('img'), caption=document.createElement('figcaption');
 img.src=src;img.alt=t('photoBy',{name:photo.name || ''});img.loading='lazy';caption.textContent=t('photoBy',{name:photo.name || ''});figure.append(img,caption);
 if(photo.uid===session?.uid || isAdmin()) {
 const button=document.createElement('button');button.type='button';button.className='button subtle';button.textContent=t('photoDelete');
 button.onclick=()=>{if(confirm(t('photoDeleteConfirm'))) run(async()=>{const id=selected.id;const deleted=await api('photos?recipe_id=eq.'+filter(id)+'&id=eq.'+filter(photo.id),{method:'DELETE',headers:{Prefer:'return=representation'}});if(!deleted.length) throw Error(t('permissionDenied'));try {await deleteStoredPhoto(photo.path);} finally {if(selected?.id===id) await loadCommunity();}});};figure.append(button);
 }
 if(isAdmin()) {
 const button=document.createElement('button');button.type='button';button.className='button subtle';button.textContent=t('photoCover');
 button.onclick=()=>{if(confirm(t('photoCoverConfirm'))) run(async()=>{const id=selected.id,{id:_id,ownerUid:_uid,ownerName:_name,...recipe}=selected;recipe.image=photo.url;const updated=await api('recipes?id=eq.'+filter(id),{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify({payload:recipe})});if(!updated.length) throw Error(t('permissionDenied'));await loadRecipes();selected=recipes.find(r=>r.id===id);renderDetail();});};figure.append(button);
 } gallery.append(figure);
 }
 }
 function storageConfigured() {return /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(PHOTO_STORAGE.url) && !!PHOTO_STORAGE.anonKey;}
 function clearPhotoFiles() {for(const url of previewUrls) URL.revokeObjectURL(url);previewUrls=[];photoFiles=[];$('photoFiles').value='';$('cameraPhoto').value='';$('photoPreviews').replaceChildren();$('photoStatus').textContent='';}
 function addPhotoFiles(files) {
 for(const file of files) {
 if(!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>5*1024*1024) {message('photoInvalid');continue;}
 photoFiles.push(file);const url=URL.createObjectURL(file);previewUrls.push(url);const img=document.createElement('img');img.src=url;img.alt=file.name;$('photoPreviews').append(img);
 }
 }
 async function storageHeaders() {if(!storageConfigured()) throw Error(t('photoNotConfigured'));return {apikey:PHOTO_STORAGE.anonKey,Authorization:'Bearer '+await token()};}
 async function uploadStoredPhoto(file, progress) {
 const headers=await storageHeaders(), ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[file.type], path=session.uid+'/'+crypto.randomUUID()+'.'+ext;
 const endpoint=PHOTO_STORAGE.url+'/storage/v1/object/'+encodeURIComponent(PHOTO_STORAGE.bucket)+'/'+path.split('/').map(encodeURIComponent).join('/');
 await new Promise((resolve,reject)=>{
 const xhr=new XMLHttpRequest();xhr.open('POST',endpoint);for(const [k,v] of Object.entries(headers)) xhr.setRequestHeader(k,v);xhr.setRequestHeader('Content-Type',file.type);
 xhr.upload.onprogress=e=>{if(e.lengthComputable) progress(e.loaded/e.total);};
 xhr.onerror=()=>reject(Error(t('networkError')));xhr.onload=()=>xhr.status>=200 && xhr.status<300 ? resolve() : reject(Error('Storage HTTP '+xhr.status));xhr.send(file);
 });
 return {path,url:PHOTO_STORAGE.url+'/storage/v1/object/public/'+encodeURIComponent(PHOTO_STORAGE.bucket)+'/'+path.split('/').map(encodeURIComponent).join('/')};
 }
 async function deleteStoredPhoto(path) {
 if(!path) throw Error(t('unknownError'));
 const headers=await storageHeaders();
 const deleted=await request(PHOTO_STORAGE.url+'/storage/v1/object/'+encodeURIComponent(PHOTO_STORAGE.bucket),{method:'DELETE',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({prefixes:[path]})});
 if(!Array.isArray(deleted) || !deleted.length) throw Error(t('permissionDenied'));
 }
 async function savePhotoMetadata(id,photo) {
 await api('photos',{method:'POST',body:JSON.stringify({id:crypto.randomUUID(),recipe_id:id,uploader_uid:session.uid,uploader_name:session.name || session.email,url:photo.url,path:photo.path})});
 }
 async function uploadPhotos() {
 if(!photoFiles.length) throw Error(t('photoSelect'));
 const id=selected.id, files=[...photoFiles], button=$('uploadPhotos');button.disabled=true;$('photoFiles').disabled=true;$('cameraPhoto').disabled=true;show('photoProgress',true);$('photoStatus').textContent=t('photoLoading');
 try {
 for(let i=0;i<files.length;i++) {
 const photo=await uploadStoredPhoto(files[i],fraction=>{$('photoProgress').value=(i+fraction)*100/files.length;});
 try {await savePhotoMetadata(id,photo);}
 catch(error) {try {await deleteStoredPhoto(photo.path);} catch(cleanupError) {console.error('Photo cleanup failed:',cleanupError);}throw error;}
 const index=photoFiles.indexOf(files[i]);if(index!==-1) {photoFiles.splice(index,1);URL.revokeObjectURL(previewUrls[index]);previewUrls.splice(index,1);$('photoPreviews').children[index]?.remove();}
 }
 clearPhotoFiles();$('photoStatus').textContent=t('photoUploaded');if(selected?.id===id) await loadCommunity();
 } finally {button.disabled=false;$('photoFiles').disabled=false;$('cameraPhoto').disabled=false;show('photoProgress',false);}
 }
 function run(fn) { Promise.resolve().then(fn).catch(error=>message('genericError',{error:error.message})); }
 function setLanguage(value) {
 language=value; localStorage.setItem('recipeLanguage',language);
 if (status && ['genericError','loadError'].includes(status.key)) { status=null; show('status',false); }
 localize();
 }
 document.querySelector('a[href="#connection"]')?.addEventListener('click',e=>{e.preventDefault();$('auth').scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>$('email').focus(),400);});
 $('langIt').onclick=()=>setLanguage('it');
 $('langEn').onclick=()=>setLanguage('en');
 $('langEs').onclick=()=>setLanguage('es');
 $('langRu').onclick=()=>setLanguage('ru');
 $('editor').addEventListener('input',()=>{editorRevision++;});
 $('editor').addEventListener('change',()=>{editorRevision++;});
 $('signin').onclick=()=>run(()=>authCall('signin')); $('signup').onclick=()=>run(()=>authCall('signup'));
 $('logout').onclick=()=>run(async()=>{await request(SUPABASE.url+'/auth/v1/logout',{method:'POST',headers:{apikey:SUPABASE.key,Authorization:'Bearer '+await token()}});editorVersion++;clearStepPreviews();admin=false;session=null;clearSession();recipes=[];selected=null;resetCooking();show('detail',false);show('editor',false);init();message('signedOut');});
 $('search').oninput=renderCards; $('starter').onclick=()=>{editor(seed);editing=null;message('starterLoaded');}; $('newRecipe').onclick=()=>editor();
 $('categoryMenu').onclick=e=>{const button=e.target.closest('button[data-category]');if(!button)return;activeCategory=button.dataset.category;renderCards();};
 $('close').onclick=()=>{show('detail',false);selected=null;communityVersion++;clearPhotoFiles();resetCooking();};
 $('edit').onclick=()=>{ if(!canEdit(selected)){message('editNotAllowed');return;} editor(selected); };
 $('cancel').onclick=$('cancelTop').onclick=()=>{editorVersion++;clearStepPreviews();show('editor',false);editing=null;}; $('saveRecipe').onclick=()=>run(async()=>{const button=$('saveRecipe'),version=editorVersion;button.disabled=true;show('editorError',false);try {await save();} catch(error) {if(version===editorVersion){$('editorError').textContent=error.message;show('editorError',true);}} finally {button.disabled=false;}});
 $('originalLanguage').onchange=()=>{storeTranslationDraft();resetTranslationTargets(currentTranslationTarget);};
 $('translationTarget').onchange=e=>{storeTranslationDraft();loadTranslationDraft(e.target.value);};
 $('servings').oninput=renderDetail; $('dinner').onchange=renderDetail;
 $('addIngredient').onclick=()=>{editorRevision++;ingredientRows.push(['','','']);renderEditorRows();};$('addStep').onclick=()=>{editorRevision++;stepRows.push([10,'',[]]);renderEditorRows();};
 $('photoFiles').onchange=e=>addPhotoFiles(e.target.files);$('cameraPhoto').onchange=e=>addPhotoFiles(e.target.files);$('uploadPhotos').onclick=()=>run(async()=>{try {await uploadPhotos();} catch(error) {$('photoStatus').textContent=t('photoError',{error:error.message});throw error;}});
 $('coverFile').onchange=e=>{if(coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);coverPreviewUrl='';const file=e.target.files[0];if(file){coverPreviewUrl=URL.createObjectURL(file);$('coverPreview').src=coverPreviewUrl;}show('coverPreview',!!file);};
 $('delete').onclick=()=>{if(!selected) return; if(!isAdmin()){message('notAllowed');return;} if(!confirm(t('deleteConfirm')))return;run(async()=>{const deleted=await api('recipes?id=eq.'+filter(selected.id),{method:'DELETE',headers:{Prefer:'return=representation'}});if(!deleted.length) throw Error(t('permissionDenied'));selected=null;resetCooking();show('detail',false);await loadRecipes();message('deleted');});};
 $('copyList').onclick=()=>run(async()=>{const r=localized(selected),count=validN($('servings').value,1,100);const text=r.name+' ('+t('servings',{count})+')\n'+r.ingredients.map(([n,u,name])=>'☐ '+(n?format(n*count/r.base)+' ':'')+(u?u+' ':'')+name).join('\n');try{await navigator.clipboard.writeText(text);}catch{throw Error(t('clipboardError'));}message('copied');});
 $('export').onclick=()=>{const blob=new Blob([JSON.stringify(recipes.map(({id,...r})=>r),null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='family-recipes-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
 localize(); init();
 if (needRelogin) message('reloginNeeded');
})();



