// Svetainių paslauga. Rašome tik tai, ką mūsų sistema (C:\cms) jau moka.
import type { FaqItem } from './faq';

export const webParts: { name: string; text: string }[] = [
  { name: 'Paslaugos ir kontaktai', text: 'Ką darote, kur esate, kada dirbate. Telefone paskambinti galima vienu paspaudimu.' },
  { name: 'Registracija ir užsakymai', text: 'Užsiėmimų tvarkaraštis, laisvos vietos, krepšelis ir apmokėjimas internetu.' },
  { name: 'Naujienos ir straipsniai', text: 'Rašote patys, kada norite.' },
  { name: 'Galerija', text: 'Darbų ar patalpų nuotraukos, tvarkingai sudėtos į albumus.' },
  { name: 'Komanda ir atsiliepimai', text: 'Kas dirba pas jus ir ką sako klientai.' },
  { name: 'Dokumentai', text: 'Kainoraščiai, taisyklės ir formos, kuriuos galima atsisiųsti.' },
];

export const webFaq: FaqItem[] = [
  {
    q: 'Kiek kainuoja svetainė?',
    a: 'Priklauso nuo to, kokių dalių reikia. Po nemokamo pokalbio gausite kainą ir terminą raštu, dar prieš pradedant darbą.',
  },
  {
    q: 'Ar galėsiu pats keisti tekstus ir nuotraukas?',
    a: 'Taip. Svetainė turi lietuvišką administravimą: prisijungiate, pakeičiate tekstą, nuotrauką ar darbo laiką ir išsaugote.',
  },
  {
    q: 'Jau turiu seną svetainę. Ką su ja daryti?',
    a: 'Atsiųskite jos adresą. Peržiūrėsime, kas joje dar tinka, ir pasiūlysime, ką verta perdaryti.',
  },
  {
    q: 'Ar vėliau galima pridėti naujų dalių?',
    a: 'Taip. Galeriją, naujienas ar registraciją galima įjungti ir vėliau, svetainės iš naujo kurti nereikia.',
  },
];
