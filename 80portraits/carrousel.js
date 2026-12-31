/*
 * Carrousel des portraits et des carnets - remplace les animations Flash
 * bando*.swf des dossiers 80portraits et carnets.
 *
 * Dans la page :
 *   <div class="carrousel" data-fiches="13 34 2 39"></div>
 *   <div class="carrousel" data-carnets="1 2 3 4"></div>
 * Les numeros de fiche ou de carnet sont donnes dans l'ordre d'affichage.
 * Ajouter data-liens="non" pour des vignettes non cliquables.
 *
 * Comme dans l'original, la bande suit la souris : plus on s'eloigne du
 * centre, plus elle defile vite, et elle boucle sans fin.
 */
(function () {
  'use strict';

  // Numero de fiche : lignes du nom affiche au survol
  var PORTRAITS = {
    1: ["François", "Lemarchand"],
    2: ["Geneviève", "Ferrone"],
    3: ["Jacques", "Baratier"],
    4: ["Alain", "Mathys"],
    5: ["Hanh", "Hà"],
    6: ["Tristan", "Lecomte"],
    7: ["Thierry", "Kazazian"],
    8: ["Eric", "Julien"],
    9: ["Victor", "Fereira"],
    10: ["Peter", "Malaise"],
    11: ["Mirjam", "Van Oers"],
    12: ["Peter", "Koppert"],
    13: ["Dominique", "Bidou"],
    14: ["Aloys", "Wobben"],
    15: ["Lise", "Kingo"],
    16: ["Jorgen", "Christensen"],
    17: ["Jan Peter", "Bergkvist"],
    18: ["Peter", "Eigen"],
    19: ["Anton Von", "Faber-Castell"],
    20: ["Karl", "Stützle"],
    21: ["Ivan", "Botchukov"],
    22: ["Ravi", "Agarwal"],
    23: ["Deepak", "Nirula"],
    24: ["Moni", "Malhoutra"],
    25: ["Bunker", "Roy"],
    26: ["Anil", "Gupta"],
    27: ["Meenakshi", "Shukla"],
    28: ["Elaben", "Bhatt"],
    29: ["Dr. V"],
    30: ["Sulo Shah"],
    31: ["Chandra", "Gurung"],
    32: ["Anil", "Chitrakar"],
    33: ["Muhammad", "Yunus"],
    34: ["MM Sinha et", "Enayetullah"],
    35: ["Suraiya", "Haque"],
    36: ["Allen Chan"],
    37: ["Sissaliao", "Svengsuka"],
    38: ["Zhang", "Yue"],
    39: ["Takao", "Furuno"],
    40: ["Makoto", "Murase"],
    41: ["Amory", "Lovins"],
    42: ["Yusuke", "Saraya"],
    43: ["Paul", "Hawken"],
    44: ["Dov", "Charney"],
    45: ["Tom", "Dinwoodie"],
    46: ["Mike", "Hannigan"],
    47: ["Paul", "Rice"],
    48: ["David", "Green"],
    49: ["Neil", "Peterson"],
    50: ["Janine", "Benyus"],
    51: ["Lester", "Brown"],
    52: ["William", "Mc Donough"],
    53: ["Bill", "Drayton"],
    54: ["Gary", "Hirshberg"],
    55: ["Oliver", "Peoples"],
    56: ["Amy", "Domini"],
    57: ["Dennis", "Meadows"],
    58: ["Ray", "Anderson"],
    59: ["Tang", "Xiaoli"],
    60: ["Maurice", "Strong"],
    61: ["Pati", "Ruiz Corzo"],
    62: ["Hector", "Marcelli"],
    63: ["Guy et Neca", "Marcovaldi"],
    64: ["Rodrigo", "Baggio"],
    65: ["Jaime", "Lerner"],
    67: ["Hernando", "de Soto"],
    68: ["Beverley", "Moodie"],
    69: ["Garth", "Japhet"],
    70: ["Marianne", "Knuth"],
    71: ["Sebastian", "Chuwa"],
    72: ["Peter", "Wahome"],
    73: ["Wangari", "Maathai"],
    74: ["Nick", "Moon"],
    75: ["Carlo", "Petrini"]
  };

  // Numero de carnet : lignes affichees au survol.
  // index1 et index2 renvoient vers les pages de carnets precedentes.
  var CARNETS = {
    1: ["1 Départ"],
    2: ["2 Pique", "Nique"],
    3: ["3 Champs", "de Mars"],
    4: ["4", "Luxembourg"],
    5: ["5 Belgique"],
    6: ["6 Delft", "Hollande"],
    7: ["7 Amsterdam", "Hollande"],
    8: ["8", "Danemark"],
    9: ["9 Suède"],
    10: ["10 Norvège"],
    11: ["11", "Allemagne"],
    12: ["12", "Cul du Bois"],
    13: ["13", "Slovénie"],
    14: ["14", "Croatie 1/2"],
    15: ["15", "Croatie 2/2"],
    16: ["16", "Serbie"],
    17: ["17", "Bulgarie"],
    18: ["18", "Istanbul"],
    19: ["19", "Istanbul", "Portraits"],
    20: ["20", "Cappadoce"],
    21: ["21", "Côte Turque"],
    22: ["22", "Ephèse et", "Pamukkale"],
    23: ["23", "Spécial", "Cocotte"],
    24: ["24", "Inde", "du Nord"],
    25: ["25", "Inde", "Portraits"],
    26: ["26", "Inde", "Rajasthan"],
    27: ["27", "Roland", "kidnapé..."],
    28: ["28", "Bombay"],
    29: ["29", "Inde", "Goa"],
    30: ["30", "Roland", "à la Plage"],
    31: ["31", "Madurai", "Kerala"],
    32: ["32", "Kerala", "Cap Comorin"],
    33: ["33", "Chennai", "Calcutta"],
    34: ["34", "Benares"],
    35: ["35", "Au pays ...", "de Gandhi..."],
    36: ["36", "Népal", "Katmandu"],
    37: ["37", "Népal", "Hyend'ja"],
    38: ["38", "Népal", "Annapurnas"],
    39: ["39", "Bangladesh", "Dacca"],
    40: ["40", "Thaïlande"],
    41: ["41", "Laos", "Vientiane"],
    42: ["42", "Laos", "Portraits"],
    43: ["43", "Laos", "Petits riens..."],
    44: ["44 Laos", "Luang", "Prabang"],
    45: ["45", "Cambodge", "Angkor"],
    46: ["46", "Cambodge", "Portraits"],
    47: ["47", "Cambodge", "Sud"],
    48: ["48", "Vietnam", "Saigon"],
    49: ["49", "Vietnam", "Cao Daï"],
    50: ["50", "Vietnam", "Hoi An Hué"],
    51: ["51", "Vietnam", "Sapa"],
    52: ["52", "Chine"],
    53: ["53", "Japon", "Tokyo"],
    54: ["54", "Japon", "Portraits"],
    55: ["55", "USA", "Yosemite"],
    56: ["56", "USA", "San Francisco"],
    57: ["57", "USA", "Yellowstone"],
    58: ["58", "USA", "Washington"],
    59: ["59", "USA", "New York"],
    60: ["60", "Canada", "Quebec"],
    61: ["61", "Canada", "Montreal"],
    62: ["62", "USA", "Floride"],
    63: ["63", "Mexique", "Mexico"],
    64: ["64", "Mexique", "Chiapas"],
    65: ["65", "Mexique", "Yucatan"],
    66: ["66", "Venezuela", "Merida"],
    67: ["67", "Venezuela", "Los Roques"],
    68: ["68", "Brésil", "Manaus"],
    69: ["69", "Brésil", "Nordeste"],
    70: ["70", "Bresil", "Portraits"],
    71: ["71", "Bresil", "Recette"],
    72: ["72", "Bresil", "Nordeste"],
    73: ["73", "Bresil", "Sao Paulo"],
    74: ["74", "Bresil", "Paraty"],
    75: ["75", "Bresil", "Rio"],
    76: ["76", "Bresil", "Sao Paulo"],
    77: ["77", "Bresil", "Sao Paulo"],
    78: ["78", "Afrique", "du Sud"],
    79: ["79", "Afrique", "du Sud"],
    80: ["80", "Swaziland"],
    81: ["81", "Afrique", "du Sud"],
    82: ["82", "Botswana", "Kalahari"],
    83: ["83", "Zimbabwe", "Bulawayo"],
    84: ["84", "Zimbabwe", "Masvingo"],
    85: ["85", "Zimbabwe", "Gutu Nyanga"],
    86: ["86", "Zambie", "Animaux"],
    87: ["87", "Zambie", "Chutes Victoria"],
    88: ["88", "Tanzanie", "Dar Es Salaam"],
    89: ["89", "Zanzibar", "Portraits"],
    90: ["90", "Zanzibar", "Côte Est"],
    91: ["91", "Kenya", "Portraits"],
    92: ["92", "Kenya", "Watamu"],
    93: ["93", "Kenya", "Mt Kenya I"],
    94: ["94", "Kenya", "Mt Kenya II"],
    95: ["95", "Spéciale", "Roland"],
    96: ["96 & 97", "Best of", "Photos"],
    index1: ["(...)", "Anciens", "Carnets"],
    index2: ["(...)", "Carnets", "Précédents..."]
  };

  // Fichiers qui ne suivent pas la convention de nommage
  var IMAGES_PORTRAITS = { 4: 'f4p2p.jpg', 6: 'f6p2p.jpg', 14: 'c14p1p.jpg' };
  var PAGES_PORTRAITS = { 1: 'fiche1.html' };
  var IMAGES_CARNETS = {
    39: 'imagescarnet39/c39p1P.jpg',
    62: 'imagescarnet62/f62p1p.jpg',
    95: 'imagescarnet96/c96p1p.jpg',
    96: 'imagescarnet3/c3p1p.jpg',
    index1: 'imagescarnet1/c1p1p.jpg',
    index2: 'imagescarnet1/c1p1p.jpg'
  };
  var PAGES_CARNETS = { index1: 'index1.html', index2: 'index2.html' };

  var SERIES = {
    'data-fiches': {
      noms: PORTRAITS,
      image: function (n) {
        return 'images_fiches/imagesfiche' + n + '/' +
          (IMAGES_PORTRAITS[n] || 'f' + n + 'p1p.jpg');
      },
      page: function (n) { return PAGES_PORTRAITS[n] || 'fiche' + n + '.htm'; }
    },
    'data-carnets': {
      noms: CARNETS,
      image: function (n) {
        return 'images_carnet/' +
          (IMAGES_CARNETS[n] || 'imagescarnet' + n + '/c' + n + 'p1p.jpg');
      },
      page: function (n) { return PAGES_CARNETS[n] || 'carnet' + n + '.htm'; },
      // Les carnets s'ouvrent dans une petite fenetre, comme a l'origine
      fenetre: function (n) { return !PAGES_CARNETS[n]; }
    }
  };

  var PAS = 88;         // largeur d'une vignette (83) + espace (5)
  var VITESSE = 24 / 60; // px/s par px d'ecart au centre (Flash : ecart / 60 a 24 images/s)
  var REPOS = -20;      // px/s quand la souris n'est pas sur la bande
  var SEUIL_GLISSER = 6; // px avant de considerer un toucher comme un glissement

  var mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)');

  function ouvrirFenetre(e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var fenetre = window.open(e.currentTarget.href, '',
      'width=650,height=450,left=0,top=0,scrollbars=yes,resizable=yes');
    if (fenetre) e.preventDefault(); // sinon le lien s'ouvre dans un onglet
  }

  function creerVignette(serie, numero, avecLien, estCopie) {
    var vignette = document.createElement(avecLien ? 'a' : 'span');
    vignette.className = 'carrousel-vignette';
    if (avecLien) {
      vignette.href = serie.page(numero);
      if (serie.fenetre && serie.fenetre(numero)) {
        vignette.target = '_blank';
        vignette.addEventListener('click', ouvrirFenetre);
      }
      vignette.draggable = false;
      if (estCopie) vignette.tabIndex = -1;
    }

    var image = document.createElement('img');
    image.src = serie.image(numero);
    image.width = 83;
    image.height = 60;
    image.alt = '';
    image.draggable = false;
    vignette.appendChild(image);

    var nom = document.createElement('span');
    nom.className = 'carrousel-nom';
    var texte = document.createElement('span');
    texte.textContent = serie.noms[numero].join('\n');
    nom.appendChild(texte);
    vignette.appendChild(nom);
    return vignette;
  }

  function creerCarrousel(racine) {
    var attribut = racine.hasAttribute('data-carnets') ? 'data-carnets' : 'data-fiches';
    var serie = SERIES[attribut];
    var numeros = racine.getAttribute(attribut).split(/\s+/).filter(function (n) {
      return serie.noms[n];
    });
    if (!numeros.length) return null;

    var avecLiens = racine.getAttribute('data-liens') !== 'non';
    var largeur = racine.clientWidth;
    var periode = numeros.length * PAS;
    var position = 0;
    var vitesse = 0;
    var cible = null;    // vitesse demandee par la souris, null au repos
    var auClavier = false;
    var glisse = null;
    var vientDeGlisser = false;

    var bande = document.createElement('div');
    bande.className = 'carrousel-bande';
    var copies = Math.ceil(largeur / periode) + 1;
    for (var c = 0; c < copies; c++) {
      var groupe = document.createElement('div');
      groupe.className = 'carrousel-groupe';
      if (c) groupe.setAttribute('aria-hidden', 'true');
      numeros.forEach(function (n) {
        groupe.appendChild(creerVignette(serie, n, avecLiens, c > 0));
      });
      bande.appendChild(groupe);
    }
    racine.appendChild(bande);

    function placer(x) {
      position = ((x % periode) - periode) % periode; // toujours dans ]-periode, 0]
      bande.style.transform = 'translate3d(' + position + 'px,0,0)';
    }

    racine.addEventListener('pointermove', function (e) {
      if (glisse && e.pointerId === glisse.id) {
        var ecart = e.clientX - glisse.x;
        if (Math.abs(ecart) > SEUIL_GLISSER) vientDeGlisser = true;
        if (vientDeGlisser) placer(glisse.position + ecart);
      } else if (e.pointerType === 'mouse') {
        var cadre = racine.getBoundingClientRect();
        cible = -(e.clientX - cadre.left - cadre.width / 2) * VITESSE;
        auClavier = false;
      }
    });
    racine.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') cible = null;
    });

    // Ecran tactile : on fait glisser la bande au doigt
    racine.addEventListener('pointerdown', function (e) {
      vientDeGlisser = false;
      auClavier = false;
      if (e.pointerType !== 'mouse') {
        glisse = { id: e.pointerId, x: e.clientX, position: position };
      }
    });
    function lacher(e) {
      if (glisse && e.pointerId === glisse.id) glisse = null;
    }
    window.addEventListener('pointerup', lacher);
    window.addEventListener('pointercancel', lacher);
    racine.addEventListener('click', function (e) {
      if (vientDeGlisser) e.preventDefault();
      vientDeGlisser = false;
    }, true);

    // Clavier : la bande s'arrete et montre la vignette active
    racine.addEventListener('focusin', function (e) {
      if (!e.target.matches(':focus-visible')) return;
      auClavier = true;
      racine.scrollLeft = 0;
      placer(largeur / 2 - PAS / 2 - e.target.offsetLeft);
    });
    racine.addEventListener('focusout', function () { auClavier = false; });

    placer(0);

    return function avancer(dt) {
      if (glisse || auClavier) { vitesse = 0; return; }
      var voulue = cible !== null ? cible : (mouvementReduit.matches ? 0 : REPOS);
      vitesse += (voulue - vitesse) * Math.min(1, dt * 8);
      placer(position + vitesse * dt);
    };
  }

  function demarrer() {
    var animations = Array.prototype.map
      .call(document.querySelectorAll('.carrousel[data-fiches], .carrousel[data-carnets]'), creerCarrousel)
      .filter(Boolean);
    if (!animations.length) return;

    var precedent = performance.now();
    requestAnimationFrame(function image(maintenant) {
      // dt plafonne : pas de saut au retour sur un onglet mis en veille
      var dt = Math.max(0, Math.min(0.1, (maintenant - precedent) / 1000));
      precedent = maintenant;
      animations.forEach(function (avancer) { avancer(dt); });
      requestAnimationFrame(image);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', demarrer);
  } else {
    demarrer();
  }
})();
