(function () {
  var f = document.getElementById('calc');
  if (!f) return;
  var out = document.getElementById('calc-out');
  function n(id) { var v = parseFloat((document.getElementById(id) || {}).value); return isNaN(v) ? 0 : v; }
  function r(x, d) { var p = Math.pow(10, d === undefined ? 2 : d); return Math.round(x * p) / p; }
  function fmt(x, d) { return r(x, d).toLocaleString('fr-FR', { minimumFractionDigits: d === undefined ? 2 : d, maximumFractionDigits: d === undefined ? 2 : d }); }

  function calc() {
    var L = n('c-l'), W = n('c-w'), H = n('c-h');
    if (L <= 0 || W <= 0 || H <= 0) { out.innerHTML = '<p class="meta">Entrez la longueur, la largeur et la hauteur de la pièce.</p>'; return; }
    var doors = n('c-doors'), doorA = n('c-doora');
    var wins = n('c-wins'), winA = n('c-wina');
    var coats = n('c-coats'), cover = n('c-cover');
    var waste = n('c-waste'), box = n('c-box');

    var floor = L * W;
    var gross = 2 * (L + W) * H;
    var openings = doors * doorA + wins * winA;
    var walls = Math.max(0, gross - openings);
    var ceiling = floor;
    var litres = cover > 0 ? (walls * coats) / cover : 0;
    var litresCeil = cover > 0 ? (ceiling * coats) / cover : 0;
    var tile = floor * (1 + waste / 100);
    var boxes = box > 0 ? Math.ceil(tile / box) : 0;
    var skirt = Math.max(0, 2 * (L + W) - doors * 0.9);

    var rows = [
      ['Surface au sol', fmt(floor) + ' m²'],
      ['Surface du plafond', fmt(ceiling) + ' m²'],
      ['Surface murale brute', fmt(gross) + ' m²'],
      ['Ouvertures à déduire', '− ' + fmt(openings) + ' m²'],
      ['Surface murale à peindre', fmt(walls) + ' m²'],
      ['Peinture pour les murs (' + coats + ' couches)', cover > 0 ? fmt(litres, 1) + ' L, soit ' + Math.ceil(litres / 5) + ' pots de 5 L' : 'entrez le rendement du pot'],
      ['Peinture si vous peignez aussi le plafond', cover > 0 ? fmt(litres + litresCeil, 1) + ' L' : '—'],
      ['Carrelage au sol (+' + waste + ' % de chute)', fmt(tile) + ' m²'],
      ['Cartons de carrelage', box > 0 ? boxes + ' cartons' : 'entrez la surface d’un carton'],
      ['Plinthes (périmètre moins les portes)', fmt(skirt, 1) + ' m linéaires']
    ];
    var html = '<table class="table-wrap"><tbody>';
    for (var i = 0; i < rows.length; i++) {
      html += '<tr><th scope="row">' + rows[i][0] + '</th><td>' + rows[i][1] + '</td></tr>';
    }
    html += '</tbody></table>';
    html += '<p class="meta">Tout est calculé à partir de vos mesures. Les surfaces de porte (1,6 m²), de fenêtre (1,5 m²), le rendement de la peinture et la chute de carrelage sont des valeurs de départ : remplacez-les par celles de vos produits.</p>';
    out.innerHTML = html;
  }

  f.addEventListener('input', calc);
  f.addEventListener('submit', function (e) { e.preventDefault(); calc(); });
  calc();
})();
