const languages = [
  { code: 'en', name: 'English' },
  { code: 'id', name: 'Bahasa Indonesia' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'pt', name: 'Português' },
  { code: 'it', name: 'Italiano' },
  { code: 'tr', name: 'Turkish' },
  { code: 'ar', name: 'العربية' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'ru', name: 'Русский' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'th', name: 'ไทย' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'pl', name: 'Polski' },
  { code: 'uk', name: 'Українська' },
  { code: 'zh', name: '中文' }
];

const pageSize = 6;
let currentPage = 1;

const languageList = document.getElementById('language-list');
const pageIndicator = document.getElementById('page-indicator');
const prevPageBtn = document.getElementById('prev-page');
const nextPageBtn = document.getElementById('next-page');
const form = document.getElementById('download-form');
const statusText = document.getElementById('status');
const resultBox = document.getElementById('result');

function renderLanguages() {
  const totalPages = Math.ceil(languages.length / pageSize);
  const start = (currentPage - 1) * pageSize;
  const items = languages.slice(start, start + pageSize);

  languageList.innerHTML = items
    .map(
      (language) => `
      <article class="language-card">
        <strong>${language.name}</strong>
        <span>Code: ${language.code}</span>
      </article>
    `
    )
    .join('');

  pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
  prevPageBtn.disabled = currentPage === 1;
  nextPageBtn.disabled = currentPage === totalPages;
}

prevPageBtn.addEventListener('click', () => {
  currentPage -= 1;
  renderLanguages();
});

nextPageBtn.addEventListener('click', () => {
  currentPage += 1;
  renderLanguages();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const shortcode = formData.get('shortcode')?.toString().trim();

  if (!shortcode) {
    statusText.textContent = 'Please enter a shortcode.';
    return;
  }

  statusText.textContent = 'Loading...';
  resultBox.textContent = '';

  try {
    const response = await fetch('/api/instagram/media', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ shortcode })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }

    statusText.textContent = 'Media information loaded successfully.';
    resultBox.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    statusText.textContent = `Error: ${error.message}`;
  }
});

renderLanguages();
