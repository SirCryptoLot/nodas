// Svetainių paslauga. Rašome tik tai, ką mūsų sistema (C:\cms) jau moka.
import type { FaqItem } from './faq';
import { priceText } from './catalog';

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

type Part = { name: string; text: string };
export type WebServiceText = {
  path: string; title: string; description: string; h1: string; lead: string; cta: string;
  other: { href: string; label: string };
  partsTitle: string; partsText: string; parts: Part[]; steps: Part[]; faq: FaqItem[];
  bandTitle: string; bandText: string;
};

// Nežadame laiko, garantijų ir pagalbos visą parą: dirba vienas žmogus.
export const repair: WebServiceText = {
  path: '/svetainiu-remontas',
  title: 'Svetainių remontas ir klaidų taisymas',
  description: 'Svetainė lėta, rodo klaidą, buvo nulaužta ar blogai atrodo telefone? Surandame priežastį, pasakome kainą ir sutaisome. Dirbame visoje Lietuvoje.',
  h1: 'Svetainių remontas',
  lead: 'Svetainė neveikia, lėta ar buvo nulaužta? Surandame priežastį, pasakome kainą ir sutaisome.',
  cta: 'Aprašyti problemą',
  other: { href: '/svetainiu-prieziura', label: 'Svetainių priežiūra' },
  partsTitle: 'Ką taisome',
  partsText: 'Nerandate savo problemos? Vis tiek parašykite, pažiūrėsime.',
  parts: [
    { name: 'Svetainė neatsidaro arba rodo klaidą', text: 'Baltas ekranas, 404 ar 500 klaida, svetainė dingo po atnaujinimo.' },
    { name: 'Lėtai kraunasi', text: 'Sumažiname nuotraukas, išvalome, kas nereikalinga, sutvarkome nustatymus.' },
    { name: 'Blogai atrodo telefone', text: 'Tekstas per smulkus, mygtukai neveikia, vaizdas netelpa į ekraną.' },
    { name: 'Nulaužta arba siunčia šlamštą', text: 'Pašaliname svetimą kodą, pakeičiame slaptažodžius, uždarome spragą.' },
    { name: 'Naršyklė rašo „Nesaugu“', text: 'Sutvarkome saugų ryšį (https) ir jo sertifikatą.' },
    { name: 'Neveikia forma ar el. paštas', text: 'Užklausos neateina arba laiškai patenka į šlamštą.' },
  ],
  steps: [
    { name: 'Aprašote problemą', text: 'Užtenka svetainės adreso ir kelių sakinių.' },
    { name: 'Pažiūrime', text: 'Surandame priežastį.' },
    { name: 'Pasakome kainą', text: 'Raštu, dar prieš pradedant darbą.' },
    { name: 'Sutaisome', text: 'Pirma pasidarome kopiją, tada taisome ir parodome rezultatą.' },
  ],
  faq: [
    { q: 'Kiek kainuoja svetainės remontas?', a: `Paprastas taisymas kainuoja ${priceText('remontas')}. Sudėtingesni darbai, pavyzdžiui po įsilaužimo, kainuoja daugiau. Tikslią kainą pasakome prieš pradėdami.` },
    { q: 'Ar taisote svetainę, kurią kūrė kiti?', a: 'Taip. Dažniausiai tai WordPress svetainės, bet pažiūrime ir kitas. Jei padėti negalime, taip ir pasakome.' },
    { q: 'Ko iš manęs reikės?', a: 'Svetainės adreso ir problemos aprašymo. Jei sutarsime dėl darbo, reikės prisijungimo prie svetainės ar serverio. Slaptažodžių užklausos formoje nerašykite.' },
    { q: 'O jei taisyti neverta?', a: 'Pasakysime atvirai. Kartais seną svetainę pigiau sukurti iš naujo negu lopyti, tada pasiūlysime abu variantus su kaina.' },
  ],
  bandTitle: 'Kas nutiko svetainei?',
  bandText: 'Atsiųskite jos adresą ir parašykite, kas neveikia. Atsakysime, ar galime padėti ir kiek tai kainuotų.',
};

export const care: WebServiceText = {
  path: '/svetainiu-prieziura',
  title: 'Svetainių priežiūra kas mėnesį',
  description: 'Stebime, ar svetainė veikia, darome atsargines kopijas, atnaujiname sistemą ir atliekame smulkius pakeitimus. Aiški mėnesio kaina, visa Lietuva.',
  h1: 'Svetainių priežiūra',
  lead: 'Jūs dirbate savo darbą, o mes prižiūrime svetainę: kad veiktų, būtų atnaujinta ir turėtų atsarginę kopiją.',
  cta: 'Gauti pasiūlymą',
  other: { href: '/svetainiu-remontas', label: 'Svetainių remontas' },
  partsTitle: 'Kas įeina',
  partsText: 'Tikslų darbų sąrašą sutariame raštu pagal jūsų svetainę.',
  parts: [
    { name: 'Stebėjimas', text: 'Automatiškai tikriname, ar svetainė atsidaro. Jei sustoja, sužinome ne iš jūsų klientų.' },
    { name: 'Atsarginės kopijos', text: 'Jei kas nors sugenda, svetainę galima grąžinti į ankstesnę būseną.' },
    { name: 'Atnaujinimai', text: 'Atnaujiname svetainės sistemą ir jos priedus, kad neliktų žinomų spragų.' },
    { name: 'Saugus ryšys', text: 'Pasirūpiname, kad https sertifikatas nepasibaigtų.' },
    { name: 'Smulkūs pakeitimai', text: 'Naujas darbo laikas, kaina, telefonas ar nuotrauka: parašote, mes pakeičiame.' },
  ],
  steps: [
    { name: 'Atsiunčiate adresą', text: 'Ir parašote, ko jums svarbiausia.' },
    { name: 'Patikriname', text: 'Pažiūrime, kokia svetainės būklė dabar.' },
    { name: 'Susitariame', text: 'Darbų sąrašas ir mėnesio kaina raštu.' },
    { name: 'Prižiūrime', text: 'O jūs apie svetainę galite negalvoti.' },
  ],
  faq: [
    { q: 'Kiek kainuoja svetainės priežiūra?', a: `Priežiūra kainuoja ${priceText('prieziura')} Tiksli kaina priklauso nuo svetainės dydžio ir nuo to, kiek pakeitimų reikia per mėnesį.` },
    { q: 'Ar prižiūrite svetainę, kurią kūrė kiti?', a: 'Taip. Pirma patikriname jos būklę. Jei ką nors reikia sutaisyti, pasakome kainą atskirai.' },
    { q: 'Kas, jei svetainė suges?', a: 'Smulkius gedimus sutvarkome kaip priežiūros dalį. Dėl didesnių darbų pirma suderiname kainą.' },
    { q: 'Ar į kainą įeina naujų puslapių kūrimas?', a: 'Ne. Į priežiūrą įeina smulkūs pakeitimai. Naujiems puslapiams ar funkcijoms paruošiame atskirą pasiūlymą.' },
  ],
  bandTitle: 'Norite, kad svetaine rūpintųsi kitas?',
  bandText: 'Atsiųskite jos adresą. Pažiūrėsime ir parašysime, kiek kainuotų priežiūra.',
};
