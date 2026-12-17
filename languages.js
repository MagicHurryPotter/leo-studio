let siteContent;
const entries = [
  ['.header nav', 'aria-label', 'Main navigation', 'メインナビゲーション'],
  ['.language-picker', 'aria-label', 'Select language', '言語を選択'],
  ['[data-view="services"]', null, 'What we do', '事業内容'],
  ['[data-view="work"]', null, 'Work', '制作実績'],
  ['[data-view="about"]', null, 'About', '私たちについて'],
  ['#headline', null, 'Make something different.', 'ひと味違うものを、つくる。'],
  ['.hero-copy p:not(.studio-name)', null, 'We’re an unconventional creative studio. We sell ideas and turn wild thinking into experiences people can actually use and enjoy.', '私たちは、型にはまらないクリエイティブスタジオです。アイデアを提供し、自由な発想を、実際に使って楽しめる体験に変えます。'],
  ['.hero-copy .button', null, 'Explore our work', '制作実績を見る'],
  ['.featured-film video', 'aria-label', 'Play NEXT BLOCK, our studio film', 'スタジオ映像「NEXT BLOCK」を再生'],
  ['.film-play', 'aria-label', 'Play NEXT BLOCK', '「NEXT BLOCK」を再生'],
  ['.studio-mark-motion', 'aria-label', 'LEO & WONDER animated logo', 'LEO & WONDERのロゴアニメーション'],
  ['.featured-film video a', null, 'Open film', '映像を開く'],
  ['.featured-film figcaption > span', null, 'Studio film · 0:12', 'スタジオ映像 · 0:12'],
  ['#practice-title', null, 'Ideas first. Development makes them real.', 'アイデアを、開発で形に。'],
  ['.practice-intro', null, 'Ideas shape the experience. Design and development bring those ideas to life. We work across mini apps, games and AI, choosing what fits each project and exploring unfamiliar territory when an idea calls for it.', '体験の出発点はアイデアです。ミニアプリ、ゲーム、AIの中から、課題に合う手段を選び、デザインと開発でアイデアを形にします。未知の分野にも踏み出します。'],
  ['[data-view="home"]', null, 'Home', 'ホーム'],
  ['.saas p', null, 'Build online tools around work that teams need to repeat and share.', '繰り返し行う作業やチームの共同作業を、使いやすいオンラインツールにします。'],
  ['.systems h3', null, 'Information systems', '情報システム'],
  ['.systems p', null, 'Bring forms, records and processes into one workspace so teams can find and hand off work easily.', '分散したフォームや記録、手順を一か所にまとめ、確認や引き継ぎをしやすくします。'],
  ['.websites h3', null, 'Websites', 'ウェブサイト'],
  ['.websites p', null, 'Design brand sites, product pages and interactive experiences that make key information easy to find.', 'ブランドサイトや製品紹介ページ、インタラクティブな体験を設計し、知りたい情報にすぐ届くようにします。'],
  ['.mini h3', null, 'Mini apps', 'ミニアプリ'],
  ['.mini p', null, 'Turn complicated workflows into tools people can use right away, with fewer steps.', '複雑な手順を、すぐに使えて、少ない操作で済むツールにします。'],
  ['.game h3', null, 'Games', 'ゲーム'],
  ['.game p', null, 'Start with an interesting rule, then refine the controls, environments and levels so players want one more round.', '面白いルールを出発点に、操作感や世界、ステージを磨き、もう一度遊びたくなるゲームをつくります。'],
  ['.ai h3', null, 'AI projects', 'AIプロジェクト'],
  ['.ai p', null, 'Start with a specific creative or work problem and find where AI can genuinely help.', '制作や仕事の具体的な課題から出発し、AIが役立つ場面を見つけます。'],
  ['.work-copy .label', null, 'Game project', 'ゲーム作品'],
  ['.work-copy > p', null, 'A football game that plays by its own rules. Terrain and items can bend the ball’s path and change your plans for the next kick.', '一筋縄ではいかないサッカーゲーム。地形やアイテムがボールの軌道を変え、次の一手を変えます。'],
  ['.game-stage img', 'alt', 'BUMBLE GOAL app icon with a donkey and a football', 'ロバとサッカーボールを描いた「BUMBLE GOAL」のアプリアイコン'],
  ['#about-title', null, 'About LEO & WONDER', 'LEO & WONDERについて'],
  ['.about-copy > p:first-child', null, 'We speak plainly and get to the point. When something is new to us, we start with the basics, try it ourselves, and keep refining the idea until it works.', '言葉は少なく、伝えることは的確に。初めてのことは一から学び、自分たちで試し、アイデアが実際に機能するまで一歩ずつ詰めていきます。'],
  ['.motto', null, 'We’re a different kind of creator.', '私たちは、ひと味違うつくり手です。'],
  ['.contact', 'text-prefix', 'Work with us', 'お仕事・協業に関するお問い合わせ'],
  ['.contact-shortcut', null, 'Tell us your idea ↗', 'アイデアを相談する ↗'],
  ['#approach-title', null, 'Still just an idea? Start here.', 'まだアイデアだけでも、ここから始められます。'],
  ['.approach-heading p', null, 'You don’t need a full brief. Tell us who you’re building for, what you have in mind, and where you’re stuck.', '最初から詳しい仕様書は必要ありません。誰にどんなものを届けたいか、どこで悩んでいるかを聞かせてください。'],
  ['.approach-steps li:nth-child(1) h3', null, 'Define the problem', '課題を言葉にする'],
  ['.approach-steps li:nth-child(1) p', null, 'We talk through who will use it, when they’ll use it, and what should feel different.', '誰がどんな場面で使い、どんな体験にしたいかを一緒に考えます。'],
  ['.approach-steps li:nth-child(2) h3', null, 'Build something to try', '試せる形にする'],
  ['.approach-steps li:nth-child(2) p', null, 'We build a prototype or a playable flow to test the most important idea first.', '試作品や実際に遊べる流れをつくり、まず一番大切なアイデアを確かめます。'],
  ['.approach-steps li:nth-child(3) h3', null, 'Refine it with feedback', '反応をもとに磨く'],
  ['.approach-steps li:nth-child(3) p', null, 'Together, we see what clicks and what gets in the way, then decide what to build next.', '面白いところと使いにくいところを一緒に見つけ、次につくるものを決めます。'],
  ['.story-label', null, 'Behind our name', '名前の由来'],
  ['#studio-story-title', null, 'It started with Leo.', 'すべてはLeoから。'],
  [".story-paragraph",null,"Leo is a child in our family and the inspiration behind LEO & WONDER. Sometimes the grown-ups have been stuck on the same problem for ages. Then he says something wonderfully unexpected, and we realize how narrowly we’ve been looking at it.","Leoは私たちの家族で、LEO & WONDERのひらめきの源です。大人たちが同じ問題で行き詰まっているとき、Leoの自由なひと言で、自分たちの見方が狭くなっていたことに気づきます。"],
  [".story-meaning",null,"Once we see the problem from another angle, the next step often becomes clear. In NEXT BLOCK, Leo simply turns a block around and ends up building a castle. That small gesture is our way of honoring the inspiration he gives us.","見方を変えると、行き詰まっていたところに道が見えてきます。『NEXT BLOCK』では、Leoが積み木の向きを変えると、お城ができあがります。その小さな仕草に、Leoからもらったひらめきを込めました。"],
  ['.story-link', null, 'Watch NEXT BLOCK ↗', '「NEXT BLOCK」を見る ↗'],
  ['#home-work-title', null, 'Selected work', '主な制作実績'],
  ['.home-work .home-section-head p', null, 'From commercial video and image review to procurement automation, see what these ideas became.', '広告動画、画像レビュー、調達の自動化。アイデアがどんな形になったかをご覧ください。'],
  ['.home-work-link', null, 'All projects ↗', 'すべての制作実績 ↗'],
  ['#home-services-title', null, 'What can we build together?', '一緒に何をつくれるか'],
  ['.home-services .home-section-head p', null, 'From compact apps for customers to systems that support entire teams, we choose the format that fits the work.', '利用者向けの小さなアプリから、チームを支えるシステムまで。目的に合った形を選びます。'],
  ['.home-services-link', null, 'Explore services ↗', '事業内容を見る ↗'],
  ['.home-service-list li:nth-child(1)', null, 'Mini apps', 'ミニアプリ'],
  ['.home-service-list li:nth-child(2)', null, 'Games', 'ゲーム'],
  ['.home-service-list li:nth-child(4)', null, 'Information systems', '情報システム'],
  ['.home-service-list li:nth-child(5)', null, 'Websites', 'ウェブサイト'],
  ['.home-service-list li:nth-child(6)', null, 'AI projects', 'AIプロジェクト'],
  ['#home-contact-title', null, 'Have an idea you’d like to try?', '試してみたいアイデアはありますか？'],
  ['.home-contact p', null, 'Tell us who it’s for and what you’d like to change. We can start with a small version you can try.', '誰に届けたいか、何を変えたいかを聞かせてください。まずは試せる小さな形から始められます。'],
  ['.home-contact a', null, 'Contact the studio ↗', 'お問い合わせ ↗'],
  ['#portfolio-title', null, 'Products and projects', '製品と制作実績'],
  ['footer a', null, 'Back to top ↑', 'ページの先頭へ ↑'],
  ['meta[name="description"]', 'content', 'LEO & WONDER is an unconventional creative studio working across mini apps, games and AI.', 'LEO & WONDERは、ミニアプリ、ゲーム、AIに取り組むクリエイティブスタジオです。'],
  ['title', null, 'LEO & WONDER · Make something different', 'LEO & WONDER · ひと味違うものを、つくる']
];

