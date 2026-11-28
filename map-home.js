import * as maplibregl from './assets/vendor/maplibre-gl.mjs';

const UNIVERSITY_DATA = {
  wuhan: { lon: 114.305, lat: 30.592, offsetX: -15, offsetY: 0, universities: [
    { name: 'Wuhan University', zh: '武汉大学', url: 'https://www.whu.edu.cn/' },
    { name: 'Huazhong University of Science and Technology', zh: '华中科技大学', url: 'https://www.hust.edu.cn/' },
    { name: 'Wuhan University of Technology', zh: '武汉理工大学', url: 'http://www.whut.edu.cn/' },
    { name: 'Central China Normal University', zh: '华中师范大学', url: 'http://www.ccnu.edu.cn/' }
  ] },
  beijing: { lon: 116.407, lat: 39.904, offsetX: 10, offsetY: -8, universities: [
    { name: 'Peking University', zh: '北京大学', url: 'https://www.pku.edu.cn/' },
    { name: 'Tsinghua University', zh: '清华大学', url: 'https://www.tsinghua.edu.cn/' },
    { name: 'Beijing Normal University', zh: '北京师范大学', url: 'https://www.bnu.edu.cn/' },
    { name: 'Beijing Language and Culture University', zh: '北京语言大学', url: 'http://www.blcu.edu.cn/' }
  ] },
  xian: { lon: 108.94, lat: 34.34, offsetX: -12, offsetY: -4, universities: [
    { name: 'Xi’an Jiaotong University', zh: '西安交通大学', url: 'http://www.xjtu.edu.cn/' },
    { name: 'Northwest University', zh: '西北大学', url: 'https://www.nwu.edu.cn/' },
    { name: 'Xidian University', zh: '西安电子科技大学', url: 'https://www.xidian.edu.cn/' },
    { name: 'Xi’an International Studies University', zh: '西安外国语大学', url: 'https://www.xisu.edu.cn/' }
  ] },
  chengdu: { lon: 104.066, lat: 30.573, offsetX: -45, offsetY: 10, universities: [
    { name: 'Sichuan University', zh: '四川大学', url: 'http://www.scu.edu.cn/' },
    { name: 'University of Electronic Science and Technology of China', zh: '电子科技大学', url: 'https://www.uestc.edu.cn/' },
    { name: 'Southwest Jiaotong University', zh: '西南交通大学', url: 'http://www.swjtu.edu.cn/' },
    { name: 'Southwestern University of Finance and Economics', zh: '西南财经大学', url: 'http://www.swufe.edu.cn/' }
  ] },
  chongqing: { lon: 106.552, lat: 29.563, offsetX: 35, offsetY: 12, universities: [
    { name: 'Chongqing University', zh: '重庆大学', url: 'http://www.cqu.edu.cn/' },
    { name: 'Southwest University', zh: '西南大学', url: 'http://www.swu.edu.cn/' },
    { name: 'Chongqing University of Posts and Telecommunications', zh: '重庆邮电大学', url: 'https://www.cqupt.edu.cn/' },
    { name: 'Sichuan International Studies University', zh: '四川外国语大学', url: 'http://www.sisu.edu.cn/' }
  ] },
  guangzhou: { lon: 113.264, lat: 23.129, offsetX: 12, offsetY: 18, universities: [
    { name: 'Sun Yat-sen University', zh: '中山大学', url: 'http://www.sysu.edu.cn/' },
    { name: 'South China University of Technology', zh: '华南理工大学', url: 'http://www.scut.edu.cn/' },
    { name: 'Jinan University', zh: '暨南大学', url: 'http://www.jnu.edu.cn/' },
    { name: 'Guangdong University of Foreign Studies', zh: '广东外语外贸大学', url: 'https://www.gdufs.edu.cn/' }
  ] },
  hangzhou: { lon: 120.155, lat: 30.274, offsetX: -18, offsetY: 0, universities: [
    { name: 'Zhejiang University', zh: '浙江大学', url: 'http://www.zju.edu.cn/' },
    { name: 'Zhejiang University of Technology', zh: '浙江工业大学', url: 'http://www.zjut.edu.cn/' },
    { name: 'Hangzhou Dianzi University', zh: '杭州电子科技大学', url: 'http://www.hdu.edu.cn/' },
    { name: 'China Academy of Art', zh: '中国美术学院', url: 'http://www.caa.edu.cn/' }
  ] },
  jingzhou: { lon: 112.241, lat: 30.334, offsetX: -45, offsetY: 20, universities: [
    { name: 'Yangtze University', zh: '长江大学', url: 'https://www.yangtzeu.edu.cn/' }
  ] },
  nanjing: { lon: 118.797, lat: 32.061, offsetX: 20, offsetY: -20, universities: [
    { name: 'Nanjing University', zh: '南京大学', url: 'https://www.nju.edu.cn/' },
    { name: 'Southeast University', zh: '东南大学', url: 'https://www.seu.edu.cn/' },
    { name: 'Nanjing Normal University', zh: '南京师范大学', url: 'https://www.njnu.edu.cn/' },
    { name: 'Nanjing University of Aeronautics and Astronautics', zh: '南京航空航天大学', url: 'https://www.nuaa.edu.cn/' }
  ] },
  shanghai: { lon: 121.473, lat: 31.23, offsetX: -35, offsetY: 40, universities: [
    { name: 'Fudan University', zh: '复旦大学', url: 'https://www.fudan.edu.cn/' },
    { name: 'Shanghai Jiao Tong University', zh: '上海交通大学', url: 'https://www.sjtu.edu.cn/' },
    { name: 'Tongji University', zh: '同济大学', url: 'https://www.tongji.edu.cn/' },
    { name: 'East China Normal University', zh: '华东师范大学', url: 'https://www.ecnu.edu.cn/' }
  ] }
};

