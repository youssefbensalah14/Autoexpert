<?php
// AutoExpert — catalogue et comparateur automobile (projet pédagogique)
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="AutoExpert : explorez les marques, consultez les fiches techniques et comparez les voitures.">
  <title>AutoExpert — Catalogue automobile & comparateur</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
<header class="header" id="accueil">
  <a class="brand" href="#accueil" aria-label="AutoExpert accueil"><span class="brand-mark">A</span><span>Auto<span class="brand-light">Expert</span></span></a>
  <nav class="nav" id="mainNav"><a class="active" href="#accueil">Accueil</a><a href="#catalogue">Catalogue</a><a href="#marques">Marques</a><a href="#comparateur">Comparateur</a><a href="#apropos">À propos</a></nav>
  <a class="header-cta" href="#catalogue">Explorer le catalogue <span>↗</span></a>
  <button class="menu-toggle" id="menuToggle" aria-label="Ouvrir le menu">☰</button>
</header>
<main>
  <section class="hero">
    <div class="hero-copy">
      <div class="eyebrow"><span class="eyebrow-dot"></span> LE GUIDE AUTOMOBILE</div>
      <h1>Toutes les voitures.<br><em>Un seul endroit.</em></h1>
      <p>Découvrez les marques, explorez les modèles et comparez leurs caractéristiques pour trouver le véhicule qui vous correspond.</p>
      <div class="hero-actions"><a class="btn btn-primary" href="#catalogue">Explorer les modèles <span>→</span></a><a class="text-link" href="#comparateur">Lancer une comparaison <span>↗</span></a></div>
      <div class="hero-stats"><div><strong id="brandStat">30</strong><span>Marques</span></div><i></i><div><strong id="modelStat">150</strong><span>Modèles</span></div><i></i><div><strong>100%</strong><span>Consultation gratuite</span></div></div>
    </div>
    <div class="hero-visual"><div class="hero-image"></div><div class="hero-image-shade"></div><div class="hero-caption"><span>01 / AUTOEXPERT</span><strong>Choisissez en connaissance de cause.</strong></div><div class="hero-vertical">CONSULTER · COMPARER · DÉCOUVRIR</div></div>
  </section>

  <section class="quick-search" aria-label="Recherche rapide">
    <div class="search-intro"><span class="mini-label">TROUVER UN MODÈLE</span><strong>Quelle voiture recherchez-vous ?</strong></div>
    <label class="search-field"><span>⌕</span><input id="searchInput" type="search" placeholder="Ex. BMW X3, Peugeot 3008, hybride..."></label>
    <label class="select-field"><span>Marque</span><select id="brandFilter"><option value="all">Toutes les marques</option></select></label>
    <button class="search-button" id="searchButton">Rechercher <span>→</span></button>
  </section>

  <section class="brands-section" id="marques">
    <div class="brands-heading"><div><div class="eyebrow">LES CONSTRUCTEURS</div><h2>Explorez par <em>marque.</em></h2></div><span>Des références internationales réunies dans un même catalogue.</span></div>
    <div class="brand-rail" id="brandRail"></div>
  </section>

  <section class="section catalogue-section" id="catalogue">
    <div class="section-heading"><div><div class="eyebrow">LE CATALOGUE AUTO</div><h2>Trouvez votre <em>prochaine voiture.</em></h2><p>Consultez les fiches techniques et découvrez les différences entre les modèles.</p></div><div class="catalogue-count"><strong id="resultCount">150</strong><span>modèles au catalogue</span></div></div>
    <div class="filter-panel">
      <div class="filter-chips" id="brandChips"><button class="chip selected" data-brand="all">Toutes les marques</button></div>
      <div class="filter-tools"><label class="tool-select"><span>Carburant</span><select id="fuelFilter"><option value="all">Tous</option><option>Essence</option><option>Diesel</option><option>Hybride</option><option>Hybride rechargeable</option><option>Électrique</option></select></label><label class="tool-select"><span>Catégorie</span><select id="bodyFilter"><option value="all">Toutes</option><option>Berline</option><option>SUV</option><option>Citadine</option><option>Compacte</option><option>Coupé</option><option>Pick-up</option><option>Familiale</option><option>Tout-terrain</option></select></label><label class="tool-select"><span>Trier par</span><select id="sortSelect"><option value="name">Nom (A–Z)</option><option value="priceAsc">Prix croissant</option><option value="priceDesc">Prix décroissant</option><option value="power">Puissance</option></select></label></div>
    </div>
    <div class="catalogue-meta"><span id="catalogueMessage">Parcourez notre sélection de modèles.</span><button class="reset-link" id="resetFilters">Réinitialiser les filtres</button></div>
    <div class="car-grid" id="carGrid"></div>
    <div class="empty-state" id="emptyState" hidden><span>⌕</span><h3>Aucun modèle trouvé</h3><p>Essayez une autre recherche ou modifiez les filtres.</p><button class="btn btn-outline" id="resetEmpty">Réinitialiser les filtres</button></div>
  </section>

  <section class="compare-banner" id="comparateur"><div class="compare-copy"><div class="eyebrow light">LE COMPARATEUR AUTOEXPERT</div><h2>Les différences<br><em>font le bon choix.</em></h2><p>Comparez jusqu'à trois véhicules côte à côte : motorisation, puissance, transmission, consommation et prix indicatif.</p><a href="#catalogue" class="btn btn-white">Sélectionner des voitures <span>→</span></a></div><div class="compare-art"><div class="compare-orbit orbit-one"></div><div class="compare-orbit orbit-two"></div><div class="compare-label label-a">01 <span>MODÈLE A</span></div><div class="compare-label label-b">02 <span>MODÈLE B</span></div><div class="compare-vs">VS</div></div></section>

  <section class="compare-section section"><div class="section-heading compare-title"><div><div class="eyebrow">COMPARAISON DÉTAILLÉE</div><h2>Vos modèles <em>face à face.</em></h2><p>Ajoutez des voitures depuis le catalogue pour afficher leurs caractéristiques côte à côte.</p></div><span class="compare-limit">0 / 3 sélectionnées</span></div>
    <div class="compare-placeholder" id="comparePlaceholder"><div class="placeholder-icon">⇄</div><strong>Votre comparatif apparaîtra ici</strong><span>Choisissez au moins une voiture dans le catalogue.</span><a href="#catalogue" class="text-link">Voir les voitures →</a></div>
    <div class="comparison-table-wrap" id="comparisonWrap" hidden><div class="comparison-top"><strong>Tableau comparatif</strong><button class="clear-compare" id="clearCompare">Tout effacer ×</button></div><div id="comparisonTable"></div></div>
  </section>

  <section class="about-section" id="apropos"><div class="about-symbol">A<span>.</span></div><div><div class="eyebrow">À PROPOS D'AUTOEXPERT</div><h2>L'automobile, <em>en toute clarté.</em></h2><p>AutoExpert est un site de consultation automobile conçu dans le cadre d'un projet académique. Il permet de découvrir les marques et les modèles, de consulter leurs principales caractéristiques et de comparer plusieurs véhicules. Le site ne propose ni vente ni réservation.</p></div><div class="about-note"><strong>À savoir</strong><span>Les prix et certaines données techniques sont indicatifs et servent à la démonstration du comparateur. Vérifiez toujours les fiches constructeur pour les données officielles.</span></div></section>
</main>
<footer><a class="brand footer-brand" href="#accueil"><span class="brand-mark">A</span><span>Auto<span class="brand-light">Expert</span></span></a><span>© 2026 AutoExpert — Projet académique de consultation automobile.</span><a href="#accueil">Retour en haut ↑</a></footer>
<div class="toast" id="toast" role="status"></div>
<div class="modal-backdrop" id="carModal" hidden><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><button class="modal-close" id="modalClose" aria-label="Fermer">×</button><div id="modalContent"></div></div></div>
<script src="script.js"></script>
</body>
</html>
