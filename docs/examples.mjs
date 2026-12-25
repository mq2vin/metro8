// Exemples en direct de la documentation. t(anglais, francais) choisit la langue.
const icon = n => `<span class="m8-icon m8-icon-${n}" aria-hidden="true"></span>`;
const lines = (...l) => l.map(x => `<span style="display:block">${x}</span>`).join('');
const head = x => `<span class="m8-tile-head" style="display:block">${x}</span>`;
const box = (w, h, color) => `<span style="display:block;width:${w}px;height:${h}px;background:${color}"></span>`;
const command = (i, label, more = '') => `<button class="m8-command"${more}>${icon(i)}<span class="m8-command-label">${label}</span></button>`;
const tile = (cls, i, name, badge = '') => `<button class="m8-tile ${cls}"${name && !cls.includes('small') ? '' : ` aria-label="${name}"`}>${icon(i)}${cls.includes('small') ? '' : `<span class="m8-tile-name">${name}</span>`}${badge && `<span class="m8-tile-badge">${badge}</span>`}</button>`;
const toggle = (t, label, more = '') => `<label class="m8-toggle" style="width:auto"><span class="m8-toggle-header">${label}</span><input type="checkbox" role="switch"${more}><span class="m8-toggle-value" data-on="${t('On', 'Activé')}" data-off="${t('Off', 'Désactivé')}"></span></label>`;
const mail = t => `<button class="m8-tile m8-tile-wide m8-teal"><span class="m8-tile-peek"><span class="m8-tile-face">${icon('mail')}</span><span class="m8-tile-face"><span class="m8-tile-content">${head('Camille Roux')}${lines(t("Monday's meeting notes", 'Compte rendu de lundi'), t('The photos are attached', 'Les photos sont en pièce jointe'))}</span></span></span><span class="m8-tile-name">${t('Mail', 'Courrier')}</span></button>`;
const STEEL = '#647687', OLIVE = '#6D8764', BROWN = '#825A2C', MAUVE = '#76608A', SIENNA = '#A0522D';