const CITY_EXPERIENCES = {
  wuhan: {
    foods: [['Hot dry noodles', '热干面', 'Hot_dry_noodles'], ['Doupi', '豆皮', 'Doupi'], ['Mianwo', '面窝', 'Mianwo'], ['Wuchang fish', '武昌鱼', 'Wuchang_fish']],
    places: [['Yellow Crane Tower', '黄鹤楼', 'Yellow_Crane_Tower'], ['East Lake', '东湖', 'East_Lake_(Wuhan)', '东湖_(武汉)'], ['Jianghan Road', '江汉路', 'Jianghan_Road'], ['Yangtze Riverfront', '长江江滩', 'Hankou', '汉口江滩']]
  },
  beijing: {
    foods: [['Peking duck', '北京烤鸭', 'Peking_duck'], ['Zhajiangmian', '炸酱面', 'Zhajiangmian'], ['Jianbing', '煎饼', 'Jianbing'], ['Tanghulu', '糖葫芦', 'Tanghulu']],
    places: [['Hutong neighborhoods', '胡同街区', 'Hutong'], ['The Palace Museum', '故宫', 'Palace_Museum', '故宫博物院'], ['Temple of Heaven', '天坛', 'Temple_of_Heaven'], ['798 Art District', '798艺术区', '798_Art_Zone']]
  },
  xian: {
    foods: [['Roujiamo', '肉夹馍', 'Roujiamo'], ['Liangpi', '凉皮', 'Liangpi'], ['Yangrou paomo', '羊肉泡馍', 'Yangrou_paomo'], ['Biangbiang noodles', 'Biangbiang面', 'Biangbiang_noodles']],
    places: [['Ancient City Wall', '西安城墙', 'Fortifications_of_Xi’an', '西安城墙'], ['Muslim Quarter', '回民街', 'Muslim_Quarter,_Xi’an', '回民街'], ['Big Wild Goose Pagoda', '大雁塔', 'Giant_Wild_Goose_Pagoda'], ['Shaanxi History Museum', '陕西历史博物馆', 'Shaanxi_History_Museum']]
  },
  chengdu: {
    foods: [['Sichuan hotpot', '四川火锅', 'Sichuan_hot_pot', '四川火锅'], ['Mapo tofu', '麻婆豆腐', 'Mapo_tofu'], ['Dandan noodles', '担担面', 'Dan_dan_noodles'], ['Suanla wontons', '酸辣抄手', 'Suanla_chaoshou']],
    places: [['People’s Park Railway Protection Monument', '人民公园辛亥秋保路死事纪念碑', 'People’s_Park_(Chengdu)', '人民公园_(成都)'], ['Kuanzhai Alley', '宽窄巷子', 'Kuanzhai_Alley'], ['Jinli Street', '锦里', 'Jinli'], ['Chengdu Panda Base', '成都大熊猫繁育研究基地', 'Chengdu_Research_Base_of_Giant_Panda_Breeding']]
  },
  chongqing: {
    foods: [['Chongqing hotpot', '重庆火锅', 'Chongqing_hot_pot'], ['Chongqing noodles', '重庆小面', 'Chongqing_noodles'], ['Suanla fen', '酸辣粉', 'Suanla_fen'], ['Maoxuewang', '毛血旺', 'Maoxuewang']],
    places: [['Hongya Cave', '洪崖洞', 'Hongya_Cave'], ['Liziba monorail', '李子坝轻轨', 'Liziba_station', '李子坝站'], ['Mountain city trails', '山城步道', 'Chongqing', '山城步道'], ['Ciqikou', '磁器口', 'Ciqikou,_Chongqing', '磁器口_(重庆)']]
  },
  guangzhou: {
    foods: [['Morning tea & dim sum', '广式早茶', 'Dim_sum', '早茶'], ['Wonton noodles', '云吞面', 'Wonton_noodles'], ['Roast goose', '烧鹅', 'Roast_goose'], ['Rice noodle rolls', '肠粉', 'Rice_noodle_roll']],
    places: [['Canton Tower', '广州塔', 'Canton_Tower'], ['Shamian Island', '沙面岛', 'Shamian'], ['Chen Clan Ancestral Hall', '陈家祠', 'Chen_Clan_Ancestral_Hall'], ['Yongqingfang', '永庆坊', 'Yongqingfang']]
  },
  hangzhou: {
    foods: [['West Lake vinegar fish', '西湖醋鱼', 'West_Lake_vinegar_fish'], ['Dongpo pork', '东坡肉', 'Dongpo_pork'], ['Longjing shrimp', '龙井虾仁', 'Longjing_shrimp'], ['Pian er chuan noodles', '片儿川', 'Pian_er_chuan']],
    places: [['West Lake', '西湖', 'West_Lake'], ['Longjing tea villages', '龙井茶村', 'Longjing_tea', '龙井茶'], ['Xixi Wetland', '西溪湿地', 'Xixi_National_Wetland_Park'], ['Grand Canal', '京杭大运河', 'Grand_Canal_(China)', '京杭大运河']]
  },
  jingzhou: {
    foods: [['Zaotang noodles', '早堂面', 'Zaotang_noodles', '早堂面']],
    places: [['Jingzhou Ancient City Wall', '荆州古城墙', 'Jingzhou_Ancient_City', '荆州古城'], ['Binyang Tower', '宾阳楼', 'City_wall_of_Jingzhou', '宾阳楼'], ['Guan Yu Statue', '关羽雕像', 'Guan_Yu_Statue', '关羽雕像'], ['Jingzhou Museum', '荆州博物馆', 'Jingzhou_Museum']]
  },
  nanjing: {
    foods: [['Nanjing salted duck', '南京盐水鸭', 'Nanjing_salted_duck'], ['Duck blood vermicelli soup', '鸭血粉丝汤', 'Duck_blood_and_vermicelli_soup'], ['Nanjing soup dumplings', '南京小笼包', 'Xiaolongbao']],
    places: [['Sun Yat-sen Mausoleum', '中山陵', 'Sun_Yat-sen_Mausoleum'], ['Confucius Temple', '夫子庙', 'Confucius_Temple'], ['Nanjing City Wall', '南京城墙', 'Nanjing_City_Wall'], ['Xuanwu Lake', '玄武湖', 'Xuanwu_Lake']]
  },
  shanghai: {
    foods: [['Xiaolongbao', '小笼包', 'Xiaolongbao'], ['Shengjian mantou', '生煎包', 'Shengjian_mantou'], ['Shanghai fried noodles', '上海炒面', 'Shanghai_fried_noodles'], ['Red braised pork belly', '红烧肉', 'Red_braised_pork_belly']],
    places: [['The Bund', '外滩', 'The_Bund'], ['Yu Garden', '豫园', 'Yu_Garden'], ['French Concession', '法租界', 'Shanghai_French_Concession'], ['Shanghai Museum', '上海博物馆', 'Shanghai_Museum']]
  }
};

