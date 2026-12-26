// The total follows the parts as they are laid out. count runs from 0 to the number of rows.
let rows = [], prices = [], total, last = -1;

export function startCost() {
  total = document.getElementById('total');
  rows = [...document.querySelectorAll('#cost tbody tr')];
  prices = rows.map((r) => +r.dataset.price);
  total.parentElement.setAttribute('aria-label', 'about 293 dinars');
}

export function countCost(count) {
  if (count === last) return;
  last = count;
  let sum = 0;
  prices.forEach((p, i) => {
    const f = Math.max(0, Math.min(1, count - i));
    sum += p * f;
    rows[i].classList.toggle('in', f > 0); rows[i].classList.toggle('counting', f > 0 && f < 1);
  });
  total.textContent = Math.round(sum);
}
