// Camping La Rive aux Hérons — site de démonstration. Aucun appel réseau.
(function () {
  var bouton = document.querySelector('.menu-bouton');
  var menu = document.getElementById('menu');
  if (bouton && menu) {
    bouton.addEventListener('click', function () {
      var ouvert = menu.classList.toggle('ouvert');
      bouton.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    });
  }
  var formulaire = document.getElementById('form-contact');
  if (formulaire) {
    formulaire.addEventListener('submit', function (e) {
      e.preventDefault(); // formulaire de démonstration : rien n'est envoyé
      var retour = document.getElementById('retour-formulaire');
      if (retour) { retour.classList.add('visible'); }
    });
  }
})();
