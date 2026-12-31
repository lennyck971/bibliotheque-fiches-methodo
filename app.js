// app.js - JS Vanilla pour la bibliothèque de fiches méthodologiques

document.addEventListener('DOMContentLoaded', () => {
  // Sélecteurs du DOM
  const filtreCategorie = document.getElementById('filtre-categorie');
  const btnFiltrer = document.querySelector('.btn-filtrer');
  const cartes = document.querySelectorAll('.card-fiche');
  const messageVides = document.getElementById('message-vides');
  const contenuPrincipal = document.getElementById('contenu-principal');

  // État
  let fichesExplorees = {};

  function appliquerFiltre() {
    const valeurFiltre = filtreCategorie.value; // "" = tout, "presentations", "revisions", ou "projets"
    
    let visibleCount = 0;

    cartes.forEach(carte => {
      const classeCategorie = carte.classList.contains('card-' + valeurFiltre);
      if (valeurFiltre === '' || classeCategorie) {
        // Révéler la modale si présente, puis afficher la carte
        const modal = carte.querySelector('.modal-detalles');
        if (modal) {
          const overlay = modal.querySelector('.contenu-modal-overlay');
          overlay.addEventListener('click', () => fermerModal(modal));
          modal.style.display = 'none';
        }
        carte.style.display = '';
        visibleCount++;
      } else {
        // Cacher la modale et la carte
        const modal = carte.querySelector('.modal-detalles');
        if (modal) {
          const overlay = modal.querySelector('.contenu-modal-overlay');
          overlay.addEventListener('click', () => fermerModal(modal));
          modal.style.display = 'none';
        }
        carte.style.display = 'none';
      }
    });

    // Afficher le message de vides uniquement si 0 carte est visible
    if (visibleCount === 0) {
      messageVides.style.display = 'block';
    } else {
      messageVides.style.display = 'none';
    }
  }

  // Écouteurs de filtres
  function initialiserEcouleveursFiltres() {
    if (filtreCategorie) {
      filtreCategorie.addEventListener('change', () => appliquerFiltre());
    }
    if (btnFiltrer) {
      btnFiltrer.addEventListener('click', (e) => {
        e.preventDefault(); // Empêcher la soumission du formulaire
        appliquerFiltre();
      });
    }
  }

  function initialiserModales() {
    cartes.forEach(carte => {
      carte.addEventListener('click', (e) => {
        // Ne pas ouvrir la modale si l'utilisateur clique sur le bouton fermer ou le overlay
        if (e.target.classList.contains('btn-fermer-modal') || e.target.closest('.contenu-modal-overlay')) {
          return;
        }
        
        // Si la modale de cette carte est déjà ouverte, la fermer
        const modal = carte.querySelector('.modal-detalles');
        if (modal && modal.style.display === 'flex') {
          fermerModal(modal);
          return;
        }
        
        ouvrirModal(carte);
      });

      // Activation au clavier (Entrée/Espace)
      carte.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          ouvrirModal(carte);
        }
      });
    });

    // Écouteur global pour fermer avec la touche Escape (modifié)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modales = document.querySelectorAll('.modal-detalles');
        const modaleOuverte = Array.from(modales).find(m => m.style.display === 'flex' || m.classList.contains('est-ouverte'));
        if (modaleOuverte) {
          fermerModal(modaleOuverte);
        }
      }
    });
    
    // Écouteurs de fermeture (attachés une seule fois)
    document.querySelectorAll('.btn-fermer-modal').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const modal = btn.closest('.modal-detalles');
        if (modal) fermerModal(modal);
      });
    });

    document.querySelectorAll('.contenu-modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        e.stopPropagation();
        const modal = overlay.closest('.modal-detalles');
        if (modal) fermerModal(modal);
      });
    });
  }


  function ouvrirModal(carte) {
    const modal = carte.querySelector('.modal-detalles');
    const overlay = modal?.querySelector('.contenu-modal-overlay');
    
    if (modal && overlay) {
      modal.style.display = 'flex';
      modal.classList.add('est-ouverte');
      
      // Sauvegarder et incrémenter le compteur de fiches explorées
      const titreCard = carte.querySelector('.card-titre');
      const idModale = modal.id || 'modale-default';
      fichesExplorees[idModale] = (fichesExplorees[idModale] || 0) + 1;
      
      // Sauvegarder dans localStorage
      sauvegarderFichesExplorees();
      
      // Mettre à jour la jauge de progression
      mettreAJourBandeauProgression();
    }
  }

  function fermerModal(modal) {
    modal.style.display = 'none';
    
    const overlay = modal.querySelector('.contenu-modal-overlay');
    if (overlay) {
      overlay.removeEventListener('click', () => fermerModal(modal));
    }
  }

  function mettreAJourBandeauProgression() {
    const total = cartes.length;
    const explorees = Object.keys(fichesExplorees).length;
    const pourcentage = total > 0 ? Math.round((explorees / total) * 100) : 0;

    const gaugeDiv = document.getElementById('jauge-progression');
    if (gaugeDiv) {
      gaugeDiv.innerHTML = `
        <span class="jauge-texte">Fiches explorées : ${explorees} / ${total} (${pourcentage}%)</span>
        <div class="jauge-piste">
          <div class="jauge-liquide" style="width: ${pourcentage}%"></div>
        </div>
      `;
    }
  }

  function restaurerBandeauProgression() {
    // Charger depuis localStorage
    const sauvegarde = JSON.parse(localStorage.getItem('bibliotheque:fiches-explorees')) || {};
    fichesExplorees = sauvegarde;
    
    if (Object.keys(fichesExplorees).length > 0) {
      mettreAJourBandeauProgression();
    } else {
      const bandeauExistant = document.querySelector('.bandeau-progression');
      if (bandeauExistant && bandeauExistant.parentElement === contenuPrincipal) {
        contenuPrincipal.removeChild(bandeauExistant);
      }
    }
  }

  // Sauvegarder dans localStorage lorsqu'une fiche est ouverte
  function sauvegarderFichesExplorees() {
    if (contenuPrincipal && Object.keys(fichesExplorees).length > 0) {
      localStorage.setItem('bibliotheque:fiches-explorees', JSON.stringify(fichesExplorees));
    }
  }

  // Gestionnaire de l'ouverture de la modale des mentions (bouton dans le footer)
  const btnOuvrirMentions = document.querySelector('.btn-mentions');
  if (btnOuvrirMentions && !document.getElementById('modal-mentions')) {
    btnOuvrirMentions.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const modal = document.getElementById('modal-mentions');
      const overlay = modal?.querySelector('.contenu-modal-overlay');
      if (modal && overlay) {
        modal.style.display = 'flex';
        overlay.addEventListener('click', () => fermerModalMentions());
      }
    });
  }

  function fermerModalMentions() {
    const modal = document.getElementById('modal-mentions');
    if (modal) {
      modal.style.display = 'none';
      const overlay = modal.querySelector('.contenu-modal-overlay');
      overlay?.removeEventListener('click', () => fermerModalMentions());
    }
  }

  initialiserEcouleveursFiltres();

  // Intégration de la modale des mentions dans les gestionnaires globaux
  const modalMentions = document.getElementById('modal-mentions');
  
  // Écouteur Escape pour fermer la modale des mentions (en complément du code existant)
  if (modalMentions) {
    const overlayMentions = modalMentions.querySelector('.contenu-modal-overlay');
    if (overlayMentions) {
      overlayMentions.addEventListener('click', () => fermerModalMentions());
    }
    
    // Écouteur du bouton fermer de la modale des mentions
    const btnFermerMentions = modalMentions.querySelector('.btn-fermer-modal');
    if (btnFermerMentions) {
      btnFermerMentions.addEventListener('click', (e) => {
        e.stopPropagation();
        fermerModalMentions();
      });
    }
  }

  initialiserModales();
  
  // Appliquer le filtre initial et restaurer le bandeau de progression
  appliquerFiltre();
  restaurerBandeauProgression();

  // Bouton « Réinitialiser » : vide les fiches explorées et remet la jauge à 0 / 6
  const btnReinitialiser = document.getElementById('btn-reinitialiser');
  if (btnReinitialiser) {
    btnReinitialiser.addEventListener('click', () => {
      fichesExplorees = {};
      localStorage.removeItem('bibliotheque:fiches-explorees');
      mettreAJourBandeauProgression();
    });
  }
});
