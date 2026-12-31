/*
 * Carrousel des portraits - remplace les animations Flash bando*.swf.
 *
 * Dans la page :
 *   <div class="carrousel" data-fiches="13 34 2 39"></div>
 * data-fiches donne les numeros de fiche, dans l'ordre d'affichage.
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

  // Fichiers qui ne suivent pas la convention de nommage
  var IMAGES = { 4: 'f4p2p.jpg', 6: 'f6p2p.jpg', 14: 'c14p1p.jpg' };
  var PAGES = { 1: 'fiche1.html' };

  var PAS = 88;         // largeur d'une vignette (83) + espace (5)
  var VITESSE = 24 / 60; // px/s par px d'ecart au centre (Flash : ecart / 60 a 24 images/s)
  var REPOS = -20;      // px/s quand la souris n'est pas sur la bande
  var SEUIL_GLISSER = 6; // px avant de considerer un toucher comme un glissement

  var mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)');

  function creerVignette(numero, avecLien, estCopie) {
    var lignes = PORTRAITS[numero];
    var vignette = document.createElement(avecLien ? 'a' : 'span');
    vignette.className = 'carrousel-vignette';
    if (avecLien) {
      vignette.href = PAGES[numero] || 'fiche' + numero + '.htm';
      vignette.draggable = false;
      if (estCopie) vignette.tabIndex = -1;
    }

    var image = document.createElement('img');
    image.src = 'images_fiches/imagesfiche' + numero + '/' +
      (IMAGES[numero] || 'f' + numero + 'p1p.jpg');
    image.width = 83;
    image.height = 60;
    image.alt = '';
    image.draggable = false;
    vignette.appendChild(image);

    var nom = document.createElement('span');
    nom.className = 'carrousel-nom';
    var texte = document.createElement('span');
    texte.textContent = lignes.join('\n');
    nom.appendChild(texte);
    vignette.appendChild(nom);
    return vignette;
  }

  function creerCarrousel(racine) {
    var numeros = racine.getAttribute('data-fiches').split(/\s+/).filter(function (n) {
      return PORTRAITS[n];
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
        groupe.appendChild(creerVignette(n, avecLiens, c > 0));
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
      .call(document.querySelectorAll('.carrousel[data-fiches]'), creerCarrousel)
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