const summaryCache = new Map();
const CITY_WIKI = { wuhan: 'Wuhan', beijing: 'Beijing', xian: "Xi'an", chengdu: 'Chengdu', chongqing: 'Chongqing', guangzhou: 'Guangzhou', hangzhou: 'Hangzhou', jingzhou: 'Jingzhou', nanjing: 'Nanjing', shanghai: 'Shanghai' };
const CITY_LOCAL_IMAGES = {
  wuhan: 'assets/images/cities/wuhan.jpg', beijing: 'assets/images/cities/beijing.jpg', xian: 'assets/images/cities/xian.jpg',
  chengdu: 'assets/images/cities/chengdu.jpg', chongqing: 'assets/images/cities/chongqing.png', guangzhou: 'assets/images/cities/guangzhou.jpg', hangzhou: 'assets/images/cities/hangzhou.jpg',
  jingzhou: 'assets/images/cities/jingzhou.jpg', nanjing: 'assets/images/cities/nanjing.jpg', shanghai: 'assets/images/cities/shanghai.jpg'
};
const foodImage = (slug, index) => `assets/images/foods/${slug}-${index}.jpg`;
const PLACE_IMAGES = {
  wuhan: {
    0: 'assets/images/experiences/wuhan-yellow-crane.jpg',
    1: 'assets/images/experiences/wuhan-east-lake.jpg',
    2: 'assets/images/experiences/wuhan-jianghan.jpg',
    3: 'assets/images/experiences/wuhan-riverfront.jpg'
  },
  beijing: {
    0: 'assets/images/experiences/beijing-hutong.jpg',
    1: 'assets/images/experiences/beijing-palace.jpg',
    2: 'assets/images/experiences/beijing-temple.jpg',
    3: 'assets/images/experiences/beijing-798.jpg'
  },
  xian: {
    0: 'assets/images/experiences/xian-wall.jpg',
    1: 'assets/images/experiences/xian-muslim.jpg',
    2: 'assets/images/experiences/xian-pagoda.jpg',
    3: 'assets/images/experiences/xian-museum.jpg'
  },
  chengdu: {
    0: 'assets/images/experiences/chengdu-peoples-park.jpg',
    1: 'assets/images/experiences/chengdu-kuanzhai.jpg',
    2: 'assets/images/experiences/chengdu-jinli.jpg',
    3: 'assets/images/experiences/chengdu-panda.jpg'
  },
  chongqing: {
    0: 'assets/images/experiences/chongqing-hongya.jpg',
    1: 'assets/images/experiences/chongqing-liziba.png',
    2: 'assets/images/experiences/chongqing-trails.jpg',
    3: 'assets/images/experiences/chongqing-ciqikou.jpg'
  },
  guangzhou: {
    0: 'assets/images/experiences/guangzhou-canton.jpg',
    1: 'assets/images/experiences/guangzhou-shamian.jpg',
    2: 'assets/images/experiences/guangzhou-chen-clan.jpg',
    3: 'assets/images/experiences/guangzhou-yongqing.jpg'
  },
  hangzhou: {
    0: 'assets/images/experiences/hangzhou-west-lake.jpg',
    1: 'assets/images/experiences/hangzhou-longjing.jpg',
    2: 'assets/images/experiences/hangzhou-xixi.jpg',
    3: 'assets/images/experiences/hangzhou-canal.jpg'
  },
  jingzhou: {
    0: 'assets/images/experiences/jingzhou-wall.jpg',
    1: 'assets/images/experiences/jingzhou-binyang.jpg',
    2: 'assets/images/experiences/jingzhou-guanyu.jpg',
    3: 'assets/images/experiences/jingzhou-museum.jpg'
  },
  nanjing: {
    0: 'assets/images/experiences/nanjing-sun.jpg',
    1: 'assets/images/experiences/nanjing-fuzimiao.jpg',
    2: 'assets/images/experiences/nanjing-wall.jpg',
    3: 'assets/images/experiences/nanjing-xuanwu.jpg'
  },
  shanghai: {
    0: 'assets/images/experiences/shanghai-bund.jpg',
    1: 'assets/images/experiences/shanghai-yu.jpg',
    2: 'assets/images/experiences/shanghai-french.jpg',
    3: 'assets/images/experiences/shanghai-museum.jpg'
  }
};
const GALLERY_PLACES = { wuhan: [0, 1], beijing: [1, 2], xian: [2, 1], chengdu: [0, 2], chongqing: [0, 1], guangzhou: [1, 2], hangzhou: [0, 2], jingzhou: [1, 2], nanjing: [0, 1], shanghai: [0, 1] };

