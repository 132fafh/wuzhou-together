const formCopy = {
  en: {
    visitorTitle: 'Share your travel plans', volunteerTitle: 'Register your student profile',
    visitorIntro: 'Specific dates and interests make your request more useful. No professional guiding or guaranteed match is implied.',
    volunteerIntro: 'Tell us where you study and when you are usually available. You confirm every activity independently.',
    preview: 'Preview mode: this form creates a copyable summary. Nothing is transmitted or stored.',
    secure: 'Secure submission is enabled. Details go only to the configured project endpoint.',
    pilotVisitor: 'Wuhan pilot request', futureVisitor: 'Future city interest registration',
    pilotVolunteer: 'Wuhan volunteer interest', futureVolunteer: 'Future city student interest',
    pilotNote: 'First pilot city · Preparing. This is a request, not a confirmed match.',
    futureNote: 'Future city · Interest list only. No active node or volunteer availability is implied.',
    notSentTitle: 'Your summary is ready — not sent yet',
    notSentMessage: 'No information has left your browser. Copy or download the summary and use the project’s official contact channel once available.',
    sentTitle: 'Thank you — your form was sent',
    sentMessage: 'Your information was submitted successfully. This is an expression of interest, not a confirmed match or activity.',
    errorTitle: 'Submission failed — your summary is safe',
    errorMessage: 'No successful submission was recorded. Copy or download your summary and try the official contact channel later.',
    copied: 'Copied', copy: 'Copy summary',
    visitorSummary: 'WUZHOU TOGETHER — VISITOR INTEREST', volunteerSummary: 'WUZHOU TOGETHER — VOLUNTEER INTEREST',
    created: 'Draft created', type: 'Registration type', city: 'City'
  },
  zh: {
    visitorTitle: '分享你的旅行计划', volunteerTitle: '登记你的学生信息',
    visitorIntro: '明确的日期与兴趣会让需求更有用。项目不提供专业导游，也不保证匹配。',
    volunteerIntro: '告诉我们你的就读城市与通常可参与的时间。每次活动都由你独立确认。',
    preview: '当前为预览模式：表单仅生成可复制的摘要，不传输、不存储信息。',
    secure: '已启用安全提交，信息仅发送至已配置的项目接收接口。',
    pilotVisitor: '武汉试点需求', futureVisitor: '后续城市意向登记',
    pilotVolunteer: '武汉志愿者意向', futureVolunteer: '后续城市学生意向',
    pilotNote: '首个试点城市 · 筹备中。这是需求登记，不是已确认的匹配。',
    futureNote: '后续城市 · 仅作意向登记。不代表已运行节点或已有志愿者资源。',
    notSentTitle: '摘要已生成，但尚未发送',
    notSentMessage: '信息尚未离开你的浏览器。请复制或下载摘要，待项目官方联系渠道发布后发送。',
    sentTitle: '谢谢，表单已提交',
    sentMessage: '你的信息已成功提交。这只是参与意向，不代表匹配或活动已经确认。',
    errorTitle: '提交失败，摘要仍保留在浏览器中',
    errorMessage: '没有记录为提交成功。请复制或下载摘要，稍后通过官方联系渠道重试。',
    copied: '已复制', copy: '复制摘要',
    visitorSummary: '五洲同行 — 访客参与意向', volunteerSummary: '五洲同行 — 志愿者参与意向',
    created: '摘要生成时间', type: '登记类型', city: '城市'
  }
};

