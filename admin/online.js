const form = document.querySelector('form');
const status = document.querySelector('#status');
const tokenField = document.querySelector('#token');
const submit = document.querySelector('#publish');
const copy = document.querySelector('#copy');
const fields = { headline: '首屏标题', intro: '首屏介绍', practice: '开发方向标题', motto: '工作室座右铭' };
const endpoint = 'https://api.github.com/repos/MagicHurryPotter/leo-studio/contents/content.json';
let content;

for (const [name, label] of Object.entries(fields)) {
  const row = document.createElement('label');
  row.textContent = label;
  const input = document.createElement('textarea');
  input.name = name;
  input.rows = name === 'intro' ? 3 : 1;
  input.maxLength = 1200;
  input.required = true;
  row.append(input);
  document.querySelector('#fields').append(row);
}

function showLanguage() {
  const current = content[form.elements.language.value];
  for (const field of Object.keys(fields)) form.elements[field].value = current[field];
}

function serialize() {
  if (!form.reportValidity()) return null;
  const result = { ...content, email: form.elements.email.value.trim() };
  for (const language of ['zh-CN', 'en', 'ja']) {
    for (const field of Object.keys(fields)) {
      if (!result[language]?.[field]?.trim()) {
        status.textContent = '所有语种的文案都需要填写。';
        return null;
      }
    }
  }
  return JSON.stringify(result, null, 2) + '\n';
}

form.elements.language.addEventListener('change', showLanguage);
form.addEventListener('input', event => {
  if (content && Object.hasOwn(fields, event.target.name)) {
    content[form.elements.language.value][event.target.name] = event.target.value;
  }
});

function githubHeaders(token) {
  const headers = { Accept: 'application/vnd.github+json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  return headers;
}

async function load() {
  const response = await fetch(endpoint + '?ref=main', { cache: 'no-store', headers: githubHeaders() });
  if (!response.ok) throw new Error('GitHub 读取失败（HTTP ' + response.status + '）');
  const file = await response.json();
  const bytes = Uint8Array.from(atob(file.content), c => c.charCodeAt(0));
  content = JSON.parse(new TextDecoder().decode(bytes));
  form.dataset.sha = file.sha;
  form.elements.email.value = content.email;
  showLanguage();
  submit.disabled = false;
  copy.disabled = false;
}

copy.addEventListener('click', async () => {
  const data = serialize();
  if (!data) return;
  try {
    await navigator.clipboard.writeText(data);
    status.textContent = '已复制。打开 GitHub 编辑页，替换内容并提交。';
  } catch {
    status.textContent = '浏览器无法复制，请允许剪贴板访问后再试。';
  }
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  const data = serialize();
  if (!data) return;
  const token = tokenField.value.trim();
  tokenField.value = '';
  if (!token) {
    status.textContent = '请填写本仓库的发布令牌，或使用 GitHub 编辑页。';
    return;
  }
  submit.disabled = true;
  status.textContent = '正在提交到 GitHub…';
  try {
    const encoded = btoa(Array.from(new TextEncoder().encode(data), byte => String.fromCharCode(byte)).join(''));
    const response = await fetch(endpoint, {
      method: 'PUT',
      headers: { ...githubHeaders(token), 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Update website content', content: encoded, sha: form.dataset.sha, branch: 'main' })
    });
    if (response.status === 409) throw new Error('其他人已修改内容。请复制当前草稿，刷新后合并修改再发布。');
    if (!response.ok) throw new Error('GitHub 拒绝提交（HTTP ' + response.status + '），请核对令牌和仓库权限。');
    const saved = await response.json();
    form.dataset.sha = saved.content.sha;
    status.textContent = '已提交 ' + saved.commit.sha.slice(0, 7) + '，等待 GitHub Pages 更新。';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
});

load().catch(error => { status.textContent = error.message; });