async function getWikipediaSummary(title, locale = 'en') {
  const key = `${locale}:${title}`;
  if (summaryCache.has(key)) return summaryCache.get(key);
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 8000);
  const request = fetch(`https://${locale}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`, { signal: controller.signal })
    .then((response) => response.ok ? response.json() : null)
    .then((data) => data?.type === 'standard' ? data : null)
    .catch(() => null)
    .finally(() => window.clearTimeout(timer));
  summaryCache.set(key, request);
  const result = await request;
  if (!result) summaryCache.delete(key);
  return result;
}

function setMarkerPhoto(slug, image) {
  image.addEventListener('error', () => { image.hidden = true; });
  image.addEventListener('load', () => { image.hidden = false; });
  image.src = CITY_LOCAL_IMAGES[slug];
}

const mapRoot = document.getElementById('network-map');
if (mapRoot) {
  const searchInput = document.getElementById('network-search');
  const resultsRoot = document.getElementById('search-results');
  const directory = document.getElementById('city-directory');
  const mapLayout = document.querySelector('.map-layout');
  const mapButton = document.getElementById('map-view-button');
  const listButton = document.getElementById('list-view-button');
  const mapLoading = document.getElementById('map-loading');
  let map;
  let mapLoaded = false;
  const markerInstances = [];
  let selectedSlug = null;
  let listMode = false;
  const cityPanel = document.getElementById('city-panel');
  const mapHint = document.getElementById('map-hint');
  const hashCity = new URLSearchParams(window.location.hash.replace(/^#/, '')).get('city');
  if (hashCity && Object.hasOwn(UNIVERSITY_DATA, hashCity)) selectedSlug = hashCity;

  const zh = () => window.WuzhouSite.language === 'zh';
  const cityName = (slug) => zh() ? CITY_DATA[slug].zh : CITY_DATA[slug].name;
  const universityName = (university) => zh() ? university.zh : university.name;

  function createMarkerButton(slug) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `map-marker ${CITY_DATA[slug].status === 'pilot' ? 'is-pilot' : ''} ${selectedSlug === slug ? 'is-active' : ''}`;
    button.dataset.city = slug;
    button.setAttribute('aria-label', `${cityName(slug)} · ${UNIVERSITY_DATA[slug].universities.length} ${zh() ? '所高校' : 'universities'}`);
    button.setAttribute('aria-pressed', String(selectedSlug === slug));
    const image = document.createElement('img');
    image.className = 'marker-photo';
    image.alt = '';
    image.hidden = true;
    image.setAttribute('aria-hidden', 'true');
    setMarkerPhoto(slug, image);
    const dot = document.createElement('span');
    dot.className = 'marker-dot';
    dot.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.className = 'marker-label';
    label.textContent = cityName(slug);
    button.append(image, dot, label);
    button.addEventListener('click', () => selectCity(slug));
    return button;
  }

  function renderMarkers() {
    if (!mapLoaded) return;
    markerInstances.forEach((marker) => marker.remove());
    markerInstances.length = 0;
    const desktopOffsets = { jingzhou: [-28, 18], nanjing: [-24, -24], shanghai: [45, 24], hangzhou: [-12, 44] };
    Object.entries(UNIVERSITY_DATA).forEach(([slug, data]) => {
      const button = createMarkerButton(slug);
      const offset = window.innerWidth <= 600 ? [data.offsetX, data.offsetY] : (desktopOffsets[slug] || [0, 0]);
      const marker = new maplibregl.Marker({ element: button, offset }).setLngLat([data.lon, data.lat]).addTo(map);
      markerInstances.push(marker);
    });
  }

  const itemName = (item) => zh() ? item[1] : item[0];
  const itemSummary = (item) => getWikipediaSummary(zh() ? (item[3] || item[1]) : item[2], zh() ? 'zh' : 'en');
  let detailRequest = 0;

  function openExperience(kind, index) {
    const isCity = kind === 'city';
    const item = isCity
      ? [CITY_DATA[selectedSlug].name, CITY_DATA[selectedSlug].zh, CITY_WIKI[selectedSlug]]
      : CITY_EXPERIENCES[selectedSlug][kind][index];
    const name = itemName(item);
    const city = cityName(selectedSlug);
    const request = ++detailRequest;
    const dialog = document.getElementById('experience-dialog');
    const image = document.getElementById('experience-image');
    const note = document.getElementById('experience-image-note');
    const caption = document.getElementById('experience-image-caption');
    const source = document.getElementById('experience-source');
    const localImage = isCity ? CITY_LOCAL_IMAGES[selectedSlug] : (kind === 'foods' ? foodImage(selectedSlug, index) : PLACE_IMAGES[selectedSlug]?.[index]);
    const fallback = isCity
      ? (zh() ? CITY_DATA[selectedSlug].taglineZh : CITY_DATA[selectedSlug].tagline)
      : kind === 'foods'
        ? (zh() ? `围绕${city}的食材、风味、点餐习俗与日常生活展开交流。` : `A local food topic for talking about ingredients, flavors, ordering customs and everyday life in ${city}.`)
        : (zh() ? `从${city}的历史、公共空间与本地生活出发，交流这一地点的文化意义。` : `A place-based topic for discussing local history, public spaces and the culture people experience in ${city}.`);
    document.getElementById('experience-category').textContent = isCity
      ? (zh() ? '城市全景 · 图文详情' : 'City overview · Illustrated story')
      : kind === 'foods'
        ? (zh() ? '城市美食 · 图文详情' : 'Food culture · Illustrated story')
        : (zh() ? '地点与文化 · 图文详情' : 'Place & culture · Illustrated story');
    document.getElementById('experience-title').textContent = name;
    document.getElementById('experience-description').textContent = fallback;
    source.href = `https://${zh() ? 'zh' : 'en'}.wikipedia.org/wiki/${encodeURIComponent(zh() ? (item[3] || item[1]) : item[2])}`;
    image.alt = name;
    image.hidden = true;
    image.removeAttribute('src');
    note.hidden = true;
    caption.hidden = false;
    caption.href = 'assets/data/image-credits.json';
    caption.textContent = isCity
      ? (zh() ? '城市全景 · 图片来源记录' : 'City overview · Image credits')
      : kind === 'foods'
        ? (zh() ? '对应美食图片 · 图片来源记录' : 'Pictured dish · Image credits')
        : (PLACE_IMAGES[selectedSlug]?.[index] ? (zh() ? '对应地点图片 · 图片来源记录' : 'Pictured place · Image credits') : (zh() ? '城市全景参考，并非当前地点照片 · 图片来源' : 'City overview, not this exact place · Image credits'));
    image.onload = () => {
      if (request !== detailRequest) return;
      image.hidden = false;
      note.hidden = true;
    };
    image.onerror = () => {
      image.hidden = true;
      caption.hidden = true;
      note.hidden = false;
      note.textContent = zh() ? '图片加载失败，请查看来源页面。' : 'The photo could not load. Please open the source page.';
    };
    if (localImage) {
      image.src = localImage;
    } else {
      caption.hidden = true;
      note.hidden = false;
      note.textContent = zh() ? '暂无可靠对应图片。' : 'No reliable matching image is available.';
    }
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('dialog-open');
    if (isCity) return;
    itemSummary(item).then((data) => {
      if (request !== detailRequest || !dialog.open) return;
      if (data?.extract) document.getElementById('experience-description').textContent = data.extract;
      if (data?.content_urls?.desktop?.page) source.href = data.content_urls.desktop.page;
      image.alt = data?.description ? `${name} — ${data.description}` : name;
    });
  }

  function renderLocal() {
    const experience = CITY_EXPERIENCES[selectedSlug];
    const gallery = document.getElementById('panel-gallery');
    gallery.replaceChildren();
    const entries = [
      { kind: 'city', index: -1, item: [CITY_DATA[selectedSlug].name, CITY_DATA[selectedSlug].zh], image: CITY_LOCAL_IMAGES[selectedSlug] },
      ...GALLERY_PLACES[selectedSlug].map((index) => ({ kind: 'places', index, item: experience.places[index], image: PLACE_IMAGES[selectedSlug][index] }))
    ];
    entries.forEach((entry) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'city-photo-card';
      button.setAttribute('aria-label', `${itemName(entry.item)} · ${zh() ? '查看图文详情' : 'View photo and details'}`);
      const image = document.createElement('img');
      image.alt = itemName(entry.item);
      image.src = entry.image;
      const label = document.createElement('span');
      label.textContent = itemName(entry.item);
      button.append(image, label);
      button.addEventListener('click', () => openExperience(entry.kind, entry.index));
      image.addEventListener('error', () => { image.hidden = true; });
      gallery.append(button);
    });
    const fill = (selector, items, kind) => {
      const root = document.querySelector(selector);
      root.replaceChildren();
      items.forEach((item, index) => {
        if (kind === 'places' && !PLACE_IMAGES[selectedSlug]?.[index]) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'local-tag';
        button.textContent = itemName(item);
        button.setAttribute('aria-label', `${itemName(item)} · ${zh() ? '查看图文详情' : 'View photo and details'}`);
        button.addEventListener('click', () => openExperience(kind, index));
        root.append(button);
      });
    };
    fill('#panel-foods', experience.foods, 'foods');
    fill('#panel-places', experience.places, 'places');
  }

  document.getElementById('experience-close').addEventListener('click', () => {
    document.getElementById('experience-dialog').close();
  });
  document.getElementById('experience-dialog').addEventListener('click', (event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  });
  document.getElementById('experience-dialog').addEventListener('close', (event) => {
    detailRequest += 1;
    document.body.classList.remove('dialog-open');
    event.currentTarget.querySelector('img').removeAttribute('src');
  });

  function setPanelTab(tab) {
    document.querySelectorAll('[data-panel-tab]').forEach((button) => {
      const active = button.dataset.panelTab === tab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    document.getElementById('panel-guide').hidden = tab !== 'guide';
    document.getElementById('panel-universities').hidden = tab !== 'universities';
  }

  document.querySelectorAll('[data-panel-tab]').forEach((button) => {
    button.addEventListener('click', () => setPanelTab(button.dataset.panelTab));
  });

  function showFallback(message) {
    mapLoaded = true;
    mapLoading.hidden = true;
    mapRoot.classList.add('is-degraded');
    document.querySelector('.map-fallback').hidden = false;
    if (!mapRoot.querySelector('.map-load-note')) {
      const note = document.createElement('div');
      note.className = 'map-load-note';
      note.textContent = message;
      mapRoot.append(note);
    }
    renderMarkers();
  }

  try {
    map = new maplibregl.Map({
      container: 'map-3d',
      zoom: window.innerWidth <= 600 ? 3 : 3.8,
      center: window.innerWidth <= 600 ? [110.8, 33.5] : [105.5, 34],
      pitch: 54,
      bearing: -12,
      maxPitch: 78,
      minZoom: 3,
      maxZoom: 9,
      style: 'https://demotiles.maplibre.org/style.json'
    });
    map.on('style.load', async () => {
      const artLayers = {
        background: { 'background-color': '#087f99' },
        'countries-fill': {
          'fill-color': ['match', ['get', 'ADM0_A3'], 'CHN', '#72ad4e', '#a8b86b'],
          'fill-opacity': 1
        },
        coastline: { 'line-color': '#48e0e5', 'line-width': 1.8, 'line-blur': 0 },
        'countries-boundary': { 'line-color': '#285c59', 'line-width': 0.8, 'line-opacity': 0.75 },
        geolines: { 'line-color': '#8ed9d8', 'line-opacity': 0.18, 'line-width': 0.65 },
        'crimea-fill': { 'fill-color': '#a8b86b' }
      };
      Object.entries(artLayers).forEach(([id, paint]) => {
        if (!map.getLayer(id)) return;
        Object.entries(paint).forEach(([property, value]) => map.setPaintProperty(id, property, value));
      });
      map.getStyle().layers.forEach((layer) => {
        if (layer.type !== 'symbol') return;
        map.setPaintProperty(layer.id, 'text-color', '#173d32');
        map.setPaintProperty(layer.id, 'text-halo-color', '#edf0ce');
        map.setPaintProperty(layer.id, 'text-halo-width', 0.8);
        map.setPaintProperty(layer.id, 'text-opacity', 1);
      });
      try {
        const labelImage = await map.loadImage('assets/images/map-label-texture.jpg');
        map.addImage('map-label-texture', labelImage.data, { pixelRatio: 6 });
        map.getStyle().layers.forEach((layer) => {
          if (layer.type !== 'symbol') return;
          map.setLayoutProperty(layer.id, 'icon-image', 'map-label-texture');
          map.setLayoutProperty(layer.id, 'icon-size', 0.45);
          map.setLayoutProperty(layer.id, 'icon-text-fit', 'both');
          map.setLayoutProperty(layer.id, 'icon-text-fit-padding', [2, 5, 2, 5]);
          map.setLayoutProperty(layer.id, 'icon-pitch-alignment', 'viewport');
          map.setLayoutProperty(layer.id, 'text-pitch-alignment', 'viewport');
          map.setLayoutProperty(layer.id, 'icon-rotation-alignment', 'viewport');
          map.setLayoutProperty(layer.id, 'icon-allow-overlap', true);
          map.setLayoutProperty(layer.id, 'text-allow-overlap', true);
          if (layer.id === 'countries-label') {
            map.setPaintProperty(layer.id, 'icon-opacity', ['case', ['==', ['get', 'NAME'], ''], 0, 1]);
          }
        });
      } catch (error) {
        console.warn('Map label texture could not load; keeping text halos.', error);
      }
      map.addSource('terrainSource', { type: 'raster-dem', url: 'https://tiles.mapterhorn.com/tilejson.json' });
      map.addSource('hillshadeSource', { type: 'raster-dem', url: 'https://tiles.mapterhorn.com/tilejson.json' });
      map.setTerrain({ source: 'terrainSource', exaggeration: 2.15 });
      map.addLayer({
        id: 'elevation-colors',
        type: 'color-relief',
        source: 'hillshadeSource',
        paint: {
          'color-relief-color': [
            'interpolate', ['linear'], ['elevation'],
            -100, 'rgba(65,156,84,0)',
            0, 'rgba(65,156,84,0)',
            1, '#2e9d50',
            300, '#59ad4c',
            800, '#8ebd50',
            1400, '#d1c568',
            2000, '#d5a563',
            2700, '#9a5c41',
            3400, '#613a35',
            4100, '#e5e3d5',
            4800, '#ffffff'
          ],
          'color-relief-opacity': 1
        }
      }, 'coastline');
      const firstLabel = map.getStyle().layers.find((layer) => layer.type === 'symbol')?.id;
      map.addLayer({
        id: 'hills',
        type: 'hillshade',
        source: 'hillshadeSource',
        paint: {
          'hillshade-shadow-color': '#17281b',
          'hillshade-highlight-color': '#fff2d5',
          'hillshade-accent-color': '#647044',
          'hillshade-exaggeration': 0.72,
          'hillshade-illumination-anchor': 'viewport'
        }
      }, firstLabel);
      map.addSource('lakes', { type: 'geojson', data: 'assets/data/lakes.geojson' });
      map.addSource('rivers', { type: 'geojson', data: 'assets/data/rivers.geojson' });
      map.addLayer({
        id: 'lakes',
        type: 'fill',
        source: 'lakes',
        paint: { 'fill-color': '#31c7d8', 'fill-opacity': 0.95, 'fill-outline-color': '#08758d' }
      }, firstLabel);
      map.addLayer({
        id: 'river-banks',
        type: 'line',
        source: 'rivers',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#086887',
          'line-width': ['interpolate', ['linear'], ['zoom'], 3, 0.8, 5, 1.8, 8, 3.2],
          'line-opacity': 0.9
        }
      }, firstLabel);
      map.addLayer({
        id: 'rivers',
        type: 'line',
        source: 'rivers',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#42e2ec',
          'line-width': ['interpolate', ['linear'], ['zoom'], 3, 0.35, 5, 0.9, 8, 1.9],
          'line-opacity': 0.95
        }
      }, firstLabel);
      mapLoaded = true;
      mapLoading.hidden = true;
      mapRoot.classList.remove('is-degraded');
      document.querySelector('.map-fallback').hidden = true;
      mapRoot.querySelector('.map-load-note')?.remove();
      renderMarkers();
    });
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true, showZoom: true, showCompass: true }));
    map.addControl(new maplibregl.TerrainControl({ source: 'terrainSource', exaggeration: 2.15 }));
    map.addControl(new maplibregl.FullscreenControl());
    map.on('load', () => {
      mapLoaded = true;
      mapLoading.hidden = true;
      renderMarkers();
    });
    map.on('error', (event) => {
      console.warn('Map tile error', event.error);
      if (!mapLoaded) showFallback('Terrain could not load. Check your connection or use list view.');
    });
    window.setTimeout(() => {
      if (!mapLoaded) showFallback('3D is taking longer to load. You can keep exploring cities or use list view.');
    }, 6500);
  } catch (error) {
    console.warn('Unable to initialize 3D map', error);
    showFallback('3D terrain is unavailable in this browser. Please use list view.');
  }

  function renderPanel() {
    const city = CITY_DATA[selectedSlug];
    const data = UNIVERSITY_DATA[selectedSlug];
    document.getElementById('panel-status').textContent = city.status === 'pilot'
      ? (zh() ? '首个试点 · 筹备中' : 'First pilot · Preparing')
      : (zh() ? '后续城市 · 意向登记' : 'Future city · Interest list');
    document.getElementById('panel-status').classList.toggle('pilot', city.status === 'pilot');
    document.getElementById('panel-code').textContent = city.code;
    document.getElementById('panel-city-name').textContent = cityName(selectedSlug);
    document.getElementById('panel-tagline').textContent = zh() ? city.taglineZh : city.tagline;
    document.getElementById('panel-count').textContent = String(data.universities.length).padStart(2, '0');
    const list = document.getElementById('panel-university-list');
    list.replaceChildren();
    data.universities.forEach((university) => {
      const link = document.createElement('a');
      link.href = university.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'university-link';
      const name = document.createElement('span');
      name.textContent = universityName(university);
      const arrow = document.createElement('span');
      arrow.textContent = '↗';
      arrow.setAttribute('aria-hidden', 'true');
      link.append(name, arrow);
      list.append(link);
    });
    document.getElementById('panel-city-link').href = `city.html?city=${selectedSlug}`;
    document.getElementById('panel-register').href = `get-started.html?type=visitor&city=${selectedSlug}`;
    renderLocal();
  }

  function selectCity(slug, updateHash = true) {
    if (!Object.hasOwn(UNIVERSITY_DATA, slug)) return;
    selectedSlug = slug;
    cityPanel.hidden = false;
    mapHint.hidden = true;
    setPanelTab('guide');
    renderMarkers();
    renderPanel();
    renderSearchResults();
    if (mapLoaded) {
      map.flyTo({ center: [UNIVERSITY_DATA[slug].lon, UNIVERSITY_DATA[slug].lat], zoom: 5.4, pitch: 58, duration: 1400 });
    }
    if (updateHash) history.replaceState(null, '', `#city=${slug}`);
  }

  function closeCityPanel() {
    selectedSlug = null;
    cityPanel.hidden = true;
    mapHint.hidden = false;
    renderMarkers();
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  document.getElementById('panel-close').addEventListener('click', closeCityPanel);

  function renderDirectory() {
    directory.replaceChildren();
    Object.entries(UNIVERSITY_DATA).forEach(([slug, data]) => {
      const card = document.createElement('article');
      card.className = 'directory-city';
      const heading = document.createElement('div');
      heading.className = 'directory-heading';
      const title = document.createElement('h3');
      title.textContent = cityName(slug);
      const count = document.createElement('span');
      count.textContent = `${String(data.universities.length).padStart(2, '0')} ${zh() ? '所高校' : 'universities'}`;
      heading.append(title, count);
      const list = document.createElement('ul');
      data.universities.forEach((university) => {
        const item = document.createElement('li');
        item.textContent = universityName(university);
        list.append(item);
      });
      const choose = document.createElement('button');
      choose.type = 'button';
      choose.className = 'text-link';
      choose.textContent = zh() ? '在地图中查看 →' : 'View on map →';
      choose.addEventListener('click', () => {
        setView(false);
        selectCity(slug);
        mapRoot.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      card.append(heading, list, choose);
      directory.append(card);
    });
  }

  function renderSearchResults() {
    const query = searchInput.value.trim().toLowerCase();
    resultsRoot.hidden = !query;
    resultsRoot.replaceChildren();
    if (!query) return;
    const matches = [];
    Object.entries(UNIVERSITY_DATA).forEach(([slug, data]) => {
      if (cityName(slug).toLowerCase().includes(query)) matches.push({ slug, university: null });
      data.universities.forEach((university) => {
        if (universityName(university).toLowerCase().includes(query)) matches.push({ slug, university });
      });
    });
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'search-empty';
      empty.textContent = zh() ? '没有找到匹配结果。试试 Wuhan、Beijing 或大学名称。' : 'No matches. Try Wuhan, Beijing or a university name.';
      resultsRoot.append(empty);
      return;
    }
    matches.slice(0, 7).forEach(({ slug, university }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'search-result';
      const title = document.createElement('strong');
      title.textContent = university ? universityName(university) : cityName(slug);
      const meta = document.createElement('span');
      meta.textContent = university ? `${cityName(slug)} · ${CITY_DATA[slug].status === 'pilot' ? (zh() ? '首个试点' : 'First pilot') : (zh() ? '后续意向' : 'Future interest')}` : (zh() ? '城市' : 'City');
      button.append(title, meta);
      button.addEventListener('click', () => {
        setView(false);
        selectCity(slug);
        searchInput.value = '';
        resultsRoot.hidden = true;
        mapRoot.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      resultsRoot.append(button);
    });
  }

  function setView(showList) {
    listMode = showList;
    mapLayout.hidden = listMode;
    directory.hidden = !listMode;
    mapButton.setAttribute('aria-pressed', String(!listMode));
    listButton.setAttribute('aria-pressed', String(listMode));
    mapButton.classList.toggle('is-active', !listMode);
    listButton.classList.toggle('is-active', listMode);
    resultsRoot.hidden = true;
  }

  searchInput.addEventListener('input', renderSearchResults);
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      searchInput.value = '';
      resultsRoot.hidden = true;
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      searchInput.focus();
    }
  });
  mapButton.addEventListener('click', () => setView(false));
  listButton.addEventListener('click', () => setView(true));
  document.addEventListener('wuzhou:language', () => {
    if (document.getElementById('experience-dialog').open) document.getElementById('experience-dialog').close();
    renderMarkers();
    if (selectedSlug) renderPanel();
    renderDirectory();
    renderSearchResults();
  });

  renderMarkers();
  if (selectedSlug) {
    cityPanel.hidden = false;
    mapHint.hidden = true;
    renderPanel();
  }
  renderDirectory();
  setView(false);
}
