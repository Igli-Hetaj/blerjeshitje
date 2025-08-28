// BlerjeShitje — JS i lehtë për menu + placeholder ads
// -------------------------------------------------------
const nav = document.getElementById('primary-nav');
const toggle = document.querySelector('.menu-toggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Vendos vitin në footer
document.getElementById('y').textContent = new Date().getFullYear();

// Placeholder ads — thjesht për demostrim.
// Mund ti fshish këto dhe të ngarkosh nga backend kur të jemi gati.
const ads = [
  {
    id: 1,
    title: 'iPhone 12 • 128GB (Shembull)',
    price: 290,
    city: 'Tiranë',
    cat: 'teknologji'
  },
  {
    id: 2,
    title: 'Apartament 1+1 me qira (Shembull)',
    price: 350,
    city: 'Durrës',
    cat: 'banesa'
  },
  {
    id: 3,
    title: 'VW Golf 6 1.6 TDI (Shembull)',
    price: 5200,
    city: 'Vlorë',
    cat: 'makina'
  },
  {
    id: 4,
    title: 'Punë: Operator Call Center (Shembull)',
    price: 0,
    city: 'Tiranë',
    cat: 'pune'
  }
];

const adsGrid = document.getElementById('adsGrid');
function renderAds(list){
  if(!adsGrid) return;
  adsGrid.innerHTML = '';
  list.forEach(ad => {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <div class="cover">Foto (placeholder)</div>
      <div class="body">
        <h3 class="title">${ad.title}</h3>
        <div class="meta">
          <span class="price">${ad.price ? ad.price + ' €' : '—'}</span>
          <span class="tag">${ad.city}</span>
        </div>
      </div>
    `;
    adsGrid.appendChild(el);
  });
}
renderAds(ads);

// Filtrim i thjeshtë sipas qytetit & kategorisë
const cityFilter = document.getElementById('cityFilter');
const catFilter = document.getElementById('catFilter');

function applyFilters(){
  const c = cityFilter?.value || '';
  const k = catFilter?.value || '';
  const filtered = ads.filter(a => {
    const okCity = c ? a.city === c : true;
    const okCat = k ? a.cat === k : true;
    return okCity && okCat;
  });
  renderAds(filtered);
}

cityFilter?.addEventListener('change', applyFilters);
catFilter?.addEventListener('change', applyFilters);

// Forma "Posto" — placeholder (ruan në memory për demonstrim)
const postForm = document.getElementById('postForm');
postForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(postForm);
  const ad = {
    id: Date.now(),
    title: formData.get('title'),
    price: Number(formData.get('price')) || 0,
    city: formData.get('city') || '—',
    cat: formData.get('category') || 'tjera'
  };
  // Shto në listën lokale dhe rifresko grid-in
  ads.unshift(ad);
  applyFilters();
  postForm.reset();
  alert('Njoftimi u shtua si placeholder. Backend do të vijë më vonë 🚀');
});

// Funksionaliteti i kërkimit në faqen kryesore
const searchForm = document.querySelector('.hero .search');
const searchInput = document.getElementById('q');
const locationSelect = document.getElementById('location');

if (searchForm) {
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Marrja e vlerave nga formulari
    const query = searchInput?.value.toLowerCase() || '';
    const location = locationSelect?.value || '';
    
    // Filtrimi i njoftimeve bazuar në kërkim
    const filtered = ads.filter(ad => {
      const matchesQuery = query ? 
        ad.title.toLowerCase().includes(query) : true;
      const matchesLocation = location ? 
        ad.city === location : true;
      return matchesQuery && matchesLocation;
    });
    
    // Zbatimi i filtrimit në seksionin e njoftimeve
    if (filtered.length > 0) {
      renderAds(filtered);
      // Scroll tek seksioni i njoftimeve
      document.getElementById('njoftime')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      adsGrid.innerHTML = '<p class="no-results">Nuk u gjetën rezultate për kërkimin tuaj.</p>';
      document.getElementById('njoftime')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
}
