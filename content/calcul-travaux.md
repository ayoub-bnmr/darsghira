---
title: Calculer la peinture et le carrelage d'une pièce
description: Longueur, largeur, hauteur : la quantité de peinture, de carrelage et de plinthes d'une pièce, calculée à partir de vos propres mesures, avant d'aller acheter.
slug: calcul-travaux
layout: article
date: 2026-12-24
updated: 2026-12-24
priority: 0.8
changefreq: monthly
script: assets/calc-travaux.js
---
<p class="lead">La question qui coûte de l'argent dans un petit appartement n'est pas « quelle couleur ? » mais « combien ? ». Un pot de peinture en trop reste au garage, un carton de carrelage en moins arrête le chantier au milieu du sol. Ce calcul prend vos mesures et sort les quantités, avant que vous n'alliez acheter.</p>

<form id="calc" class="card" autocomplete="off">
<h2>Vos mesures</h2>
<div class="grid">
<label>Longueur de la pièce (m)<input id="c-l" type="number" min="0" step="0.01" value="3.5" inputmode="decimal"></label>
<label>Largeur de la pièce (m)<input id="c-w" type="number" min="0" step="0.01" value="2.8" inputmode="decimal"></label>
<label>Hauteur sous plafond (m)<input id="c-h" type="number" min="0" step="0.01" value="2.6" inputmode="decimal"></label>
<label>Portes (nombre)<input id="c-doors" type="number" min="0" step="1" value="1" inputmode="numeric"></label>
<label>Surface d'une porte (m²)<input id="c-doora" type="number" min="0" step="0.1" value="1.6" inputmode="decimal"></label>
<label>Fenêtres (nombre)<input id="c-wins" type="number" min="0" step="1" value="1" inputmode="numeric"></label>
<label>Surface d'une fenêtre (m²)<input id="c-wina" type="number" min="0" step="0.1" value="1.5" inputmode="decimal"></label>
<label>Couches de peinture<input id="c-coats" type="number" min="1" step="1" value="2" inputmode="numeric"></label>
<label>Rendement de la peinture (m²/L)<input id="c-cover" type="number" min="0" step="0.5" value="10" inputmode="decimal"></label>
<label>Chute de carrelage (%)<input id="c-waste" type="number" min="0" step="1" value="10" inputmode="numeric"></label>
<label>Surface d'un carton de carrelage (m²)<input id="c-box" type="number" min="0" step="0.01" value="1.44" inputmode="decimal"></label>
</div>
</form>

<div id="calc-out" class="card" aria-live="polite"></div>

<h2>Comment lire le résultat</h2>
<ul>
<li><strong>La surface murale n'est pas 4 × la surface au sol.</strong> On prend le périmètre (2 × (longueur + largeur)) multiplié par la hauteur, puis on retire les portes et les fenêtres. C'est l'erreur la plus fréquente, et elle se paie en pots en trop.</li>
<li><strong>La peinture se calcule en litres, pas en pots.</strong> Le rendement est écrit au dos du pot : un pot couvre rarement la surface qu'on imagine. Avec deux couches, on double la quantité.</li>
<li><strong>Le carrelage se commande avec une chute.</strong> Dix pour cent couvre les coupes, les angles et une casse. Moins, et vous retournez au magasin pour un carton d'une autre série, avec une nuance qui ne correspond plus.</li>
<li><strong>Les plinthes se comptent en mètres linéaires</strong>, en retirant la largeur des portes : une porte de 90 cm, c'est presque un mètre de plinthe en moins.</li>
</ul>

<h2>Ce que ce calcul ne fait pas</h2>
<p>Il ne donne pas de prix : les tarifs de la peinture et du carrelage changent d'un magasin à l'autre et d'une ville à l'autre, et un prix écrit ici serait faux dans quinze jours. Il ne remplace pas non plus le métré d'un carreleur pour une pièce avec plusieurs angles ou une pose en diagonale, où la chute réelle dépasse souvent dix pour cent.</p>

<p>Pour la partie travaux elle-même, voyez <a href="/renovation/">ce qui se fait soi-même et ce qui ne se fait pas</a>, et pour le rangement d'une petite pièce, <a href="/rangement/">les solutions de rangement</a>.</p>
