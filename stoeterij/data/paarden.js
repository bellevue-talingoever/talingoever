/*
  ============================================================
  PAARDEN VAN STOETERIJ HAALSTRA — hier past u alles aan
  ============================================================
  Elk paard is één blok tussen { }. Velden die u leeg laat ('' of [])
  worden op de website automatisch verborgen.

  foto's : zet uw eigen foto's in de map  media/  en schrijf hier bijv. 'media/jelte-1.jpg'
  video's: { type: 'youtube', id: 'dQw4w9WgXcQ' }   (het stukje achter ?v= in de YouTube-link)
           { type: 'mp4', src: 'media/jelte-draf.mp4' }
  categorie: 'hengst' | 'merrie' | 'jong'
  status   : 'eigen' | 'te-koop' | 'verkocht'
  voorbeeld: true  -> toont het label "Voorbeeld". Verwijder deze regel bij echte paarden.

  LET OP: de paarden hieronder zijn VOORBEELDEN (verzonnen namen en gegevens).
  De foto's zijn tijdelijke, vrij te gebruiken foto's van Friese paarden van
  Wikimedia Commons. Vervang ze door uw eigen foto's.
*/

// Contactgegevens (vul in; lege velden worden niet getoond)
window.STOETERIJ = {
  email: '',      // bijv. 'info@stoeterijhaalstra.nl'
  telefoon: '',   // bijv. '06 12 34 56 78'
};