export default {
  AppBar: t => `<div class="m8-appbar"><div>${command('edit', t('Edit', 'Modifier'))}${command('favorite', t('Favorite', 'Favori'), ' aria-pressed="true" data-press')}<hr class="m8-command-separator">${command('sync', t('Sync', 'Synchroniser'), ' disabled')}</div><div>${command('add', t('Add', 'Ajouter'))}</div></div>
<p style="margin:20px 0 0"><button class="m8-button" popovertarget="x-appbar">${t('Open at the bottom of the screen', "Ouvrir en bas de l'écran")}</button></p>
<div class="m8-appbar m8-bottom" id="x-appbar" popover><div>${command('edit', t('Edit', 'Modifier'))}${command('delete', t('Delete', 'Supprimer'))}</div><div>${command('add', t('Add', 'Ajouter'))}</div></div>`,

  BackButton: t => `<div class="d-row"><button class="m8-back" aria-label="${t('Back', 'Retour')}"></button><button class="m8-back m8-back-small" aria-label="${t('Back', 'Retour')}"></button></div>`,

  Button: t => `<div class="d-row" style="gap:20px"><button class="m8-button m8-button-accent">${t('Save', 'Enregistrer')}</button><button class="m8-button">${t('Cancel', 'Annuler')}</button><button class="m8-button" disabled>${t('Disabled', 'Désactivé')}</button></div>`,

  CheckRadio: t => `<div class="d-row"><div><label class="m8-check"><input type="checkbox" checked>${t('Get alerts', 'Recevoir les alertes')}</label><br><label class="m8-check"><input type="checkbox">${t('Airplane mode', 'Mode avion')}</label></div>
<div><label class="m8-check"><input type="radio" name="x-unit" checked>Celsius</label><br><label class="m8-check"><input type="radio" name="x-unit">Fahrenheit</label></div>
<div><label class="m8-check"><input type="checkbox" disabled checked>${t('Unavailable', 'Indisponible')}</label></div></div>`,

  FlipView: t => `<div class="m8-flipview" data-flip="${STEEL},${OLIVE},${SIENNA}" style="height:220px;background:${STEEL}"><button class="m8-flip-prev" aria-label="${t('Previous', 'Précédent')}"></button><button class="m8-flip-next" aria-label="${t('Next', 'Suivant')}"></button></div>`,

  Flyout: t => `<button class="m8-button" popovertarget="x-flyout">${t('Delete', 'Supprimer')}</button>
<div class="m8-flyout" id="x-flyout" popover><p style="margin:0 0 20px">${t('This photo will be deleted.', 'Cette photo sera supprimée.')}</p><button class="m8-button" popovertarget="x-flyout">${t('Delete', 'Supprimer')}</button></div>`,

  Hub: t => `<div style="display:flex;flex-wrap:wrap;margin-left:-40px"><section class="m8-hub-section"><button class="m8-hub-header">${t('News', 'Actualités')}</button><p style="margin:0;width:240px">${t('The first Paris-Berlin night train is back tonight.', 'Le premier train de nuit Paris-Berlin repart ce soir.')}</p></section><section class="m8-hub-section"><h4 class="m8-hub-header">${t('Weather', 'Météo')}</h4><p style="margin:0;width:240px">${t('Light snow in Strasbourg, 1° this afternoon.', 'Neige faible à Strasbourg, 1° cet après-midi.')}</p></section></div>`,

  LiveTile: t => `<div class="m8-tiles" style="--m8-columns:8">${mail(t)}<button class="m8-tile m8-tile-wide m8-dark-purple"><span class="m8-tile-content">${lines(t('Family lunch', 'Déjeuner en famille'), t("Grandma's house", 'Chez Mamie'), '12:30 - 15:00')}</span><span class="m8-tile-block">25</span><span class="m8-tile-block-label">${t('Friday', 'vendredi')}</span><span class="m8-tile-name">${t('Calendar', 'Calendrier')}</span></button><button class="m8-tile m8-tile-wide m8-red"><span class="m8-tile-content"><span class="m8-wrap">${t('The first Paris-Berlin night train is back tonight', 'Le premier train de nuit Paris-Berlin repart ce soir')}</span></span><span class="m8-icon m8-icon-page m8-tile-logo" aria-hidden="true"></span></button></div>`,

  Menu: t => `<button class="m8-button" popovertarget="x-menu">${t('Sort', 'Trier')}</button>
<div class="m8-menu" id="x-menu" popover data-check><button role="menuitemcheckbox" aria-checked="true">${t('By name', 'Par nom')}</button><button role="menuitemcheckbox" aria-checked="false">${t('By date', 'Par date')}</button><hr><button role="menuitemcheckbox" aria-checked="false" disabled>${t('By size', 'Par taille')}</button></div>`,

  MessageDialog: t => `<button class="m8-button" data-dialog="x-dialog">${t('Show the message', 'Afficher le message')}</button>
<dialog class="m8-dialog m8 m8-light" id="x-dialog"><h2>${t('No connection', 'Aucune connexion')}</h2><p>${t('Check your network, then try again.', 'Vérifiez votre réseau, puis réessayez.')}</p><form method="dialog" class="m8-dialog-buttons"><button class="m8-button m8-button-accent">${t('Try again', 'Réessayer')}</button><button class="m8-button">${t('Close', 'Fermer')}</button></form></dialog>`,

  Motion: t => `<div class="d-row" style="gap:10px" data-anims="x-stage">${[['enter-page', 'Page entrance', 'Entrée de page'], ['enter-content', 'Content entrance', 'Entrée de contenu'], ['exit', 'Exit', 'Sortie'], ['popup', 'Popup', 'Popup'], ['panel', 'Pane', 'Panneau'], ['edge', 'Bar', 'Barre'], ['add', 'Add item', 'Ajout'], ['remove', 'Remove item', 'Suppression'], ['badge', 'Badge', 'Badge'], ['turnstile', 'Turnstile', 'Tourniquet'], ['turnstile-out', 'Turnstile, exit', 'Tourniquet, sortie'], ['slide-up', 'Slide', 'Glissement'], ['continuum', 'Continuum', 'Continuum']].map(([a, en, fr]) => `<button class="m8-button" data-anim="${a}">${t(en, fr)}</button>`).join('')}</div>
<div class="m8-tiles" id="x-stage" style="margin-top:20px;--m8-columns:6;min-height:150px">${[['teal', 'mail'], ['orange', 'people'], ['green', 'shop']].map(([c, i], n) => `<div class="m8-tile m8-${c}" style="--m8-i:${n}">${icon(i)}</div>`).join('')}</div>`,

  NavBar: t => `<nav class="m8-navbar" aria-label="${t('Example', 'Exemple')}">${[['home', t('Home', 'Accueil')], ['people', 'Contacts'], ['calendar', t('Calendar', 'Calendrier')]].map(([i, l], n) => `<button class="m8-nav-command"${n ? '' : ' aria-current="page"'}>${icon(i)}${l}</button>`).join('')}</nav>`,

  PageLayout: t => `<div class="m8-page" style="min-height:0;height:390px;overflow:hidden"><button class="m8-back" aria-label="${t('Back', 'Retour')}"></button><h4 class="m8-page-header">Photos</h4><div class="m8-groups">${[[t('December', 'Décembre'), STEEL, OLIVE, MAUVE, BROWN], [t('November', 'Novembre'), SIENNA, STEEL, BROWN, OLIVE]].map(([title, ...c]) => `<section><div class="m8-type-x-large" style="margin-bottom:10px">${title}</div><div class="m8-list" style="width:310px">${c.map(x => box(150, 92, x)).join('')}</div></section>`).join('')}</div></div>`,

  Pivot: t => `<div class="m8-pivot-headers" role="tablist" data-pivot="x-pivot"><button class="m8-pivot-header" role="tab" aria-selected="true">${t('recent', 'récents')}</button><button class="m8-pivot-header" role="tab" aria-selected="false">${t('all', 'tous')}</button><button class="m8-pivot-header" role="tab" aria-selected="false">${t('favorites', 'favoris')}</button></div>
<div id="x-pivot" style="padding:10px 9px 0">${[t('3 recent photos', '3 photos récentes'), t('248 photos', '248 photos'), t('12 favorite photos', '12 photos favorites')].map((x, n) => `<div class="m8-pivot-item"${n ? ' hidden' : ''}>${x}</div>`).join('')}</div>`,

  Progress: t => `<div class="d-row"><progress class="m8-progress m8-medium" value="65" max="100" aria-label="${t('Download', 'Téléchargement')}"></progress><div class="m8-dots m8-medium" role="progressbar" aria-label="${t('Loading', 'Chargement')}">${'<i></i>'.repeat(5)}</div>${['', ' m8-medium', ' m8-large'].map(c => `<div class="m8-ring${c}" role="progressbar" aria-label="${t('Loading', 'Chargement')}">${'<i></i>'.repeat(c.includes('large') ? 6 : 5)}</div>`).join('')}</div>`,

  Rating: t => `<div class="d-row">${[['user', 3, '', t('Rating given: 3 out of 5', 'Note donnée : 3 sur 5')], ['average', 4, '', t('Average: 4 out of 5', 'Moyenne : 4 sur 5')], ['user', 2, ' m8-small', t('Rating: 2 out of 5', 'Note : 2 sur 5')]].map(([k, n, c, l]) => `<div class="m8-rating${c}" role="img" aria-label="${l}">${`<span class="m8-star m8-${k}"></span>`.repeat(n)}${'<span class="m8-star"></span>'.repeat(5 - n)}</div>`).join('')}</div>`,

  ScrollBar: t => `<div class="d-row" style="align-items:flex-start"><div class="m8-scroll" tabindex="0" style="width:330px;max-width:100%;overflow:auto hidden;padding-bottom:17px"><div class="m8-tiles" style="width:max-content">${[['teal', 'mail'], ['orange', 'people'], ['green', 'shop'], ['blue', 'globe']].map(([c, i]) => `<div class="m8-tile m8-${c}">${icon(i)}</div>`).join('')}</div></div>
<div class="m8-scroll" tabindex="0" style="width:200px;height:167px">${Array.from({ length: 10 }, (_, n) => `<p style="margin:0;padding:10px 0">${t('Item', 'Élément')} ${n + 1}</p>`).join('')}</div></div>
<p style="margin:20px 0 0">${t('Move the mouse over one of the two regions: its bar appears, then fades.', "Bougez la souris sur l'une des deux zones : sa barre apparaît, puis s'efface.")}</p>`,

  SearchBox: t => `<div style="min-height:200px"><div class="m8-search"><input type="search" placeholder="${t('Search', 'Rechercher')}" aria-label="${t('Search', 'Rechercher')}"><button aria-label="${t('Start search', 'Lancer la recherche')}"></button><ul class="m8-search-results"><li aria-selected="true"><mark>Mar</mark>seille</li><li><mark>Mar</mark>tigues</li><li><mark>Mar</mark>ne-la-Vallée</li></ul></div></div>`,

  SelectionList: t => `<div class="m8-list" role="listbox" aria-label="Photos" aria-multiselectable="true" data-select>${[STEEL, OLIVE, BROWN].map((c, n) => `<button class="m8-item" role="option" aria-selected="${!n}" aria-label="Photo ${n + 1}">${box(150, 150, c)}</button>`).join('')}</div>`,

  SettingsPane: t => `<button class="m8-button" popovertarget="x-settings">${t('Open the settings', 'Ouvrir les paramètres')}</button>
<div class="m8-settings m8 m8-light" id="x-settings" popover><div class="m8-settings-header"><button class="m8-back m8-back-small" popovertarget="x-settings" aria-label="${t('Close', 'Fermer')}"></button><h2>${t('Settings', 'Paramètres')}</h2></div><div class="m8-settings-content"><div class="m8-settings-section">${toggle(t, 'Notifications', ' checked')}</div><div class="m8-settings-section"><p>${t('Notifications appear at the top right of the screen.', "Les notifications apparaissent en haut à droite de l'écran.")}</p><button class="m8-button">${t('Clear all', 'Tout effacer')}</button></div></div></div>`,

  Slider: t => `<div class="d-row"><input type="range" class="m8-slider" value="60" aria-label="Volume"><input type="range" class="m8-slider" value="30" disabled aria-label="${t('Disabled', 'Désactivé')}"></div>`,

  StartScreen: t => `<div class="m8-start" style="min-height:0;height:564px"><h4 class="m8-start-title">${t('Start', 'Accueil')}</h4><div class="m8-groups"><div class="m8-tiles">${mail(t)}${tile('m8-blue', 'globe', t('Browser', 'Navigateur'))}${tile('m8-green', 'shop', t('Store', 'Boutique'), '13')}${tile('m8-tile-wide m8-orange', 'people', 'Contacts')}${tile('m8-purple', 'map', t('Maps', 'Cartes'))}${tile('m8-sky-blue', 'folder', t('Files', 'Fichiers'))}</div><div class="m8-tiles">${tile('m8-tile-wide m8-red', 'play', t('Video', 'Vidéo'))}${tile('m8-tile-wide m8-dark-purple', 'calendar', t('Calendar', 'Calendrier'))}${tile('m8-teal', 'pictures', 'Photos')}${tile('m8-green', 'favorite', t('Games', 'Jeux'))}</div></div></div>`,

  TextField: t => `<div class="d-row" style="align-items:flex-start"><div><label class="m8-label" for="x-name">${t('Name', 'Nom')}</label><input class="m8-input" id="x-name" placeholder="Camille Roux"><label class="m8-label" for="x-note" style="margin-top:15px">${t('Comment', 'Commentaire')}</label><textarea class="m8-textarea" id="x-note" rows="3"></textarea></div>
<div><label class="m8-label" for="x-country">${t('Country', 'Pays')}</label><select class="m8-select" id="x-country" style="width:280px"><option>France</option><option>${t('Belgium', 'Belgique')}</option></select><span class="m8-label" style="margin-top:15px">Date</span><div class="m8-picker"><select class="m8-select" aria-label="${t('Day', 'Jour')}"><option>25</option></select><select class="m8-select" aria-label="${t('Month', 'Mois')}"><option>${t('December', 'décembre')}</option></select><select class="m8-select" aria-label="${t('Year', 'Année')}"><option>2026</option></select></div><label class="m8-label" for="x-off" style="margin-top:15px">${t('Disabled', 'Désactivé')}</label><input class="m8-input" id="x-off" value="${t('Read only', 'Non modifiable')}" disabled></div></div>`,

  Tile: t => `<div class="m8-tiles" style="--m8-columns:8"><button class="m8-tile m8-tile-large m8-blue"><span class="m8-tile-content">${[['Marseille', t('Sunny', 'Ensoleillé'), '14° / 6°'], ['Paris', t('Cloudy', 'Nuageux'), '7° / 3°'], ['Strasbourg', t('Light snow', 'Neige faible'), '1° / -3°']].map(([a, ...l]) => head(a) + lines(...l)).join('')}</span><span class="m8-tile-name">${t('Weather', 'Météo')}</span></button>${tile('m8-tile-wide m8-teal', 'mail', t('Mail', 'Courrier'), '12')}${tile('m8-green', 'shop', t('Store', 'Boutique'), '13')}${tile('m8-tile-small m8-red', 'video', t('Video', 'Vidéo'))}${tile('m8-tile-small m8-purple', 'audio', t('Music', 'Musique'))}${tile('m8-tile-small m8-orange', 'camera', t('Camera', 'Appareil photo'))}${tile('m8-tile-small m8-sky-blue', 'settings', t('Settings', 'Paramètres'))}</div>`,

  ToggleSwitch: t => `<div class="d-row">${toggle(t, 'Wi-Fi', ' checked')}${toggle(t, 'Bluetooth')}${toggle(t, t('Airplane mode', 'Mode avion'), ' disabled')}</div>`,

  Tooltip: t => `<div class="m8-tooltip" role="tooltip">${t('Add to favorites', 'Ajouter aux favoris')}</div>`,
};
