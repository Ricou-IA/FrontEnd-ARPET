// Mesure d'audience Google Analytics 4 et suivi de provenance (UTM) des pages publiques.
// GA4 n'est posé que si NEXT_PUBLIC_GA_ID est renseigné (sur Vercel : environnement Production seulement), jamais sur un aperçu.
// Le nom de la variable vient de la note de configuration ; le site n'est pas en Next.js, elle est lue à la construction.
const id = (process.env.NEXT_PUBLIC_GA_ID || '').trim()
if (id && !/^G-[A-Z0-9]+$/.test(id)) throw new Error(`NEXT_PUBLIC_GA_ID invalide : ${id}`)
export const GA_ID = ['preview', 'development'].includes(process.env.VERCEL_ENV) ? '' : id

// Les paramètres utm_* de la page d'arrivée suivent le visiteur sur les liens du site et vers app.arpet.ai.
// Rien n'est enregistré dans le navigateur : ils passent d'une adresse à l'autre.
const SCRIPT_UTM = `<script>
      (function () {
        var ici = new URLSearchParams(location.search), utm = [];
        ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (c) { if (ici.get(c)) utm.push([c, ici.get(c)]); });
        if (!utm.length) return;
        document.querySelectorAll('a[href]').forEach(function (a) {
          var u = new URL(a.href, location.href), interne = u.host === location.host;
          if (!/^https?:$/.test(u.protocol) || (!interne && u.host !== 'app.arpet.ai') || (interne && /\\.[a-z0-9]+$/i.test(u.pathname))) return;
          // Ancre de la page courante : mêmes paramètres, sinon le clic rechargerait la page.
          if (interne && u.pathname === location.pathname) u.search = location.search;
          else utm.forEach(function (p) { u.searchParams.set(p[0], p[1]); });
          a.href = u.href;
        });
      })();
    </script>`

const BANDEAU = `<section class="consentement" id="consentement" aria-label="Cookies de mesure d’audience" hidden>
      <p>Avec votre accord, Google Analytics compte les visites du site et leur provenance. Sans accord, aucun cookie n’est déposé. <a href="/confidentialite#cookies">En savoir plus sur les cookies</a></p>
      <div class="actions">
        <button class="bouton bouton-second" type="button" data-choix="non">Refuser</button>
        <button class="bouton bouton-second" type="button" data-choix="oui">Accepter</button>
      </div>
    </section>`

// Le script de Google n'est chargé qu'après « Accepter ». Le choix est gardé six mois, les cookies treize mois au plus.
const scriptGa = () => `<script>
      (function () {
        var ID = '${GA_ID}', CLE = 'arpet-mesure', SIX_MOIS = 182 * 864e5, TREIZE_MOIS = 390 * 864e5, charge = false;
        var bandeau = document.getElementById('consentement'), gerer = document.getElementById('gerer-cookies');
        function lire() { try { var c = JSON.parse(localStorage.getItem(CLE)); return c && Date.now() - c.le < SIX_MOIS ? c.choix : null; } catch (e) { return null; } }
        function garder(choix) { try { localStorage.setItem(CLE, JSON.stringify({ choix: choix, le: Date.now() })); } catch (e) {} }
        // Google ignore la durée passée à gtag et vise deux ans : on la plafonne à treize mois après l'accord, à l'écriture du cookie.
        function plafonner() {
          var natif = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie'), accord = Date.now();
          try { accord = JSON.parse(localStorage.getItem(CLE)).le; } catch (e) {}
          Object.defineProperty(document, 'cookie', {
            configurable: true,
            get: function () { return natif.get.call(document); },
            set: function (v) {
              if (/^_ga/.test(v)) v = v.replace(/expires=([^;]+)/i, function (tout, date) {
                return 'expires=' + new Date(Math.min(new Date(date), accord + TREIZE_MOIS)).toUTCString();
              });
              natif.set.call(document, v);
            },
          });
        }
        function charger() {
          window['ga-disable-' + ID] = false;
          if (charge) return;
          charge = true;
          plafonner();
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { dataLayer.push(arguments); };
          gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
          gtag('js', new Date());
          gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
          var s = document.createElement('script');
          s.async = true;
          s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
          document.head.appendChild(s);
        }
        function retirer() {
          window['ga-disable-' + ID] = true;
          var racine = location.hostname.split('.').slice(-2).join('.');
          document.cookie.split(';').forEach(function (c) {
            var nom = c.split('=')[0].trim();
            if (!/^_ga/.test(nom)) return;
            ['', '; domain=.' + racine].forEach(function (d) { document.cookie = nom + '=; max-age=0; path=/' + d; });
          });
        }
        window.arpetMesure = function (nom, details) { if (window.gtag && !window['ga-disable-' + ID]) gtag('event', nom, details || {}); };
        bandeau.addEventListener('click', function (e) {
          var b = e.target.closest('[data-choix]');
          if (!b) return;
          garder(b.dataset.choix);
          bandeau.hidden = true;
          if (b.dataset.choix === 'oui') charger(); else retirer();
        });
        gerer.addEventListener('click', function () { bandeau.hidden = false; bandeau.querySelector('button').focus(); });
        document.addEventListener('click', function (e) {
          var a = e.target.closest && e.target.closest('a[href]');
          if (!a) return;
          var nom = a.host === 'app.arpet.ai' ? 'clic_connexion' : a.host === location.host && a.pathname === '/demo' ? 'clic_demo' : null;
          if (!nom) return;
          arpetMesure(nom, { emplacement: a.closest('.entete') ? 'entete' : a.closest('.pied') ? 'pied' : 'contenu' });
        });
        var choix = lire();
        if (choix === 'oui') charger();
        else if (!choix) { retirer(); bandeau.hidden = false; }
      })();
    </script>`

export const lienCookies = () => (GA_ID ? '\n            <button class="lien-pied" id="gerer-cookies" type="button">Gérer les cookies</button>' : '')
export const mesure = () => (GA_ID ? `${SCRIPT_UTM}\n    ${BANDEAU}\n    ${scriptGa()}` : SCRIPT_UTM)