const cityNames = {
  wuhan: ['Wuhan', '武汉'], beijing: ['Beijing', '北京'], xian: ['Xi’an', '西安'],
  chengdu: ['Chengdu', '成都'], chongqing: ['Chongqing', '重庆'],
  guangzhou: ['Guangzhou', '广州'], hangzhou: ['Hangzhou', '杭州'],
  jingzhou: ['Jingzhou', '荆州'], nanjing: ['Nanjing', '南京'], shanghai: ['Shanghai', '上海']
};
const summaryLabels = {
  en: { name: 'Name', nationality: 'Nationality', languages: 'Language(s)', travelWindow: 'Travel dates / window', contactMethod: 'Preferred contact app', contactDetail: 'Contact handle or email', needs: 'Needs / interests', university: 'University', availability: 'Usual availability', experience: 'Familiar areas / experiences' },
  zh: { name: '姓名', nationality: '国籍', languages: '常用语言', travelWindow: '旅行日期／时间段', contactMethod: '首选联系方式', contactDetail: '联系账号或邮箱', needs: '需求／兴趣', university: '就读高校', availability: '通常可参与时间', experience: '熟悉街区／可分享体验' }
};

const visitorForm = document.getElementById('visitor-form');
const volunteerForm = document.getElementById('volunteer-form');
const formTitle = document.getElementById('form-title');
const formIntro = document.getElementById('form-intro');
const formResult = document.getElementById('form-result');
const formStatus = document.getElementById('form-status');
const submissionMode = document.getElementById('submission-mode');
const cityNote = document.getElementById('selected-city-note');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');
const resultSummary = document.getElementById('result-summary');
const copyButton = document.getElementById('copy-summary');
const params = new URLSearchParams(window.location.search);
let currentForm = params.get('type') === 'volunteer' ? 'volunteer' : 'visitor';
let selectedCity = Object.hasOwn(cityNames, params.get('city')) ? params.get('city') : 'wuhan';
let currentSummary = '';
let resultState = 'notSent';

function copy() { return formCopy[window.WuzhouSite.language]; }
function activeForm() { return currentForm === 'visitor' ? visitorForm : volunteerForm; }
function cityName() { return cityNames[selectedCity][window.WuzhouSite.language === 'zh' ? 1 : 0]; }

function updateUrl() {
  const url = new URL(window.location.href);
  url.searchParams.set('type', currentForm);
  url.searchParams.set('city', selectedCity);
  history.replaceState(null, '', `${url.pathname}${url.search}`);
}

function updateFormCopy() {
  const text = copy();
  const visitor = currentForm === 'visitor';
  const endpoint = window.WUZHOU_CONFIG?.formEndpoints?.[currentForm];
  formTitle.textContent = visitor ? text.visitorTitle : text.volunteerTitle;
  formIntro.textContent = visitor ? text.visitorIntro : text.volunteerIntro;
  submissionMode.textContent = endpoint ? text.secure : text.preview;
  submissionMode.classList.toggle('is-secure', Boolean(endpoint));
  const registrationType = selectedCity === 'wuhan'
    ? (visitor ? text.pilotVisitor : text.pilotVolunteer)
    : (visitor ? text.futureVisitor : text.futureVolunteer);
  cityNote.replaceChildren();
  const strong = document.createElement('strong');
  strong.textContent = `${cityName()} · ${registrationType}`;
  cityNote.append(strong, document.createTextNode(selectedCity === 'wuhan' ? text.pilotNote : text.futureNote));
}

