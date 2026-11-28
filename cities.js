const CITY_DATA = {
  wuhan: {
    name: 'Wuhan', zh: '武汉', code: 'WH', region: 'Central China', regionZh: '中国中部', status: 'pilot', color: '#dce5dc',
    tagline: 'River crossings, neighborhood stories and everyday student life.', taglineZh: '江河两岸、街区故事与真实的学生生活。',
    intro: 'Our first pilot city. Visitors can submit specific travel requests while we prepare and test the matching process with international students.', introZh: '我们的首个试点城市。访客可以提交明确的旅行需求，我们将与国际学生共同准备并测试匹配流程。',
    image: 'assets/images/wuhan-hero.jpg', imageSmall: 'assets/images/wuhan-hero-900.jpg', credit: 'Wuhan · Image: China Daily HK', creditZh: '武汉 · 图片来源：China Daily HK',
    alt: 'Wuhan skyline and Yellow Crane Tower', altZh: '武汉城市天际线与黄鹤楼',
    themes: [
      ['Getting around', 'Talk through public transport, transfers and the practical questions that arise on the way.', '日常出行', '交流公共交通、换乘，以及旅途中遇到的实际问题。'],
      ['Everyday food', 'Share food vocabulary, ordering customs and everyday eating experiences rather than a packaged food tour.', '日常美食', '分享美食词汇、点餐习惯与日常饮食体验，而非打包的美食旅行。'],
      ['Neighborhood life', 'Discuss walkable areas, campus life and how students experience different parts of the city.', '街区生活', '聊聊适合步行的街区、校园生活，以及学生眼中的城市不同区域。']
    ]
  },
  beijing: {
    name: 'Beijing', zh: '北京', code: 'BJ', region: 'Northern China', regionZh: '中国北方', status: 'future', color: '#eadfd3',
    tagline: 'Historic layers beside contemporary campus culture.', taglineZh: '历史层次与当代校园文化在这里并存。',
    intro: 'A future city direction. Register your interest if Beijing is on your itinerary; this does not imply an active node or an available match.', introZh: '后续城市方向之一。如果北京在你的行程中，可以登记意向；这不代表已设立运行节点或已有可匹配人选。',
    themes: [
      ['History in context', 'Exchange perspectives on historical places, cultural customs and the stories people connect with them.', '理解历史', '交流历史场所、文化习俗，以及人们与这些故事之间的连接。'],
      ['Campus and creativity', 'Talk about student communities, design, exhibitions and contemporary cultural interests.', '校园与创意', '交流学生社群、设计、展览与当代文化兴趣。'],
      ['Daily routines', 'Ask about transport, neighborhoods and everyday routines from a student perspective.', '城市日常', '从学生视角了解交通、街区与日常生活。']
    ]
  },
  xian: {
    name: "Xi’an", zh: '西安', code: 'XA', region: 'Northwest China', regionZh: '中国西北', status: 'future', color: '#efe1cf',
    tagline: 'Ancient heritage, living food culture and local routines.', taglineZh: '古老遗产、鲜活美食与日常生活相互交织。',
    intro: 'A future city direction for travelers interested in heritage and everyday culture. Join the interest list to help us understand genuine demand.', introZh: '面向喜爱历史与日常文化的后续城市方向。登记意向，将帮助我们了解真实需求。',
    themes: [
      ['Heritage conversations', 'Go beyond names and dates through voluntary conversation about cultural meaning and context.', '文化遗产交流', '通过自愿对话，讨论古迹背后的文化意义与背景。'],
      ['Food and customs', 'Exchange everyday food customs, flavors and questions in a shared language.', '美食与习俗', '用熟悉的语言交流日常饮食、风味与习俗。'],
      ['Beyond the landmarks', 'Talk about neighborhoods, markets and ordinary routines rather than a fixed itinerary.', '地标之外', '交流街区、市场与日常生活，而不是执行固定行程。']
    ]
  },
  chengdu: {
    name: 'Chengdu', zh: '成都', code: 'CD', region: 'Southwest China', regionZh: '中国西南', status: 'future', color: '#dfe8d9',
    tagline: 'Teahouses, food and conversations with room to breathe.', taglineZh: '茶馆、美食，以及可以从容展开的对话。',
    intro: 'A future city direction. Visitor and student interest records will help decide whether the conditions for a city node exist.', introZh: '后续城市方向之一。访客与学生的意向记录将帮助判断这座城市是否具备设立节点的条件。',
    themes: [
      ['Teahouse culture', 'Discuss social customs, everyday rituals and the role of shared public spaces.', '茶馆文化', '讨论社交习惯、日常仪式与公共空间的意义。'],
      ['Food culture', 'Share personal food experiences and vocabulary without commercial recommendations or commissions.', '饮食文化', '分享个人饮食经验与词汇，不进行商业推荐或收取返佣。'],
      ['City rhythm', 'Exchange views on parks, neighborhoods and the different pace of everyday life.', '城市节奏', '交流公园、街区与不同的日常生活节奏。']
    ]
  },
  chongqing: {
    name: 'Chongqing', zh: '重庆', code: 'CQ', region: 'Southwest China', regionZh: '中国西南', status: 'future', color: '#e8e0d7',
    tagline: 'Hillside streets, river views and a city of contrasts.', taglineZh: '山城街巷、江河景观，以及充满反差的城市体验。',
    intro: 'A future city direction. You can register interest now, but no local matching availability is promised.', introZh: '后续城市方向之一。现在可以登记意向，但项目不承诺当地已有可匹配资源。',
    themes: [
      ['Understanding the terrain', 'Talk about elevation, routes and practical movement through a city shaped by hills and rivers.', '理解山城地形', '交流高低起伏、路线选择，以及在山水城市出行的实际经验。'],
      ['Local food talk', 'Exchange food customs, preferences and useful everyday vocabulary.', '本地美食交流', '交流饮食习俗、个人偏好与实用的日常词汇。'],
      ['Different viewpoints', 'Discuss riverside life, neighborhoods and how residents experience the city.', '不同的城市视角', '讨论江边生活、街区，以及本地居民如何感受这座城市。']
    ]
  },
  guangzhou: {
    name: 'Guangzhou', zh: '广州', code: 'GZ', region: 'Southern China', regionZh: '中国南方', status: 'future', color: '#dce9e5',
    tagline: 'Cantonese culture, food traditions and global connections.', taglineZh: '广府文化、饮食传统与国际连接。',
    intro: 'A future city direction with an interest list for visitors and international students. It is not presented as an active city node.', introZh: '后续城市方向之一，面向访客和国际学生开放意向登记；目前并非已运行的城市节点。',
    themes: [
      ['Cantonese culture', 'Explore language, customs and regional identity through respectful cultural conversation.', '广府文化', '通过尊重彼此的文化对话，了解语言、习俗与区域身份。'],
      ['Food traditions', 'Share everyday eating customs and the social meaning of shared meals.', '饮食传统', '分享日常饮食习惯与共同进餐的社交意义。'],
      ['Global exchange', 'Discuss the city’s international connections, student life and local neighborhoods.', '国际交流', '讨论城市的国际联系、学生生活与本地街区。']
    ]
  },
  hangzhou: {
    name: 'Hangzhou', zh: '杭州', code: 'HZ', region: 'Eastern China', regionZh: '中国东部', status: 'future', color: '#e3e7ee',
    tagline: 'Lake culture, tea and creative communities.', taglineZh: '湖泊文化、茶与创意社群。',
    intro: 'A future city direction. Interest records help us evaluate demand before training coordinators or recruiting a volunteer pool.', introZh: '后续城市方向之一。意向记录将帮助我们在培训协调员或招募志愿者之前评估真实需求。',
    themes: [
      ['Tea and conversation', 'Discuss tea customs, hospitality and the everyday culture around them.', '茶与对话', '讨论茶习俗、待客方式与相关的日常文化。'],
      ['Creative life', 'Exchange perspectives on design, student communities and contemporary city culture.', '创意生活', '交流设计、学生社群与当代城市文化。'],
      ['Beyond the scenery', 'Talk about neighborhoods, routines and local life beyond a standard sightseeing list.', '风景之外', '交流标准观光清单之外的街区、日常与本地生活。']
    ]
  },
  jingzhou: {
    name: 'Jingzhou', zh: '荆州', code: 'JZ', region: 'Central China', regionZh: '中国中部', status: 'future', color: '#e6ded1',
    tagline: 'Chu heritage, river history and conversations around campus life.', taglineZh: '荆楚文化、江河历史与校园生活交流。',
    intro: 'A future city direction and our proposed coordination base. Yangtze University is a representative outreach candidate only; no local node or volunteer availability is implied.', introZh: '后续城市方向，也是拟议协调基地。长江大学仅作为代表性联络对象，不代表已设立节点或已有志愿者。',
    themes: [
      ['Chu culture in context', 'Discuss the ancient city, museum collections and the stories people connect with them.', '理解荆楚文化', '交流古城、馆藏与人们理解这些历史故事的方式。'],
      ['Campus perspectives', 'Exchange experiences of studying, living and taking part in cultural activities in Jingzhou.', '校园视角', '交流在荆州学习、生活和参与文化活动的经历。'],
      ['Local food and routines', 'Talk about breakfast customs, regional flavors and everyday life along the Yangtze.', '饮食与日常', '交流早餐习俗、地方风味与长江沿岸的日常生活。']
    ]
  },
  nanjing: {
    name: 'Nanjing', zh: '南京', code: 'NJ', region: 'Eastern China', regionZh: '中国东部', status: 'future', color: '#dfe4d8',
    tagline: 'Historic neighborhoods, major universities and a rich everyday culture.', taglineZh: '历史街区、高校社群与丰富的城市日常。',
    intro: 'A future city direction with several universities that have international student communities. Interest registration does not imply an active node or available volunteers.', introZh: '后续城市方向之一，多所高校拥有国际学生社群。意向登记不代表已设立节点或已有志愿者。',
    themes: [
      ['History and public spaces', 'Exchange perspectives on historic places, the city wall and the Qinhuai River.', '历史与公共空间', '交流历史场所、南京城墙与秦淮河。'],
      ['University city', 'Talk about campus communities, libraries and student life across the city.', '大学城生活', '交流高校社群、图书馆与城市学生生活。'],
      ['Nanjing food culture', 'Discuss duck dishes, breakfast habits and the social meaning of local food.', '南京饮食文化', '交流鸭类菜肴、早餐习惯与地方饮食的社交意义。']
    ]
  },
  shanghai: {
    name: 'Shanghai', zh: '上海', code: 'SH', region: 'Eastern China', regionZh: '中国东部', status: 'future', color: '#dce5e8',
    tagline: 'Global campuses, neighborhood contrasts and conversations across cultures.', taglineZh: '国际化校园、街区反差与跨文化对话。',
    intro: 'A future city direction with major international universities. Registration helps us understand demand before any responsible local delivery is established.', introZh: '后续城市方向之一，拥有多所国际化高校。意向登记将帮助我们在建立负责任的本地执行前了解真实需求。',
    themes: [
      ['Global campus life', 'Exchange experiences of language, study and intercultural communities in Shanghai.', '国际化校园', '交流在上海学习、生活与跨文化社群的经历。'],
      ['Old and new neighborhoods', 'Discuss the Bund, historic gardens and the different rhythms of local districts.', '新旧街区', '交流外滩、历史园林与不同街区的生活节奏。'],
      ['Everyday Shanghai food', 'Talk about breakfast, dumplings, noodles and the customs around shared meals.', '上海日常饮食', '交流早餐、面点与共同进餐的日常习俗。']
    ]
  }
};

