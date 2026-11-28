class WuzhouHeader extends HTMLElement {
  connectedCallback() {
    const active = this.getAttribute('active') || '';
    const current = (name) => active === name ? ' aria-current="page"' : '';
    this.innerHTML = `
      <div class="announcement">
        <span class="status-dot" aria-hidden="true"></span>
        <span data-en="A multi-city cultural exchange network · Starting in Wuhan" data-zh="多城市文化交流网络 · 从武汉开始">A multi-city cultural exchange network · Starting in Wuhan</span>
        <span class="announcement-divider" aria-hidden="true"></span>
        <span data-en="Nonprofit · Volunteer-led · Free to join" data-zh="非营利 · 学生志愿 · 免费参与">Nonprofit · Volunteer-led · Free to join</span>
      </div>
      <header class="site-header">
        <a class="brand" href="index.html" data-aria-en="Wuzhou Together home" data-aria-zh="五洲同行首页" aria-label="Wuzhou Together home">
          <svg class="brand-mark" viewBox="0 0 44 44" aria-hidden="true"><path d="M7 29c0-8 5-14 12-14s12 6 12 14" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M18 29c0-8 5-14 12-14s12 6 12 14" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="14" cy="10" r="3" fill="currentColor"/><circle cx="34" cy="10" r="3" fill="currentColor"/><path d="M7 34h30" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>
          <span><strong>WUZHOU</strong><small>TOGETHER</small></span>
        </a>
        <nav class="desktop-nav" data-aria-en="Main navigation" data-aria-zh="主导航" aria-label="Main navigation">
          <a href="cities.html"${current('cities')} data-en="Cities" data-zh="城市网络">Cities</a>
          <a href="visitors.html"${current('visitors')} data-en="For visitors" data-zh="访客入口">For visitors</a>
          <a href="volunteers.html"${current('volunteers')} data-en="For volunteers" data-zh="志愿者入口">For volunteers</a>
          <a href="how-it-works.html"${current('how')} data-en="How it works" data-zh="参与流程">How it works</a>
        </nav>
        <div class="header-actions">
          <label class="language-picker"><span data-en="Language" data-zh="语言">Language</span><select id="language-select" data-aria-en="Choose website language" data-aria-zh="选择网站语言" aria-label="Choose website language"><option value="en">English</option><option value="zh">中文</option></select></label>
          <a class="button button-small button-dark desktop-cta" href="get-started.html" data-en="Get started" data-zh="开始参与">Get started</a>
          <button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu"><span></span><span></span></button>
        </div>
        <nav class="mobile-nav" id="mobile-nav" data-aria-en="Mobile navigation" data-aria-zh="移动端导航" aria-label="Mobile navigation" hidden>
          <a href="cities.html"${current('cities')} data-en="Cities" data-zh="城市网络">Cities</a>
          <a href="visitors.html"${current('visitors')} data-en="For visitors" data-zh="访客入口">For visitors</a>
          <a href="volunteers.html"${current('volunteers')} data-en="For volunteers" data-zh="志愿者入口">For volunteers</a>
          <a href="how-it-works.html"${current('how')} data-en="How it works" data-zh="参与流程">How it works</a>
          <a href="about.html"${current('about')} data-en="About the project" data-zh="关于项目">About the project</a>
          <a class="button button-dark" href="get-started.html" data-en="Get started" data-zh="开始参与">Get started</a>
        </nav>
      </header>`;
  }
}

class WuzhouFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="site-footer">
        <a class="brand footer-brand" href="index.html" data-aria-en="Wuzhou Together home" data-aria-zh="五洲同行首页" aria-label="Wuzhou Together home">
          <svg class="brand-mark" viewBox="0 0 44 44" aria-hidden="true"><path d="M7 29c0-8 5-14 12-14s12 6 12 14M18 29c0-8 5-14 12-14s12 6 12 14" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="14" cy="10" r="3" fill="currentColor"/><circle cx="34" cy="10" r="3" fill="currentColor"/><path d="M7 34h30" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>
          <span><strong>WUZHOU</strong><small>TOGETHER</small></span>
        </a>
        <p data-en="A proposed multi-city international student network for cultural exchange and mutual support. Wuhan is the first pilot city; other cities are presented as future interest lists, not active nodes." data-zh="一个筹备中的多城市国际学生文化交流与互助网络。武汉是首个试点城市，其他城市仅为未来意向登记，并非已运行节点。">A proposed multi-city international student network for cultural exchange and mutual support. Wuhan is the first pilot city; other cities are presented as future interest lists, not active nodes.</p>
        <div class="footer-links"><a href="about.html" data-en="About" data-zh="关于项目">About</a><a href="how-it-works.html#privacy" data-en="Privacy principles" data-zh="隐私原则">Privacy principles</a><a href="get-started.html" data-en="Register interest" data-zh="登记意向">Register interest</a></div>
        <div class="footer-bottom"><span>© <span id="year">2026</span> Wuzhou Together</span><span data-en="English first · Nonprofit · Voluntary · No commercial guiding" data-zh="英文优先 · 非营利 · 自愿参与 · 不提供商业导游">English first · Nonprofit · Voluntary · No commercial guiding</span></div>
      </footer>`;
  }
}

customElements.define('wuzhou-header', WuzhouHeader);
customElements.define('wuzhou-footer', WuzhouFooter);

let language = 'en';
try {
  language = localStorage.getItem('wuzhou-language-v2') === 'zh' ? 'zh' : 'en';
} catch (_) {}

function updateMenuCopy() {
  const toggle = document.getElementById('menu-toggle');
  if (!toggle) return;
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-label', open
    ? (language === 'en' ? 'Close menu' : '关闭菜单')
    : (language === 'en' ? 'Open menu' : '打开菜单'));
}

function closeMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('mobile-nav');
  if (!toggle || !nav) return;
  toggle.setAttribute('aria-expanded', 'false');
  nav.hidden = true;
  updateMenuCopy();
}

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.title = document.body.dataset[`title${language === 'zh' ? 'Zh' : 'En'}`] || document.title;
  document.querySelectorAll('[data-en][data-zh]').forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll('[data-placeholder-en][data-placeholder-zh]').forEach((element) => {
    element.placeholder = element.dataset[`placeholder${language === 'zh' ? 'Zh' : 'En'}`];
  });
  document.querySelectorAll('[data-alt-en][data-alt-zh]').forEach((element) => {
    element.alt = element.dataset[`alt${language === 'zh' ? 'Zh' : 'En'}`];
  });
  document.querySelectorAll('[data-aria-en][data-aria-zh]').forEach((element) => {
    element.setAttribute('aria-label', element.dataset[`aria${language === 'zh' ? 'Zh' : 'En'}`]);
  });
  const select = document.getElementById('language-select');
  if (select) select.value = language;
  updateMenuCopy();
  try {
    localStorage.setItem('wuzhou-language-v2', language);
  } catch (_) {}
  document.dispatchEvent(new CustomEvent('wuzhou:language', { detail: language }));
}

window.WuzhouSite = {
  get language() { return language; },
  applyLanguage
};

document.getElementById('language-select')?.addEventListener('change', (event) => {
  applyLanguage(event.target.value === 'zh' ? 'zh' : 'en');
});

document.getElementById('menu-toggle')?.addEventListener('click', (event) => {
  event.stopPropagation();
  const toggle = event.currentTarget;
  const nav = document.getElementById('mobile-nav');
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.hidden = open;
  updateMenuCopy();
});

document.querySelectorAll('.mobile-nav a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('pointerdown', (event) => {
  const toggle = document.getElementById('menu-toggle');
  if (toggle?.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  const toggle = document.getElementById('menu-toggle');
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});
const desktopMedia = window.matchMedia('(min-width: 861px)');
desktopMedia.addEventListener('change', (event) => { if (event.matches) closeMenu(); });

const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.06, rootMargin: '0px 0px -30px' }) : null;
document.querySelectorAll('.reveal').forEach((element) => {
  if (observer) observer.observe(element);
  else element.classList.add('is-visible');
});

document.querySelectorAll('.faq-list details').forEach((detail) => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('.faq-list details[open]').forEach((other) => {
      if (other !== detail) other.open = false;
    });
  });
});

document.querySelectorAll('#year').forEach((element) => { element.textContent = new Date().getFullYear(); });
applyLanguage(language);