function selectForm(kind, update = true) {
  currentForm = kind === 'volunteer' ? 'volunteer' : 'visitor';
  formResult.hidden = true;
  document.getElementById('form-type-tabs').hidden = false;
  visitorForm.hidden = currentForm !== 'visitor';
  volunteerForm.hidden = currentForm !== 'volunteer';
  document.querySelectorAll('[data-select-form]').forEach((button) => {
    const active = button.dataset.selectForm === currentForm;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('[data-city-select]').forEach((select) => { select.value = selectedCity; });
  formStatus.textContent = '';
  updateFormCopy();
  if (update) updateUrl();
}

function buildSummary(form) {
  const text = copy();
  const lang = window.WuzhouSite.language;
  const type = selectedCity === 'wuhan'
    ? (currentForm === 'visitor' ? text.pilotVisitor : text.pilotVolunteer)
    : (currentForm === 'visitor' ? text.futureVisitor : text.futureVolunteer);
  const lines = [currentForm === 'visitor' ? text.visitorSummary : text.volunteerSummary, '', `${text.type}: ${type}`, `${text.city}: ${cityName()}`];
  for (const [key, value] of new FormData(form).entries()) {
    if (key === 'consent' || key === 'city' || !String(value).trim()) continue;
    lines.push(`${summaryLabels[lang][key] || key}: ${String(value).trim()}`);
  }
  lines.push('', `${text.created}: ${new Date().toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-GB')}`);
  return lines.join('\n');
}

function showResult(state, summary = '') {
  resultState = state;
  currentSummary = summary;
  visitorForm.hidden = true;
  volunteerForm.hidden = true;
  document.getElementById('form-type-tabs').hidden = true;
  formResult.hidden = false;
  formResult.classList.toggle('is-sent', state === 'sent');
  resultSummary.value = summary;
  resultSummary.hidden = state === 'sent';
  document.querySelector('.result-actions').hidden = state === 'sent';
  updateResultCopy();
  formResult.scrollIntoView({ block: 'start', behavior: 'smooth' });
  window.requestAnimationFrame(() => resultTitle.focus({ preventScroll: true }));
}

function updateResultCopy() {
  const text = copy();
  const prefix = resultState === 'sent' ? 'sent' : resultState === 'error' ? 'error' : 'notSent';
  resultTitle.textContent = text[`${prefix}Title`];
  resultMessage.textContent = text[`${prefix}Message`];
}

async function submitForm(form) {
  if (form.dataset.submitting === 'true') return;
  currentSummary = buildSummary(form);
  const endpoint = window.WUZHOU_CONFIG?.formEndpoints?.[currentForm];
  if (!endpoint) {
    showResult('notSent', currentSummary);
    return;
  }
  const submitButton = form.querySelector('[type="submit"]');
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  form.dataset.submitting = 'true';
  form.setAttribute('aria-busy', 'true');
  submitButton.disabled = true;
  formStatus.textContent = window.WuzhouSite.language === 'en' ? 'Sending securely…' : '正在安全提交……';
  const payload = Object.fromEntries(new FormData(form).entries());
  payload.formType = currentForm;
  payload.cityStatus = selectedCity === 'wuhan' ? 'pilot' : 'future-interest';
  payload.submittedAt = new Date().toISOString();
  payload.language = window.WuzhouSite.language;
  try {
    const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload), signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    showResult('sent');
    form.reset();
  } catch (_) {
    showResult('error', currentSummary);
  } finally {
    window.clearTimeout(timeout);
    delete form.dataset.submitting;
    form.removeAttribute('aria-busy');
    submitButton.disabled = false;
  }
}

document.querySelectorAll('[data-select-form]').forEach((button) => button.addEventListener('click', () => selectForm(button.dataset.selectForm)));
document.querySelectorAll('[data-city-select]').forEach((select) => select.addEventListener('change', () => {
  selectedCity = select.value;
  document.querySelectorAll('[data-city-select]').forEach((other) => { other.value = selectedCity; });
  updateFormCopy();
  updateUrl();
}));
document.querySelectorAll('form[data-form-kind]').forEach((form) => form.addEventListener('submit', (event) => {
  event.preventDefault();
  submitForm(form);
}));
document.getElementById('start-over').addEventListener('click', () => selectForm(currentForm));
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(currentSummary);
  } catch (_) {
    resultSummary.hidden = false;
    resultSummary.focus();
    resultSummary.select();
    document.execCommand('copy');
  }
  copyButton.textContent = copy().copied;
  window.setTimeout(() => { copyButton.textContent = copy().copy; }, 1800);
});
document.getElementById('download-summary').addEventListener('click', () => {
  const blob = new Blob([currentSummary], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `wuzhou-together-${selectedCity}-${currentForm}-draft.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});
document.addEventListener('wuzhou:language', () => {
  updateFormCopy();
  updateResultCopy();
});

selectForm(currentForm, false);
updateUrl();
