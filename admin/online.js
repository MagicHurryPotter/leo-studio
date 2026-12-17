const form = document.querySelector('form');
const status = document.querySelector('#status');
const tokenField = document.querySelector('#token');
const submit = document.querySelector('#publish');
const copy = document.querySelector('#copy');
const fields = { headline: '首屏标题', intro: '首屏介绍', practice: '开发方向标题', motto: '工作室座右铭', practiceIntro: '开发方向说明', miniDescription: '小程序介绍', gameDescription: '游戏开发介绍', aiDescription: '人工智能介绍', featuredDescription: 'BUMBLE GOAL 介绍', about: '关于工作室' };
const productEditor = document.querySelector('#product-editor');
const addProduct = document.querySelector('#add-product');
const endpoint = 'https://api.github.com/repos/MagicHurryPotter/leo-studio/contents/content.json';
let content;

for (const [name, label] of Object.entries(fields)) {
  const row = document.createElement('label');
  row.textContent = label;
  const input = document.createElement('textarea');
  input.name = name;
  input.rows = name === 'intro' ? 3 : 1;
  input.maxLength = 1200;
  input.required = ['headline', 'intro', 'practice', 'motto'].includes(name);
  row.append(input);
  document.querySelector('#fields').append(row);
}

function showLanguage() {
  const current = content[form.elements.language.value];
  for (const field of Object.keys(fields)) form.elements[field].value = current[field] || "";
  renderProductEditor();
}

function serialize() {
  if (!form.reportValidity()) return null;
  const result = { ...content, email: form.elements.email.value.trim(), featuredImage: form.elements.featuredImage.value.trim(), filmPoster: form.elements.filmPoster.value.trim() };
  for (const language of ['zh-CN', 'en', 'ja']) {
    for (const field of ['headline', 'intro', 'practice', 'motto']) {
      if (!result[language]?.[field]?.trim()) {
        status.textContent = '所有语种的文案都需要填写。';
        return null;
      }
    }
  }
  if (result.products.some(product => !product['zh-CN'].title.trim())) {
    status.textContent = '每个产品需要填写中文名称，未填写的其他语种会沿用中文。';
    return null;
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
  content.products ??= [];
  form.elements.email.value = content.email;
  form.elements.featuredImage.value = content.featuredImage || "";
  form.elements.filmPoster.value = content.filmPoster || "";
  addProduct.disabled = false;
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

addProduct.addEventListener('click', () => {
  const blank = () => ({ title: '', description: '' });
  content.products.push({ image: '', url: '', 'zh-CN': blank(), en: blank(), ja: blank() });
  renderProductEditor();
  productEditor.lastElementChild?.querySelector('input')?.focus();
});

function renderProductEditor() {
  const language = form.elements.language.value;
  productEditor.replaceChildren();
  for (const [index, product] of content.products.entries()) {
    const card = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = '产品 ' + (index + 1);
    card.append(legend);
    product[language] ??= { title: '', description: '' };
    const fields = [
      [product[language], 'title', '产品名称'],
      [product[language], 'description', '产品介绍'],
      [product, 'image', '封面图片路径或 HTTPS 链接'],
      [product, 'detailImage', '第二张成品图片（可选）'],
      [product, 'url', '产品详情链接（可选）']
    ];
    for (const [owner, key, name] of fields) {
      const row = document.createElement('label');
      row.textContent = name;
      const input = document.createElement(key === 'description' ? 'textarea' : 'input');
      input.value = owner[key] || '';
      input.maxLength = 1200;
      input.addEventListener('input', () => { owner[key] = input.value; });
      row.append(input);
      card.append(row);
    }
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '移除此产品';
    remove.addEventListener('click', () => {
      content.products.splice(index, 1);
      renderProductEditor();
    });
    card.append(remove);
    productEditor.append(card);
  }
}

document.querySelector('#check-access').addEventListener('click', async event => {
  const token = tokenField.value.trim();
  if (!token) {
    status.textContent = '先输入仓库专用令牌，再检查权限。';
    return;
  }
  const button = event.currentTarget;
  button.disabled = true;
  status.textContent = '正在检查 GitHub 仓库权限…';
  try {
    const response = await fetch('https://api.github.com/repos/MagicHurryPotter/leo-studio', { headers: githubHeaders(token) });
    if (!response.ok) throw new Error('GitHub 拒绝读取仓库（HTTP ' + response.status + '）。');
    const { permissions } = await response.json();
    status.textContent = permissions?.push
      ? '此账号具备仓库写入角色。实际发布还取决于令牌的内容写入范围和分支规则。'
      : 'GitHub 未返回仓库写入角色。请在 GitHub 核查协作者权限及令牌范围。';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
