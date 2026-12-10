/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://ukvisacalc.com";
export const SITE_NAMES: Record<string, string> = {"en": "UK VisaCalc"};
export const LANG_TAGS: Record<string, string> = {"en": "en-GB"};
export const OG_LOCALES: Record<string, string> = {"en": "en_GB"};
export const LOCALE_TAG = 'en-GB';
export const CURRENCY = 'GBP';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026';
/** Dates tirées de git par scripts/date-maj.mjs (prebuild), jamais saisies à la main (MASTERFACTORY IV.8.2). */
import DATES from './date-maj.json';
export const LAST_UPDATED: string = DATES.date;
const PAGES_UPDATED: Record<string, string> = DATES.pages;
const PAGES_CREATED: Record<string, string> = DATES.created;
/** Date du dernier changement de la page (son fichier de contenu) ; les autres pages prennent celle du site. */
export const pageDate = (path: string): string => PAGES_UPDATED[path] ?? LAST_UPDATED;
export const pageCreated = (path: string): string => PAGES_CREATED[path] ?? pageDate(path);
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"en": "Publisher of UK visa cost, salary threshold, settlement date and sponsor register calculators"};
export const AUTHOR_DESC: Record<string, string> = {"en": "Radif Partners publishes UK VisaCalc, free calculators for people applying for a UK visa and for the employers who sponsor them: the Skilled Worker salary threshold of every SOC 2020 occupation code, the total of Home Office fees and immigration health surcharge for a family, the dates of indefinite leave to remain and naturalisation with the rolling 180-day absence rule, the spouse visa income and savings test, decision dates and a daily copy of the register of licensed sponsors, all read on GOV.UK."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"en": ["Skilled Worker visa salary thresholds", "UK visa application fees", "Immigration health surcharge", "Spouse visa financial requirement", "Indefinite leave to remain", "British citizenship by naturalisation", "Register of licensed sponsors"]};
export const CONTACT_EMAIL = "contact@ukvisacalc.com";
export const THEME_COLOR = '#012169';
export const LOGO_SYMBOL = 'VISA';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau, aucun cookie, Clarity chargé en mode sans cookie (consentv2 denied).
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
export const GA4_ID = 'G-4Q554635TT';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'yx9sctky3u';
export const INDEXNOW_KEY = '6c1f0e9a2b7d4c58a3e1f2b9d0c7a645';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: 'Radif Partners',  // éditeur de tous les sites du portefeuille (RECETTE §8)
  legalForm: '',  // vide : comme sur les autres sites du portefeuille
  street: '49 rue du Ressort',
  postalCode: '63000',
  city: 'Clermont-Ferrand',
  country: "France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "VAT",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city'];

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