const translated = entries.map(([selector, attribute, en, ja]) => {
  const element = document.querySelector(selector);
  const original = attribute === 'text-prefix'
    ? element.firstChild.nodeValue
    : attribute ? element.getAttribute(attribute) : element.textContent;
  return { element, attribute, values: { 'zh-CN': original, en, ja } };
});

const picker = document.querySelector('.language-picker');
const supported = new Set(['zh-CN', 'en', 'ja']);
const key = 'leo-wonder-language';

function setLanguage(language) {
  document.documentElement.lang = language;
  picker.value = language;
  renderProducts(language);
  for (const { element, attribute, values } of translated) {
    if (attribute === 'text-prefix') element.firstChild.nodeValue = values[language] + ' ';
    else if (attribute) element.setAttribute(attribute, values[language]);
    else element.textContent = values[language];
  }
}

const requested = new URLSearchParams(location.search).get('lang');
let stored;
try { stored = localStorage.getItem(key); } catch {}
setLanguage(supported.has(requested) ? requested : supported.has(stored) ? stored : 'zh-CN');
picker.addEventListener('change', () => {
  const language = picker.value;
  setLanguage(language);
  try { localStorage.setItem(key, language); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(null, '', url);
});
const editableFields = {
  headline: '#headline',
  intro: '.hero-copy p:not(.studio-name)',
  practice: '#practice-title',
  motto: '.motto',
  practiceIntro: '.practice-intro',
  miniDescription: '.mini p',
  gameDescription: '.game p',
  aiDescription: '.ai p',
  featuredDescription: '.work-copy > p',
  about: '.about-copy > p:first-child',
};

fetch('./content.json', { cache: 'no-cache' })
  .then(response => response.ok ? response.json() : null)
  .then(content => {
    if (!content) return;
    siteContent = content;
    const image = mediaLink(content.featuredImage);
    if (image) document.querySelector(".game-stage img").src = image;
    const poster = mediaLink(content.filmPoster);
    if (poster) document.querySelector(".featured-film video").poster = poster;
    for (const { element, values } of translated) {
      const field = Object.keys(editableFields).find(key => document.querySelector(editableFields[key]) === element);
      if (!field) continue;
      for (const language of supported) {
        if (typeof content[language]?.[field] === 'string' && content[language][field].trim()) values[language] = content[language][field];
      }
    }
    setLanguage(picker.value);
    if (typeof content.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.email)) {
      const contact = document.querySelector('.contact a');
      contact.href = 'mailto:' + content.email;
      contact.textContent = content.email;
    }
  })
  .catch(() => { /* Use the built-in copy when the content file is unavailable. */ });

