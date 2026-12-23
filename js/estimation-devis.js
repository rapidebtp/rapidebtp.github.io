/* RAPIDE BTP – estimation rapide du gros œuvre (fourchette indicative ±5 %). Le devis détaillé est établi séparément. */
(function (g) {
  'use strict';
  var C = {villaR:[30937,83656,5037,1723,27177,-11921,13596,1323869],villaC:[23736,64816,3430,1801,19278,-8801,10110,1163594],
           duplexR:[62036,156964,262,-877,27865,-10991,12770,2989577],duplexC:[45795,116644,556,42,19899,-7991,9545,2397975]};
  var PRIX = {villa: 30000, duplex: 50000}, ETUDES = {villa: 500000, duplex: 1000000}, K = 1.25;
  function estimation(type, pieces, realise, ouvertures, options) {
    var etudes = !(options && options.etudes === false);
    var niv = [0, 0], peri = 0, np = 0;
    pieces.forEach(function (p) { var L = +p.longueur, l = +p.largeur; if (!(L > 0 && l > 0)) return; np++;
      var n = type === 'duplex' && +p.niveau === 1 ? 1 : 0; niv[n] += L * l; if (!n) peri += 2 * (L + l); });
    var sp = niv[0] + niv[1], E = Math.max(niv[0], niv[1]) * K, Pext = 4 * Math.sqrt(E) * 1.12;
    var W = Pext + Math.max(0, (peri - 4 * Math.sqrt(niv[0] || 1)) / 2) * 0.9;
    var ov = (ouvertures || []).filter(function (o) { return +o.largeur > 0 && +o.hauteur > 0 && +o.nombre > 0; });
    if (!ov.length) ov = [{largeur:.9,hauteur:2.1,nombre:1},{largeur:.8,hauteur:2.1,nombre:np},{largeur:1.2,hauteur:1.1,nombre:np}];
    var so = 0, lo = 0; ov.forEach(function (o) { so += o.largeur * o.hauteur * o.nombre; lo += (+o.largeur + .4) * o.nombre; });
    var c = C[type + (realise ? 'R' : 'C')], f = [E, W, Pext, Math.sqrt(E), np, so, lo, 1], t = 0;
    for (var i = 0; i < 8; i++) t += f[i] * c[i];
    if (etudes) t += ETUDES[type];
    var r = function (x) { return Math.round(x / 10000) * 10000; };
    return {surfacePieces: Math.round(sp * 100) / 100, surfaceConstruite: Math.round(sp * K * 100) / 100, total: t,
            min: r(t * .95), max: r(t * 1.05), prixDevis: PRIX[type], etudes: etudes ? ETUDES[type] : 0};
  }
  g.RapideDevis = {estimation: estimation};
})(this);
