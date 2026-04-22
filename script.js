/* ============================================================
   GÉNÉRATEUR DE TABLES DE MULTIPLICATION
   script.js — ES6+
   ============================================================ */

'use strict';

// ── Sélection des éléments du DOM ──────────────────────────
const numInput   = document.getElementById('numInput');
const genBtn     = document.getElementById('genBtn');
const resetBtn   = document.getElementById('resetBtn');
const maxRange   = document.getElementById('maxRange');
const maxOut     = document.getElementById('maxOut');
const errMsg     = document.getElementById('errMsg');
const resultsList = document.getElementById('resultsList');

// ── Utilitaire : formate un flottant proprement ─────────────
/**
 * Évite les artefacts flottants (ex: 7.700000000000001).
 * @param {number} n
 * @returns {string}
 */
function fmt(n) {
  const rounded = parseFloat(n.toPrecision(10));
  return Number.isInteger(rounded)
    ? rounded.toString()
    : parseFloat(rounded.toFixed(4)).toString();
}

// ── Afficher l'état vide ────────────────────────────────────
function showEmpty() {
  resultsList.innerHTML = `
    <li class="empty-state" id="emptyState">
      <span class="empty-icon">✕</span>
      <p>Saisissez un nombre pour afficher sa table.</p>
    </li>`;
}

// ── Afficher un message d'erreur ────────────────────────────
function showError(msg) {
  errMsg.textContent = msg;
}

// ── Effacer le message d'erreur ─────────────────────────────
function clearError() {
  errMsg.textContent = '';
}

// ── Générer la table de multiplication ─────────────────────
function generate() {
  clearError();

  const raw = numInput.value.trim();

  // Validation : champ vide
  if (raw === '') {
    showError('Veuillez saisir un nombre.');
    return;
  }

  // Validation : valeur non numérique
  const num = parseFloat(raw);
  if (isNaN(num)) {
    showError('Valeur invalide. Entrez un nombre entier ou décimal.');
    return;
  }

  const max = parseInt(maxRange.value, 10);

  // Vider la liste avant d'insérer
  resultsList.innerHTML = '';

  // Boucle for pour générer les lignes (1 → max)
  for (let i = 1; i <= max; i++) {
    const result = num * i;

    // Créer l'élément <li> via createElement
    const li = document.createElement('li');
    li.className = 'result-item';

    // Délai d'animation échelonné
    li.style.animationDelay = `${(i - 1) * 30}ms`;

    li.innerHTML = `
      <span class="result-expr">${fmt(num)} × ${i}</span>
      <span class="result-eq">=</span>
      <span class="result-val">${fmt(result)}</span>`;

    resultsList.appendChild(li);
  }
}

// ── Réinitialiser ────────────────────────────────────────────
function reset() {
  numInput.value = '';
  clearError();
  showEmpty();
  numInput.focus();
}

// ── Mise à jour du label du curseur ─────────────────────────
function updateRangeLabel() {
  maxOut.textContent = maxRange.value;
}

// ── Écouteurs d'événements ───────────────────────────────────
genBtn.addEventListener('click', generate);
resetBtn.addEventListener('click', reset);
maxRange.addEventListener('input', updateRangeLabel);

// Déclencher la génération avec la touche Entrée
numInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') generate();
});

// Regénérer automatiquement si la plage change et qu'un résultat est déjà affiché
maxRange.addEventListener('change', () => {
  if (numInput.value.trim() !== '' && resultsList.querySelector('.result-item')) {
    generate();
  }
});