function mediaLink(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim(), document.baseURI);
    return url.protocol === 'https:' || url.origin === location.origin ? url.href : null;
  } catch {
    return null;
  }
}

function renderProducts(language) {
  const list = document.querySelector('#products');
  list.replaceChildren();
  const home = document.querySelector("#home-projects");
  home.replaceChildren();
  const portfolio = list.closest(".portfolio");
  portfolio.hidden = true;
  if (!Array.isArray(siteContent?.products)) return;
  for (const product of siteContent.products) {
    const localized = product[language] || {};
    const title = localized.title || product['zh-CN']?.title;
    const description = localized.description || product['zh-CN']?.description;
    if (!title) continue;
    const article = document.createElement('article');
    article.className = 'product-card';
    const image = mediaLink(product.image);
    const isScreenshot = product.visualType === "product-screenshot";
    if (image) {
      const visual = document.createElement('img');
      visual.src = image;
      visual.alt = title;
      visual.loading = 'lazy';
      const figure = document.createElement("figure");
      if (isScreenshot) {
        const gallery = document.createElement("div");
        gallery.className = "product-screenshots";
        const detail = mediaLink(product.detailImage);
        for (const [index, src] of [image, detail].entries()) {
          if (!src) continue;
          const link = document.createElement("a");
          link.href = src;
          link.target = "_blank";
          link.rel = "noopener";
          const screen = document.createElement("img");
          screen.src = src;
          screen.loading = "lazy";
          const labels = { "zh-CN": ["演示首页", "拍摄引导"], en: ["Demo home", "Capture guidance"], ja: ["デモのホーム画面", "撮影ガイド"] };
          screen.alt = title + " · " + labels[language][index];
          link.append(screen);
          gallery.append(link);
        }
        figure.append(gallery);
      } else {
        figure.append(visual);
      }
      if (product.visualType) {
        const caption = document.createElement("figcaption");
        const captions = product.visualType === "illustration"
          ? { "zh-CN": "流程示意", en: "Workflow illustration", ja: "ワークフローのイメージ" }
          : isScreenshot
            ? { "zh-CN": "产品演示截图 · 点击放大", en: "Product demo screenshots · Open to enlarge", ja: "製品デモ画面 · クリックで拡大" }
            : { "zh-CN": "产品素材", en: "Product material", ja: "製品素材" };
        caption.textContent = captions[language];
        figure.append(caption);
      }
      article.append(figure);
    }
    const copy = document.createElement('div');
    const detailImage = mediaLink(product.detailImage);
    if (detailImage && !isScreenshot) {
      const detail = document.createElement("img");
      detail.src = detailImage;
      detail.alt = title;
      detail.className = "product-detail-image";
      detail.loading = "lazy";
      copy.append(detail);
    }
    const heading = document.createElement('h2');
    heading.textContent = title;
    copy.prepend(heading);
    if (description) {
      const body = document.createElement('p');
      body.textContent = description;
      copy.append(body);
    }
    const url = mediaLink(product.url);
    if (url) {
      const link = document.createElement('a');
      link.href = url;
      link.className = 'button';
      link.textContent = { 'zh-CN': '了解产品', en: 'Explore product', ja: '製品を見る' }[language];
      copy.append(link);
    }
    article.append(copy);
    if (home.childElementCount < 3) {
      const preview = article.cloneNode(true);
      preview.querySelector(".product-detail-image")?.remove();
      home.append(preview);
    }
    list.append(article);
    portfolio.hidden = false;
  }
}