const WM = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1400`;

window.PAARDEN = [
  {
    id: 'jelte-fan-haalstra',
    voorbeeld: true,
    naam: 'Jelte fan Haalstra',
    categorie: 'hengst',
    status: 'eigen',
    geslacht: 'Hengst',
    geboortedatum: '2015-05-04',
    ras: 'Fries paard',
    stamboek: 'KFPS — Stamboek',
    predicaten: ['Ster', 'Sport'],
    kleur: 'Zwart',
    stokmaat: '1,68 m',
    ueln: '528003201500000',
    chip: '528210000000000',
    fokker: 'Stoeterij Haalstra',
    eigenaar: 'Stoeterij Haalstra',
    inteelt: '3,1%',
    keuringen: [
      { jaar: 2018, titel: 'Centrale Keuring', resultaat: 'Ster, 1e premie' },
      { jaar: 2019, titel: 'IBOP', resultaat: '78,5 punten (A)' },
    ],
    sport: 'Z1-dressuur, aangespannen tuigen',
    korte: 'Imposante hengst met veel beenactie en een rustig, werkwillig karakter.',
    beschrijving: 'Jelte is het boegbeeld van onze fokkerij. Hij combineert een sterk front en een krachtige achterhand met een zeer betrouwbaar karakter. Zijn veulens vallen op door hun ruime stap en lange manen.',
    stamboom: {
      vader: { naam: 'Bauke 498', vader: { naam: 'Hessel 470', vader: 'Sjoerd 402', moeder: 'Anna fan Wâldsicht' }, moeder: { naam: 'Gerbrich', vader: 'Pieter 389', moeder: 'Nynke' } },
      moeder: { naam: 'Wytske fan Haalstra', vader: { naam: 'Douwe 452', vader: 'Ritske 421', moeder: 'Lieuwkje' }, moeder: { naam: 'Tsjikke', vader: 'Jurre 411', moeder: 'Akke' } },
    },
    fotos: [WM('Friesian Stallion.jpg'), WM('Friesian horse.jpg'), WM('Friese hengst.jpg')],
    videos: [],
  },
  {
    id: 'ilse-fan-haalstra',
    voorbeeld: true,
    naam: 'Ilse fan Haalstra',
    categorie: 'merrie',
    status: 'eigen',
    geslacht: 'Merrie',
    geboortedatum: '2013-04-18',
    ras: 'Fries paard',
    stamboek: 'KFPS — Stamboek',
    predicaten: ['Ster', 'Kroon', 'Preferent'],
    kleur: 'Zwart',
    stokmaat: '1,63 m',
    ueln: '528003201300000',
    chip: '528210000000001',
    fokker: 'Stoeterij Haalstra',
    eigenaar: 'Stoeterij Haalstra',
    inteelt: '2,4%',
    keuringen: [
      { jaar: 2016, titel: 'Centrale Keuring', resultaat: 'Kroon' },
      { jaar: 2016, titel: 'ABFP', resultaat: '77 punten' },
    ],
    sport: '',
    korte: 'Kroonmerrie met prachtige bouw en uitstekende nakomelingen.',
    beschrijving: 'Ilse is een van onze stammerries. Ze heeft inmiddels vijf veulens gebracht, waarvan drie met het sterpredicaat. Ze geeft haar ruime bewegingen en mooie hals consequent door.',
    stamboom: {
      vader: { naam: 'Douwe 452', vader: { naam: 'Ritske 421', vader: 'Gerlof 377', moeder: 'Hinke' }, moeder: { naam: 'Lieuwkje', vader: 'Fokke 392', moeder: 'Rinske' } },
      moeder: { naam: 'Baukje', vader: { naam: 'Sjoerd 402', vader: 'Haije 360', moeder: 'Antje' }, moeder: { naam: 'Froukje', vader: 'Tjitte 385', moeder: 'Sietske' } },
    },
    fotos: [WM('Friesian Mare.jpg'), WM('Friesian horse.jpg')],
    videos: [],
  },
  {
    id: 'femke-fan-haalstra',
    voorbeeld: true,
    naam: 'Femke fan Haalstra',
    categorie: 'merrie',
    status: 'eigen',
    geslacht: 'Merrie',
    geboortedatum: '2017-06-02',
    ras: 'Fries paard',
    stamboek: 'KFPS — Stamboek',
    predicaten: ['Ster'],
    kleur: 'Zwart',
    stokmaat: '1,61 m',
    ueln: '528003201700000',
    chip: '528210000000002',
    fokker: 'Stoeterij Haalstra',
    eigenaar: 'Stoeterij Haalstra',
    inteelt: '2,9%',
    keuringen: [{ jaar: 2020, titel: 'Centrale Keuring', resultaat: 'Ster, 2e premie' }],
    sport: 'L2-dressuur',
    korte: 'Elegante stermerrie, drachtig van Jelte fan Haalstra.',
    beschrijving: 'Femke is een fijne, gevoelige merrie met veel uitstraling. Ze is dit jaar drachtig van onze eigen hengst Jelte. Wij verwachten het veulen in het voorjaar.',
    stamboom: {
      vader: { naam: 'Tsjerk 486', vader: { naam: 'Bauke 498', vader: 'Hessel 470', moeder: 'Gerbrich' }, moeder: { naam: 'Romke', vader: 'Jurre 411', moeder: 'Doutzen' } },
      moeder: { naam: 'Ilse fan Haalstra', vader: { naam: 'Douwe 452', vader: 'Ritske 421', moeder: 'Lieuwkje' }, moeder: { naam: 'Baukje', vader: 'Sjoerd 402', moeder: 'Froukje' } },
    },
    fotos: [WM('Friesian horse in harness.jpg'), WM('Friesian Mare.jpg')],
    videos: [],
  },
  {
    id: 'sytse-fan-haalstra',
    voorbeeld: true,
    naam: 'Sytse fan Haalstra',
    categorie: 'jong',
    status: 'te-koop',
    prijs: '€ 14.500',
    geslacht: 'Ruin',
    geboortedatum: '2022-05-21',
    ras: 'Fries paard',
    stamboek: 'KFPS — Veulenboek',
    predicaten: [],
    kleur: 'Zwart',
    stokmaat: '1,64 m',
    ueln: '528003202200000',
    chip: '528210000000003',
    fokker: 'Stoeterij Haalstra',
    eigenaar: 'Stoeterij Haalstra',
    inteelt: '3,4%',
    keuringen: [{ jaar: 2022, titel: 'Veulenkeuring', resultaat: '1e premie' }],
    sport: 'Net zadelmak',
    korte: 'Vriendelijke jonge ruin, net zadelmak. Klinisch en röntgenologisch gekeurd.',
    beschrijving: 'Sytse is vorig najaar zadelmak gemaakt en laat zich heel prettig rijden. Hij is nieuwsgierig, makkelijk in de omgang en geschikt voor een amateurruiter die een jong paard verder wil opleiden.',
    stamboom: {
      vader: { naam: 'Jelte fan Haalstra', vader: { naam: 'Bauke 498', vader: 'Hessel 470', moeder: 'Gerbrich' }, moeder: { naam: 'Wytske fan Haalstra', vader: 'Douwe 452', moeder: 'Tsjikke' } },
      moeder: { naam: 'Ilse fan Haalstra', vader: { naam: 'Douwe 452', vader: 'Ritske 421', moeder: 'Lieuwkje' }, moeder: { naam: 'Baukje', vader: 'Sjoerd 402', moeder: 'Froukje' } },
    },
    fotos: [WM('Friese hengst.jpg'), WM('Friesian Stallion.jpg')],
    videos: [],
  },
  {
    id: 'anouk-fan-haalstra',
    voorbeeld: true,
    naam: 'Anouk fan Haalstra',
    categorie: 'jong',
    status: 'eigen',
    geslacht: 'Merrie',
    geboortedatum: '2025-04-11',
    ras: 'Fries paard',
    stamboek: 'KFPS — Veulenboek',
    predicaten: [],
    kleur: 'Zwart',
    stokmaat: '',
    ueln: '528003202500000',
    chip: '528210000000004',
    fokker: 'Stoeterij Haalstra',
    eigenaar: 'Stoeterij Haalstra',
    inteelt: '2,7%',
    keuringen: [{ jaar: 2025, titel: 'Veulenkeuring', resultaat: '1e premie' }],
    sport: '',
    korte: 'Veelbelovend merrieveulen uit onze kroonmerrie Ilse.',
    beschrijving: 'Anouk groeit op in de kudde met de andere jaarlingen. Ze heeft een opvallend ruime draf en een lieve, aanhankelijke aard.',
    stamboom: {
      vader: { naam: 'Jelte fan Haalstra', vader: { naam: 'Bauke 498', vader: 'Hessel 470', moeder: 'Gerbrich' }, moeder: { naam: 'Wytske fan Haalstra', vader: 'Douwe 452', moeder: 'Tsjikke' } },
      moeder: { naam: 'Ilse fan Haalstra', vader: { naam: 'Douwe 452', vader: 'Ritske 421', moeder: 'Lieuwkje' }, moeder: { naam: 'Baukje', vader: 'Sjoerd 402', moeder: 'Froukje' } },
    },
    fotos: [WM('Friesian Mare and Foal.jpg'), WM('Friesian horse.jpg')],
    videos: [],
  },
  {
    id: 'wietse-fan-haalstra',
    voorbeeld: true,
    naam: 'Wietse fan Haalstra',
    categorie: 'jong',
    status: 'verkocht',
    geslacht: 'Hengst',
    geboortedatum: '2023-05-30',
    ras: 'Fries paard',
    stamboek: 'KFPS — Veulenboek',
    predicaten: [],
    kleur: 'Zwart',
    stokmaat: '',
    ueln: '528003202300000',
    chip: '528210000000005',
    fokker: 'Stoeterij Haalstra',
    eigenaar: 'Particulier',
    inteelt: '3,0%',
    keuringen: [{ jaar: 2023, titel: 'Veulenkeuring', resultaat: '1e premie' }],
    sport: '',
    korte: 'Verkocht aan een fokker in Duitsland — we volgen hem met trots.',
    beschrijving: 'Wietse is verkocht als hengstenkandidaat. We houden zijn ontwikkeling nauw in de gaten en houden u hier op de hoogte.',
    stamboom: {
      vader: { naam: 'Jelte fan Haalstra', vader: { naam: 'Bauke 498', vader: 'Hessel 470', moeder: 'Gerbrich' }, moeder: { naam: 'Wytske fan Haalstra', vader: 'Douwe 452', moeder: 'Tsjikke' } },
      moeder: { naam: 'Femke fan Haalstra', vader: { naam: 'Tsjerk 486', vader: 'Bauke 498', moeder: 'Romke' }, moeder: { naam: 'Ilse fan Haalstra', vader: 'Douwe 452', moeder: 'Baukje' } },
    },
    fotos: [WM('Friesian horse trotting.jpg'), WM('Friesian Stallion.jpg')],
    videos: [],
  },
];