function initCityFilters() {
  const grid = document.querySelector('[data-city-grid]');
  if (!grid) return;
  const buttons = document.querySelectorAll('[data-filter]');
  const search = document.querySelector('[data-city-search]');
  const empty = document.querySelector('.empty-state');
  let filter = 'all';
  const apply = () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    grid.querySelectorAll('.city-card').forEach((card) => {
      const matchesFilter = filter === 'all' || card.dataset.status === filter;
      const matchesSearch = !query || card.dataset.search.toLowerCase().includes(query);
      card.hidden = !(matchesFilter && matchesSearch);
      if (!card.hidden) visible += 1;
    });
    empty.hidden = visible !== 0;
  };
  buttons.forEach((button) => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    buttons.forEach((item) => item.classList.toggle('is-active', item === button));
    apply();
  }));
  search.addEventListener('input', apply);
}

function renderCity() {
  const root = document.querySelector('[data-city-detail]');
  if (!root) return;
  const requested = new URLSearchParams(window.location.search).get('city') || 'wuhan';
  const slug = Object.hasOwn(CITY_DATA, requested) ? requested : 'wuhan';
  const city = CITY_DATA[slug];
  const lang = window.WuzhouSite.language;
  const zh = lang === 'zh';
  const text = (selector, value) => { const element = document.querySelector(selector); if (element) element.textContent = value; };
  text('#city-name', zh ? city.zh : city.name);
  text('#city-tagline', zh ? city.taglineZh : city.tagline);
  text('#city-intro', zh ? city.introZh : city.intro);
  text('#city-region', zh ? city.regionZh : city.region);
  text('#city-status', city.status === 'pilot' ? (zh ? '首个试点 · 筹备中' : 'First pilot · Preparing') : (zh ? '后续城市 · 意向登记' : 'Future city · Interest list'));
  text('#city-visual-caption', city.image ? (zh ? city.creditZh : city.credit) : (zh ? `${city.zh} · 后续城市方向` : `${city.name} · Future city direction`));
  text('#city-themes-title', zh ? `在${city.zh}，交流可以从这里开始` : `A cultural conversation in ${city.name} could start here`);
  const status = document.querySelector('#city-status');
  status.classList.toggle('future', city.status !== 'pilot');
  const visual = document.querySelector('.city-detail-visual');
  visual.style.setProperty('--city-color', city.color);
  let image = visual.querySelector('img');
  if (city.image) {
    if (!image) {
      image = document.createElement('img');
      visual.prepend(image);
    }
    image.src = city.image;
    image.srcset = `${city.imageSmall} 900w, ${city.image} 1800w`;
    image.sizes = '(max-width: 860px) 90vw, 50vw';
    image.alt = zh ? city.altZh : city.alt;
    image.width = 1800;
    image.height = 1137;
    visual.querySelector('.city-code').hidden = true;
  } else if (image) {
    image.remove();
    visual.querySelector('.city-code').hidden = false;
  }
  visual.querySelector('.city-code').textContent = city.code;
  const themes = document.querySelector('.theme-list');
  themes.replaceChildren();
  city.themes.forEach((theme, index) => {
    const article = document.createElement('article');
    article.className = 'theme-item';
    const number = document.createElement('span');
    number.textContent = String(index + 1).padStart(2, '0');
    const heading = document.createElement('h3');
    heading.textContent = zh ? theme[2] : theme[0];
    const paragraph = document.createElement('p');
    paragraph.textContent = zh ? theme[3] : theme[1];
    article.append(number, heading, paragraph);
    themes.append(article);
  });
  const cta = document.querySelector('#city-cta');
  cta.href = `get-started.html?type=visitor&city=${slug}`;
  const volunteerCta = document.querySelector('#city-volunteer-cta');
  volunteerCta.href = `get-started.html?type=volunteer&city=${slug}`;
  const others = document.querySelector('.mini-city-links');
  others.replaceChildren();
  Object.entries(CITY_DATA).filter(([key]) => key !== slug).forEach(([key, item]) => {
    const link = document.createElement('a');
    link.href = `city.html?city=${key}`;
    link.textContent = zh ? item.zh : item.name;
    others.append(link);
  });
  document.body.dataset.titleEn = `${city.name} — Wuzhou Together`;
  document.body.dataset.titleZh = `${city.zh} — 五洲同行`;
  document.title = zh ? document.body.dataset.titleZh : document.body.dataset.titleEn;
}

initCityFilters();
renderCity();
document.addEventListener('wuzhou:language', renderCity);
