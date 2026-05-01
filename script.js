import countries from './countries.js';
import './mode.js';

function formatPopulation(num) {
  return num.toLocaleString();
}

function renderCards(data) {
  const grid = document.getElementById('countries-grid');
  grid.innerHTML = '';

  if (data.length === 0) {
    grid.innerHTML = '<p style="color: var(--text-muted); font-size:16px;">No countries found.</p>';
    return;
  }

  data.forEach(country => {
    const card = document.createElement('div');
    card.className = 'country-card';
    card.innerHTML = `
      <img src="${country.image}" alt="${country.name}" class="card-flag" />
      <div class="card-body">
        <h2 class="card-name">${country.name}</h2>
        <p><span>Population:</span> ${formatPopulation(country.population)}</p>
        <p><span>Region:</span> ${country.region}</p>
        <p><span>Capital:</span> ${country.capital}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

renderCards(countries);

document.querySelector('.search-input').addEventListener('input', (e) => {
  const val = e.target.value.toLowerCase();
  const region = document.querySelector('.filter-select').value;
  const filtered = countries.filter(c => {
    const matchName = c.name.toLowerCase().includes(val);
    const matchRegion = region ? c.region.toLowerCase() === region.toLowerCase() : true;
    return matchName && matchRegion;
  });
  renderCards(filtered);
});

document.querySelector('.filter-select').addEventListener('change', (e) => {
  const val = e.target.value;
  const search = document.querySelector('.search-input').value.toLowerCase();
  const filtered = countries.filter(c => {
    const matchRegion = val ? c.region.toLowerCase() === val.toLowerCase() : true;
    const matchName = c.name.toLowerCase().includes(search);
    return matchRegion && matchName;
  });
  renderCards(filtered);

  
});
