'use strict';

const MEAL_ORDER = ['breakfast', 'lunch', 'dinner', 'snack'];
const RESTAURANTS = [
  { id: 363910, name_ko: '기숙사식당', name_cn: '宿舍食堂', location_ko: '기숙사식당 1층', location_cn: '宿舍食堂 1 楼', floor_ko: '1층', floor_cn: '1 楼' },
  { id: 221904, name_ko: '교직원식당', name_cn: '教职工食堂', location_ko: '기숙사식당동 2층', location_cn: '宿舍食堂楼 2 层', floor_ko: '2층', floor_cn: '2 楼' },
];
const DEFAULT_SERVICE_HOURS = {
  363910: { breakfast: { start: '08:00', end: '09:50' }, lunch: { start: '11:00', end: '14:00' }, dinner: { start: '16:30', end: '18:30' } },
  221904: { lunch: { start: '11:00', end: '14:00' }, dinner: { start: '17:00', end: '18:40' } },
};
const COPY = {
  ko: {
    brand: '아주대학교 식단', tools: '설정', done: '완료', now: '지금', skip: '메뉴로 바로가기',
    viewNow: '지금', viewCompare: '비교', viewWeek: '주간', viewDay: '하루', views: '보기',
    whereToEat: '어디서 먹을까', thisWeek: '이번 주', nextWeek: '다음 주', switchRestaurant: '식당 바꾸기',
    todayLabel: '오늘', tomorrowLabel: '내일',
    breakfast: '아침', lunch: '점심', dinner: '저녁', snack: '분식',
    windowName: letter => `${letter} 코너`, others: '기타', windowsLabel: '코너 선택', prevWindow: '이전 코너', nextWindow: '다음 코너',
    servingLeft: rest => `운영 중 · ${rest} 남음`, startsIn: (wait, range) => `${wait} 후 시작 · ${range}`,
    endedAt: range => `운영 종료 · ${range}`, previewAt: range => `예정 · ${range}`,
    hours: h => `${h}시간`, minutes: m => `${m}분`,
    serving: '운영 중', servingReference: '운영 중', upcoming: '운영 전', ended: '운영 종료', preview: '예정', closed: '운영 안 함', emptyService: '메뉴 없음', unconfirmed: '운영 여부 확인 필요', unknownService: '운영시간 미확인',
    holidayClosed: '주말·공휴일 휴무', closedDescription: '이날은 식당을 운영하지 않아요.', dayClosed: '휴무',
    notPublished: '아직 메뉴가 없어요', notPublishedDescription: '학교에서 게시하면 자동으로 업데이트돼요.',
    unavailableMeal: meal => `${meal} 미운영`, unavailableDescription: '다른 식사를 골라 보세요.', none: '미운영',
    empty: '등록된 메뉴가 없어요', emptyDescription: '다른 식사나 날짜를 골라 보세요.', tryOther: '다른 식사를 골라 보세요',
    offlineBanner: '오프라인 상태라 저장된 메뉴를 보여드려요.', cachedBanner: '저장된 메뉴를 보여드리고 있어요. 설정에서 새로고침해 주세요.',
    old: '메뉴가 한동안 업데이트되지 않았어요. 최신 정보는 학교 원문을 확인해 주세요.', noData: '메뉴 데이터를 불러오지 못했어요. 잠시 후 새로고침해 주세요.',
    fetchError: '이 식당의 메뉴를 불러오지 못했어요. 학교 원문을 확인해 주세요.', missing: '이 날짜의 데이터가 없어요.', futureMissing: '이 날짜의 메뉴 정보가 아직 없어요.',
    savedMenu: '학교 페이지에서 이 날짜 메뉴가 사라져, 이전에 저장한 메뉴를 보여드려요.', staleRestaurant: '최신 메뉴를 가져오지 못해 이전에 저장한 메뉴를 보여드려요.',
    translationMissing: '일부 번역이 준비되지 않아 한국어 원문으로 표시해요.',
    refresh: '메뉴 새로고침', refreshing: '새로고침 중…', refreshOffline: '오프라인에서는 새로고침할 수 없어요. 인터넷에 연결한 뒤 다시 시도해 주세요.',
    source: '학교 원문 보기', operating: '운영 안내', appearance: '화면 모드', themeSystem: '시스템', themeLight: '라이트', themeDark: '다크',
    updated: '업데이트', footer: '비공식 식단 안내 · 실제 메뉴는 학교 공지를 따릅니다',
    disclaimer: '아주대학교와 무관한 비공식 오픈소스 식단 안내입니다. 매일 00:00(KST)에 학교 공지를 자동으로 가져와요.',
    share: '메뉴 복사', copied: '메뉴를 복사했어요', copyHint: '자동 복사가 불가능해요. 아래 내용을 길게 눌러 복사해 주세요.', close: '닫기',
    weekdays: ['월', '화', '수', '목', '금', '토', '일'],
  },
  cn: {
    brand: '亚洲大学食堂', tools: '设置', done: '完成', now: '现在', skip: '跳到菜单',
    viewNow: '现在', viewCompare: '对比', viewWeek: '本周', viewDay: '全天', views: '视图',
    whereToEat: '去哪边吃', thisWeek: '本周', nextWeek: '下周', switchRestaurant: '切换食堂',
    todayLabel: '今天', tomorrowLabel: '明天',
    breakfast: '早餐', lunch: '午餐', dinner: '晚餐', snack: '小吃',
    windowName: letter => `${letter} 窗口`, others: '其他', windowsLabel: '选择窗口', prevWindow: '上一个窗口', nextWindow: '下一个窗口',
    servingLeft: rest => `供餐中 · 还剩 ${rest}`, startsIn: (wait, range) => `${wait}后开始 · ${range}`,
    endedAt: range => `已结束 · ${range}`, previewAt: range => `预告 · ${range}`,
    hours: h => `${h} 小时`, minutes: m => `${m} 分`,
    serving: '供餐中', servingReference: '供餐中', upcoming: '未开始', ended: '已结束', preview: '预告', closed: '不供应', emptyService: '暂无菜单', unconfirmed: '供餐待确认', unknownService: '时间待确认',
    holidayClosed: '节假日不营业', closedDescription: '这一天食堂休息。', dayClosed: '不营业',
    notPublished: '菜单还没公布', notPublishedDescription: '学校公布后会自动更新。',
    unavailableMeal: meal => `不供应${meal}`, unavailableDescription: '换个餐次看看。', none: '不供应',
    empty: '暂时没有这份菜单', emptyDescription: '换个餐次或日期看看。', tryOther: '换个餐次看看',
    offlineBanner: '当前离线，显示的是已保存的菜单。', cachedBanner: '显示的是已保存的菜单，可在设置里刷新。',
    old: '菜单有一段时间没更新了，最新安排请以学校原文为准。', noData: '菜单数据加载失败，请稍后刷新。',
    fetchError: '这间食堂的菜单暂时获取失败，请查看学校原文。', missing: '这一天暂无数据。', futureMissing: '这一天的菜单还没有数据。',
    savedMenu: '学校页面已撤下这天的菜单，显示的是之前保存的版本。', staleRestaurant: '本次没能获取最新菜单，显示的是之前保存的版本。',
    translationMissing: '部分译文暂缺，先显示韩文原名。',
    refresh: '刷新菜单', refreshing: '正在刷新…', refreshOffline: '当前离线，无法刷新。请联网后再试。',
    source: '查看学校原文', operating: '营业说明', appearance: '外观', themeSystem: '跟随系统', themeLight: '浅色', themeDark: '深色',
    updated: '更新于', footer: '非官方菜单助手 · 实际供应以学校公告为准',
    disclaimer: '这是与亚洲大学无关的非官方开源菜单助手，每天 00:00（韩国时间）自动同步学校公告。',
    share: '复制菜单', copied: '已复制菜单', copyHint: '无法自动复制，请长按下面的内容手动复制。', close: '关闭',
    weekdays: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  },
};
const ICONS = {
  refresh: '<path d="M20 7v5h-5M4 17v-5h5M5.5 7a7 7 0 0 1 11.7-2L20 8M4 16l2.8 3A7 7 0 0 0 18.5 17"/>',
  right: '<path d="m10 6 6 6-6 6"/>',
  left: '<path d="m14 6-6 6 6 6"/>',
  external: '<path d="M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8"/>',
  more: '<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
  swap: '<path d="m7 4-3 3 3 3M4 7h16M17 20l3-3-3-3M20 17H4"/>',
  now: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  compare: '<rect x="3.5" y="4" width="17" height="7" rx="2.5"/><rect x="3.5" y="13" width="17" height="7" rx="2.5"/>',
  week: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4m8-4v4"/>',
  day: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-4a3 3 0 0 0-1-2c3-.3 6-1.5 6-6a5 5 0 0 0-1.5-3.5A5 5 0 0 0 18 3s-1.5-.5-4 1a14 14 0 0 0-6 0C5.5 2.5 4 3 4 3a5 5 0 0 0-.5 3.5A5 5 0 0 0 2 10c0 4.5 3 5.7 6 6a3 3 0 0 0-1 2v4"/>',
};
function getKstDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const value = type => parts.find(part => part.type === type).value;
  return `${value('year')}-${value('month')}-${value('day')}`;
}

function getKstMinutes(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  return Number(parts.find(part => part.type === 'hour').value) * 60 + Number(parts.find(part => part.type === 'minute').value);
}
function nextDate(date) { const value = new Date(`${date}T12:00:00Z`); value.setUTCDate(value.getUTCDate() + 1); return value.toISOString().slice(0, 10); }
function validDate(date) { return typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(new Date(`${date}T12:00:00Z`).getTime()) && new Date(`${date}T12:00:00Z`).toISOString().slice(0, 10) === date; }
function clockMinutes(clock) { const [hour, minute] = clock.split(':').map(Number); return hour * 60 + minute; }
function serviceHours(restaurant, restaurantId) {
  const hours = Object.fromEntries(Object.entries(DEFAULT_SERVICE_HOURS[restaurantId] || DEFAULT_SERVICE_HOURS[363910]).map(([meal, value]) => [meal, { ...value, source: 'fallback' }]));
  for (const meal of ['breakfast', 'lunch', 'dinner']) {
    const value = restaurant?.service_hours?.[meal];
    if (value === null) hours[meal] = null;
    else if (value && /^[0-2]\d:[0-5]\d$/.test(value.start) && /^[0-2]\d:[0-5]\d$/.test(value.end) && clockMinutes(value.start) < clockMinutes(value.end) && clockMinutes(value.end) < 1440) hours[meal] = { start: value.start, end: value.end, source: ['daily_menu', 'restaurant_notice'].includes(value.source) ? value.source : 'fallback' };
  }
  return hours;
}
function findRestaurant(schedule, date, restaurantId) { return schedule.weeks.find(week => week.days[date])?.days[date]?.restaurants?.find(restaurant => Number(restaurant.id) === restaurantId); }
function dataFreshness(value, now = new Date()) {
  if (!buildSchedule(value, now).weeks.length) return 'missing';
  const age = now.getTime() - new Date(value?.generated_at).getTime();
  if (!Number.isFinite(age) || age < -5 * 60 * 1000) return 'unknown';
  return age > 36 * 60 * 60 * 1000 ? 'old' : 'fresh';
}
function serviceStatus(restaurant, restaurantId, date, meal, section, now = new Date(), fresh = true) {
  if (!restaurant || restaurant.fetch_status === 'error') return 'emptyService';
  // A past meal is over whether or not its saved copy could be re-confirmed.
  const pastDay = date < getKstDate(now);
  if (!pastDay && (!fresh || restaurant.fetch_status === 'stale')) return 'unconfirmed';
  const hours = serviceHours(restaurant, restaurantId)[meal];
  if (hours === null) return 'closed';
  if (!(section?.items || []).some(item => !isNotice(item))) return 'emptyService';
  if (date > getKstDate(now)) return 'preview';
  if (pastDay) return 'ended';
  if (!hours) return 'unknownService';
  const minutes = getKstMinutes(now);
  if (minutes < clockMinutes(hours.start)) return 'upcoming';
  if (minutes >= clockMinutes(hours.end)) return 'ended';
  return hours.source === 'fallback' ? 'servingReference' : 'serving';
}
function firstServiceMeal(schedule, date, restaurantId) {
  const hours = serviceHours(findRestaurant(schedule, date, restaurantId), restaurantId);
  return ['breakfast', 'lunch', 'dinner'].find(meal => hours[meal]) || Object.keys(DEFAULT_SERVICE_HOURS[restaurantId] || DEFAULT_SERVICE_HOURS[363910])[0];
}
function selectDefaultMenu(data, restaurantId = 363910, now = new Date()) {
  const schedule = buildSchedule(data, now);
  const today = schedule.today;
  const hours = serviceHours(findRestaurant(schedule, today, restaurantId), restaurantId);
  const minutes = getKstMinutes(now);
  const meal = ['breakfast', 'lunch', 'dinner'].find(key => hours[key] && minutes < clockMinutes(hours[key].end));
  const date = meal ? today : nextDate(today);
  return { restaurantId, date, meal: meal || firstServiceMeal(schedule, date, restaurantId), week: schedule.weeks.find(week => week.days[date])?.key || schedule.initialWeek };
}
function initialSelection(data, query = '', now = new Date()) {
  const params = new URLSearchParams(query);
  const requestedId = Number(params.get('restaurant'));
  const restaurantId = RESTAURANTS.some(info => info.id === requestedId) ? requestedId : 363910;
  const automatic = selectDefaultMenu(data, restaurantId, now);
  const date = validDate(params.get('date')) ? params.get('date') : automatic.date;
  const meal = MEAL_ORDER.includes(params.get('meal')) ? params.get('meal') : date === automatic.date ? automatic.meal : firstServiceMeal(buildSchedule(data, now), date, restaurantId);
  const linked = validDate(params.get('date')) || MEAL_ORDER.includes(params.get('meal')) || params.has('window');
  return { restaurantId, date, meal, week: buildSchedule(data, now).weeks.find(week => week.days[date])?.key || automatic.week, sectionName: params.get('window'), automatic: !linked, linked };
}

function buildSchedule(data, now = new Date()) {
  const validDays = days => Object.fromEntries(Object.entries(days || {}).filter(([date]) => /^\d{4}-\d{2}-\d{2}$/.test(date)).sort(([a], [b]) => a.localeCompare(b)));
  const weeks = [{ key: 'this', days: validDays(data?.days) }, { key: 'next', days: validDays(data?.next_week?.days) }]
    .map(week => ({ ...week, dates: Object.keys(week.days) })).filter(week => week.dates.length);
  const today = getKstDate(now);
  const day = new Date(`${today}T12:00:00+09:00`).getUTCDay();
  const activeWeek = weeks.find(week => week.dates.includes(today)) || ((day === 0 || day === 6) && weeks.find(week => week.key === 'next')) || weeks[0];
  return { weeks, today, initialWeek: activeWeek?.key || 'this', initialDate: activeWeek?.dates.includes(today) ? today : activeWeek?.dates[0] || '' };
}

function isNotice(item) {
  if (item.kind === 'note') return true;
  return /^(?:\s*[*※]|\s*\()|위 메뉴|시장 상황|운영시간|예약 가능합니다|픽업시간|단일코너.*운영|원하는 토핑|간편식 판매|(?:중식|증식|석식|테이크아웃)\s*\([\d,]+원\)/.test(item.ko || '');
}
function hasEmptyMeals(restaurant) {
  return MEAL_ORDER.every(key => {
    const sections = restaurant.meals?.[key]?.sections;
    return Array.isArray(sections) && !sections.some(section => section.items?.some(item => !isNotice(item)));
  });
}
function isClosedDay(restaurant, date) {
  if (restaurant?.fetch_status !== 'ok' || !hasEmptyMeals(restaurant)) return false;
  if (restaurant.menu_status === 'closed' && restaurant.closure?.source === 'daily_menu' && restaurant.closure.text?.trim()) return true;
  if (restaurant.menu_status && !['empty', 'closed'].includes(restaurant.menu_status)) return false;
  // Keep the requested weekend fallback; empty weekdays need explicit evidence.
  return validDate(date) && [0, 6].includes(new Date(`${date}T12:00:00Z`).getUTCDay());
}
function isUnpublishedDay(restaurant, date, today = getKstDate()) {
  return restaurant?.fetch_status === 'ok' && hasEmptyMeals(restaurant) && !isClosedDay(restaurant, date)
    && (restaurant.menu_status === 'not_published' || (validDate(date) && date >= today && restaurant.menu_status !== 'unavailable'));
}
const WINDOW_LETTER = /^([A-Z])\s*(?:코너|窗口)?$/i;
function splitWindows(sections) {
  const hasFood = section => section.items.some(item => !isNotice(item));
  const lettered = sections.filter(section => WINDOW_LETTER.test(section.name_ko.trim()) && hasFood(section));
  // Without A/B windows (e.g. a single dinner line), the first dish window stays the headline.
  const primary = lettered.length ? lettered : sections.filter(hasFood).slice(0, 1);
  return { primary, others: sections.filter(section => !primary.includes(section)) };
}
function compareMeals(restaurants) { return MEAL_ORDER.filter(meal => (restaurants || []).some(restaurant => availableMeals(restaurant).includes(meal))); }
function availableMeals(restaurant) { return MEAL_ORDER.filter(key => restaurant?.meals?.[key]?.sections?.some(section => section.items?.some(item => !isNotice(item)))); }
function unavailableMeal(restaurant, meal) { const meals = availableMeals(restaurant); return restaurant?.fetch_status === 'ok' && meals.length > 0 && !meals.includes(meal); }
function operatingNotices(restaurant) {
  const meals = availableMeals(restaurant);
  const seen = new Set();
  return MEAL_ORDER.filter(meal => !meals.includes(meal)).flatMap(meal => restaurant?.meals?.[meal]?.sections || []).flatMap(section => section.items || []).filter(item => {
    if (!isNotice(item) || seen.has(item.ko)) return false;
    seen.add(item.ko); return true;
  });
}
function validTranslation(original, translated) { return typeof translated === 'string' && translated.trim() !== '' && !/[가-힣]/.test(translated) && (translated !== original || !/[가-힣]/.test(original)); }
function menuSections(restaurant, meal) { return (restaurant?.meals?.[meal]?.sections || []).filter(section => section.items?.length); }
function resolveSection(restaurant, meal, preferred) { const sections = menuSections(restaurant, meal); const hasFood = section => section.items.some(item => !isNotice(item)); return sections.find(section => section.name_ko === preferred) || sections.find(section => /^A(?:코너|창구|窗口)?$/i.test(section.name_ko.replace(/\s/g, '')) && hasFood(section)) || sections.find(hasFood) || sections[0]; }
function allDates(schedule) { return [...new Set(schedule.weeks.flatMap(week => week.dates))].sort(); }
function stepDate(schedule, date, direction) { const dates = [...new Set([...allDates(schedule), date].filter(Boolean))].sort(); const index = dates.indexOf(date); return dates[index + direction] || date; }
function calendarMonths(schedule, calendarWeek, menuWeek) {
  const week = schedule.weeks.find(item => item.key === calendarWeek) || schedule.weeks.find(item => item.key === menuWeek);
  return [...new Set((week?.dates || []).map(date => date.slice(0, 7)))];
}
function stepCalendarMonth(schedule, calendarWeek, menuWeek, month, direction) {
  const months = calendarMonths(schedule, calendarWeek, menuWeek);
  return months[months.indexOf(month) + direction] || month;
}
function storageRead(key) { try { return localStorage.getItem(key); } catch { return null; } }
function storageWrite(key, value) { try { localStorage.setItem(key, value); } catch { /* Preferences are optional. */ } }
let state, data, schedule, toastTimer;
let offlineFallback = false, offlineState = 'cachePending';
let lastHeroKey = '', pendingDirection = 0;
const VIEWS = ['now', 'compare', 'week', 'day'];
const THEMES = ['system', 'light', 'dark'];
const THEME_COLORS = { light: '#ffffff', dark: '#000000' };
const OTHERS_KEY = '__others';
const LAST_KEY = '__last';
const $ = id => document.getElementById(id);
const el = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text != null) node.textContent = text; return node; };
const copy = () => COPY[state.lang];
const isChinese = () => state.lang === 'cn';
const locale = () => isChinese() ? 'zh-CN' : 'ko-KR';
const localized = (original, translated) => isChinese() && validTranslation(original, translated) ? translated : original || '';
const itemText = item => localized(item.ko, item.cn);
const restaurantsOn = date => schedule.weeks.find(week => week.days[date])?.days[date]?.restaurants || [];
const restaurantOn = (date, id) => restaurantsOn(date).find(restaurant => Number(restaurant.id) === id);
const infoOf = id => RESTAURANTS.find(info => info.id === id) || RESTAURANTS[0];
const nameOf = id => { const info = infoOf(id); return isChinese() ? info.name_cn : info.name_ko; };
const mealsFor = (date, id) => availableMeals(restaurantOn(date, id));
const fresh = () => dataFreshness(data) === 'fresh' && navigator.onLine && !offlineFallback;

function icon(name) {
  const span = el('span');
  // Markup is limited to these static SVG paths. External menu text always uses textContent.
  span.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  return span.firstChild;
}
function dateText(date, options) { return date ? new Intl.DateTimeFormat(locale(), { timeZone: 'Asia/Seoul', ...options }).format(new Date(`${date}T12:00:00+09:00`)) : ''; }
function weekdayIndex(date) { return (new Date(`${date}T12:00:00Z`).getUTCDay() + 6) % 7; }
function dayLabel(date) {
  const short = dateText(date, { month: 'long', day: 'numeric' });
  if (date === schedule.today) return `${copy().todayLabel} · ${short}`;
  if (date === nextDate(schedule.today)) return `${copy().tomorrowLabel} · ${short}`;
  return `${copy().weekdays[weekdayIndex(date)]} · ${short}`;
}
function showStatus(id, text) { $(id).textContent = text || ''; $(id).hidden = !text; }
function haptic() { try { navigator.vibrate?.(8); } catch { /* optional */ } }
function duration(total) {
  const hours = Math.floor(total / 60), minutes = total % 60;
  return [hours ? copy().hours(hours) : '', minutes || !hours ? copy().minutes(minutes) : ''].filter(Boolean).join(' ');
}

function closeSheet(dialog) {
  if (!dialog.open || dialog.classList.contains('is-closing')) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { dialog.close(); return; }
  dialog.classList.add('is-closing');
  const finish = () => { dialog.classList.remove('is-closing'); dialog.close(); };
  dialog.addEventListener('animationend', finish, { once: true });
  setTimeout(() => { if (dialog.open) finish(); }, 450);
}
function openSheet(id) { for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close(); $(id).showModal(); }

/* Selection */
function fitMeal(meals, preferred) { return meals.includes(preferred) || !meals.length ? preferred : meals[0]; }
function setSelection(changes, direction = 0) { Object.assign(state, changes); pendingDirection = direction; renderAll(); }
function chooseDate(date) {
  const week = schedule.weeks.find(item => item.dates.includes(date));
  if (!week) return;
  haptic();
  setSelection({ automatic: false, week: week.key, date, meal: fitMeal(mealsFor(date, state.restaurantId), state.meal), windowKey: null, view: 'now' }, date > state.date ? 1 : date < state.date ? -1 : 0);
}
function chooseRestaurant(id, view = state.view) {
  haptic();
  storageWrite('menuRestaurant', String(id));
  const changed = id !== state.restaurantId;
  state.restaurantId = id;
  state.view = view;
  if (state.automatic) { refreshAutomaticSelection(true); return; }
  setSelection({ meal: fitMeal(mealsFor(state.date, id), state.meal), windowKey: changed ? null : state.windowKey });
}
function chooseMeal(meal, direction = 0, view = state.view) {
  haptic();
  setSelection({ automatic: false, meal, windowKey: null, view }, direction || (MEAL_ORDER.indexOf(meal) > MEAL_ORDER.indexOf(state.meal) ? 1 : -1));
}
function switchView(view) {
  if (view === state.view) return;
  haptic();
  state.view = view;
  renderViews();
  window.scrollTo({ top: 0 });
}
function stepMeal(direction, windowKey) {
  const meals = mealsFor(state.date, state.restaurantId);
  const index = meals.indexOf(state.meal);
  const target = index < 0 ? meals[direction > 0 ? 0 : meals.length - 1] : meals[index + direction];
  if (target) { haptic(); setSelection({ automatic: false, meal: target, windowKey }, direction); return; }
  const date = stepDate(schedule, state.date, direction);
  if (date === state.date) return;
  const week = schedule.weeks.find(item => item.dates.includes(date));
  const next = mealsFor(date, state.restaurantId);
  haptic();
  setSelection({ automatic: false, week: week.key, date, meal: next.length ? next[direction > 0 ? 0 : next.length - 1] : state.meal, windowKey }, direction);
}
function refreshAutomaticSelection(force = false) {
  const now = new Date();
  const previousToday = schedule.today;
  schedule = buildSchedule(data, now);
  if (!state.automatic && !force) { if (previousToday !== schedule.today) renderAll(); else renderNow(); return; }
  const selected = selectDefaultMenu(data, state.restaurantId, now);
  const changed = selected.date !== state.date || selected.meal !== state.meal || selected.week !== state.week || previousToday !== schedule.today;
  if (force) {
    state.automatic = true; state.linked = false;
    const url = new URL(window.location.href);
    for (const key of ['date', 'meal', 'window', 'restaurant']) url.searchParams.delete(key);
    window.history.replaceState(null, '', url);
  }
  if (changed || force) { Object.assign(state, selected); state.windowKey = null; renderAll(); }
  else renderNow();
}

/* Status line under the hero */
function serviceLine(restaurant, id, date, meal, section) {
  const hours = serviceHours(restaurant, id)[meal];
  const range = hours ? `${hours.start}–${hours.end}` : '';
  const status = serviceStatus(restaurant, id, date, meal, section, new Date(), fresh());
  const minutes = getKstMinutes();
  if ((status === 'serving' || status === 'servingReference') && hours) {
    const start = clockMinutes(hours.start), end = clockMinutes(hours.end);
    return { text: copy().servingLeft(duration(end - minutes)), pct: Math.round((minutes - start) / (end - start) * 100), live: true };
  }
  if (status === 'upcoming' && hours) return { text: copy().startsIn(duration(clockMinutes(hours.start) - minutes), range), pct: 0 };
  if (status === 'ended' && range) return { text: copy().endedAt(range), pct: 100 };
  if (status === 'preview' && range) return { text: copy().previewAt(range), pct: 0 };
  return { text: [copy()[status], range].filter(Boolean).join(' · '), pct: 0 };
}

/* Windows: A/B each get a tab; every other window shares one */
function windowTabs(restaurant, meal, date) {
  if (isClosedDay(restaurant, date) || !availableMeals(restaurant).includes(meal)) return [];
  const { primary, others } = splitWindows(menuSections(restaurant, meal));
  const tabs = primary.map(section => {
    const letter = WINDOW_LETTER.exec(section.name_ko.trim());
    return { key: section.name_ko, label: letter ? copy().windowName(letter[1].toUpperCase()) : localized(section.name_ko, section.name_cn), section };
  });
  if (others.length) tabs.push({ key: OTHERS_KEY, label: copy().others, others });
  return tabs;
}
function heroDish(section) {
  const food = section.items.filter(item => !isNotice(item));
  const notes = section.items.filter(isNotice);
  return { main: food.length ? itemText(food[0]) : notes.map(itemText).join(' '), items: food.slice(1).map(itemText), sides: food.slice(1).map(itemText).join(' · '), notes: food.length ? notes.map(itemText).join(' ') : '' };
}

function segmented(container, options, selected, onChoose) {
  const index = options.findIndex(option => option.value === selected);
  container.style.setProperty('--count', options.length || 1);
  container.style.setProperty('--index', Math.max(0, index));
  container.classList.toggle('no-selection', index < 0);
  const existing = [...container.children];
  const reusable = existing.length === options.length && existing.every((node, i) => node.dataset.value === String(options[i].value));
  const nodes = reusable ? existing : options.map(option => {
    const node = el('button', 'segment');
    node.type = 'button'; node.setAttribute('role', 'tab'); node.dataset.value = String(option.value);
    node.addEventListener('click', () => onChoose(option.value));
    return node;
  });
  options.forEach((option, i) => { nodes[i].textContent = option.label; nodes[i].setAttribute('aria-selected', String(i === index)); });
  if (!reusable) container.replaceChildren(...nodes);
}

function cardContent(tab) {
  const nodes = [];
  if (tab.section) {
    const dish = heroDish(tab.section);
    const main = el('h1', 'card-main', dish.main); main.id = 'nowMain';
    nodes.push(main);
    if (dish.items.length) {
      const list = el('ul', 'hero-list');
      list.append(...dish.items.map(text => el('li', '', text)));
      nodes.push(list);
    }
    if (dish.notes) nodes.push(el('p', 'hero-notes', dish.notes));
    return nodes;
  }
  const heading = el('h1', 'sr-only', copy().others); heading.id = 'nowMain';
  nodes.push(heading);
  for (const section of tab.others) {
    const dish = heroDish(section);
    const row = el('div', 'other-row');
    const items = el('ul', 'other-items');
    items.append(...[dish.main, ...dish.items].map(text => el('li', '', text)));
    row.append(el('p', 'other-name', localized(section.name_ko, section.name_cn)), items);
    nodes.push(row);
  }
  return nodes;
}

function emptyContent(restaurant) {
  const closed = isClosedDay(restaurant, state.date);
  const unpublished = isUnpublishedDay(restaurant, state.date);
  const unavailable = unavailableMeal(restaurant, state.meal);
  const title = el('h1', 'hero-empty', closed ? copy().holidayClosed : unpublished ? copy().notPublished : unavailable ? copy().unavailableMeal(copy()[state.meal]) : copy().empty);
  title.id = 'nowMain';
  return [title, el('p', 'hero-empty-text', closed ? copy().closedDescription : unpublished ? copy().notPublishedDescription : unavailable ? copy().unavailableDescription : copy().emptyDescription)];
}

function currentTabs() {
  const restaurant = restaurantOn(state.date, state.restaurantId);
  const tabs = windowTabs(restaurant, state.meal, state.date);
  if (state.windowKey === LAST_KEY) state.windowKey = tabs.length ? tabs[tabs.length - 1].key : null;
  const index = Math.max(0, tabs.findIndex(tab => tab.key === state.windowKey));
  return { restaurant, tabs, index };
}

function renderNow() {
  const { restaurant, tabs, index } = currentTabs();
  const current = tabs[index];
  $('nowMeta').textContent = `${dayLabel(state.date)} · ${copy()[state.meal] || ''}`;

  const card = el('article', 'stack-card');
  card.id = 'frontCard';
  if (current) {
    const head = el('div', 'card-head');
    head.append(el('span', 'card-label', current.label));
    if (tabs.length > 1) head.append(el('span', 'card-count', `${index + 1} / ${tabs.length}`));
    card.append(head, ...cardContent(current));
  } else card.append(...emptyContent(restaurant));
  const peeks = Math.min(2, Math.max(0, tabs.length - 1 - index));
  const layers = [];
  for (let depth = peeks; depth >= 1; depth--) { const peek = el('div', `stack-peek peek-${depth}`); peek.setAttribute('aria-hidden', 'true'); layers.push(peek); }
  const stack = $('cardStack');
  stack.replaceChildren(...layers, card);
  stack.classList.toggle('has-peeks', peeks > 0);

  const key = `${state.date}|${state.restaurantId}|${state.meal}|${current?.key || ''}|${state.lang}`;
  if (key !== lastHeroKey) {
    card.classList.add('is-entering', pendingDirection < 0 ? 'from-left' : 'from-back');
    lastHeroKey = key;
  }
  pendingDirection = 0;

  $('nowStatusLine').hidden = !tabs.length;
  if (tabs.length) {
    const line = serviceLine(restaurant, state.restaurantId, state.date, state.meal, tabs[0].section || tabs[0].others[0]);
    $('nowStatus').textContent = line.text;
    $('liveDot').classList.toggle('is-live', !!line.live);
  }
  $('stackNav').hidden = tabs.length < 2;
  $('stackDots').replaceChildren(...tabs.map((tab, i) => el('span', i === index ? 'is-on' : '')));
  $('prevCard').setAttribute('aria-label', copy().prevWindow);
  $('nextCard').setAttribute('aria-label', copy().nextWindow);

  let message = '';
  if (!restaurant && state.date) message = state.date > schedule.today ? copy().futureMissing : copy().missing;
  else if (restaurant?.fetch_status === 'error') message = copy().fetchError;
  else if (restaurant?.fetch_status === 'stale' && tabs.length) message = restaurant.stale_reason === 'source_empty' ? copy().savedMenu : copy().staleRestaurant;
  else if (isChinese() && menuSections(restaurant, state.meal).some(section => !validTranslation(section.name_ko, section.name_cn) || section.items.some(item => !validTranslation(item.ko, item.cn)))) message = copy().translationMissing;
  showStatus('restaurantStatus', message);
  const freshness = dataFreshness(data);
  showStatus('dataStatus', freshness === 'missing' ? copy().noData : !navigator.onLine ? copy().offlineBanner : offlineFallback ? copy().cachedBanner : freshness !== 'fresh' ? copy().old : '');
  $('shareButton').disabled = !menuSections(restaurant, state.meal).length || isClosedDay(restaurant, state.date);
  $('nowButton').hidden = state.automatic || !data;
  $('placeLabel').textContent = nameOf(state.restaurantId);
}

/* Swiping walks through every window of the day: past the last window it moves to the next meal. */
function stepCard(direction) {
  const { tabs, index } = currentTabs();
  const target = tabs[index + direction];
  if (target) { haptic(); setSelection({ windowKey: target.key }, direction); return; }
  stepMeal(direction, direction < 0 ? LAST_KEY : null);
}
function flyCard(card, direction) {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { stepCard(direction); return; }
  card.classList.remove('is-dragging');
  card.style.transform = '';
  card.classList.add(direction > 0 ? 'fly-left' : 'fly-right');
  let done = false;
  const finish = () => { if (done) return; done = true; stepCard(direction); };
  card.addEventListener('transitionend', finish, { once: true });
  setTimeout(finish, 320);
}
function observeStack() {
  const stack = $('cardStack');
  let drag = null;
  stack.addEventListener('pointerdown', event => {
    const card = event.target.closest('.stack-card');
    if (!card || $('stackNav').hidden || (event.pointerType === 'mouse' && event.button !== 0)) return;
    drag = { card, x: event.clientX, y: event.clientY, time: Date.now(), active: false, id: event.pointerId };
  });
  stack.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.active) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
      if (Math.abs(dx) < 8) return;
      drag.active = true;
      drag.card.classList.add('is-dragging');
      drag.card.setPointerCapture?.(event.pointerId);
    }
    drag.card.style.transform = `translate3d(${dx}px, 0, 0) rotate(${dx / 28}deg)`;
  });
  const release = event => {
    if (!drag || event.pointerId !== drag.id) return;
    const { card, active } = drag;
    const dx = event.clientX - drag.x;
    const fast = Math.abs(dx) / Math.max(1, Date.now() - drag.time) > 0.5;
    drag = null;
    if (!active) return;
    if (Math.abs(dx) > 90 || (fast && Math.abs(dx) > 40)) { flyCard(card, dx < 0 ? 1 : -1); return; }
    card.classList.remove('is-dragging');
    card.style.transform = '';
  };
  stack.addEventListener('pointerup', release);
  stack.addEventListener('pointercancel', release);
  stack.addEventListener('click', event => { if (event.target.closest('.stack-peek')) flyCard($('frontCard'), 1); });
  $('nextCard').addEventListener('click', () => flyCard($('frontCard'), 1));
  $('prevCard').addEventListener('click', () => stepCard(-1));
}

function choiceButton({ name, aside, main, sides, selected, disabled, small, onClick }) {
  const button = el('button', `choice tap${small ? ' choice-small' : ''}${selected ? ' is-selected' : ''}`);
  button.type = 'button';
  button.disabled = !!disabled;
  button.setAttribute('aria-pressed', String(!!selected));
  const head = el('span', 'choice-head');
  const label = el('span', 'choice-name'); label.append(el('span', 'dot'), el('span', '', name));
  head.append(label);
  if (aside) head.append(el('span', 'choice-aside', aside));
  button.append(head, el('span', 'choice-main', main));
  if (sides) button.append(el('span', 'choice-sides', sides));
  button.addEventListener('click', onClick);
  return button;
}

function renderCompare() {
  $('compareMeta').textContent = `${dayLabel(state.date)} · ${copy()[state.meal] || ''}`;
  $('compareTitle').textContent = copy().whereToEat;
  $('compareBlocks').replaceChildren(...RESTAURANTS.map(info => {
    const restaurant = restaurantOn(state.date, info.id);
    const tabs = windowTabs(restaurant, state.meal, state.date);
    const head = tabs[0]?.section;
    const dish = head ? heroDish(head) : null;
    const closed = isClosedDay(restaurant, state.date);
    const line = head ? serviceLine(restaurant, info.id, state.date, state.meal, head) : null;
    return choiceButton({
      name: nameOf(info.id),
      aside: line ? line.text.split(' · ')[0] : '',
      main: dish ? dish.main : closed ? copy().holidayClosed : copy().unavailableMeal(copy()[state.meal]),
      sides: dish ? dish.sides.split(' · ').slice(0, 2).join(' · ') : copy().tryOther,
      selected: info.id === state.restaurantId,
      onClick: () => chooseRestaurant(info.id, 'now'),
    });
  }));
}

function renderWeek() {
  $('weekMeta').textContent = `${nameOf(state.restaurantId)} · ${copy()[state.meal] || ''}`;
  $('weekTitle').textContent = copy().viewWeek;
  $('weekList').replaceChildren(...schedule.weeks.map(week => {
    const group = el('div', 'week-group');
    if (week.key === 'next' && schedule.weeks.length > 1) group.append(el('p', 'week-group-title', copy().nextWeek));
    for (const date of week.dates) {
      const restaurant = week.days[date]?.restaurants?.find(item => Number(item.id) === state.restaurantId);
      const closed = isClosedDay(restaurant, date);
      const head = windowTabs(restaurant, state.meal, date)[0]?.section;
      const row = el('button', `day-row tap${date === state.date ? ' is-selected' : ''}${date === schedule.today ? ' is-today' : ''}`);
      row.type = 'button';
      row.disabled = closed;
      row.setAttribute('aria-pressed', String(date === state.date));
      const when = el('span', 'day-date');
      when.append(el('span', 'day-week', copy().weekdays[weekdayIndex(date)]), el('span', 'day-num', String(Number(date.slice(8)))));
      const what = el('span', 'day-main');
      what.append(el('span', `dot${date === state.date ? ' is-on' : ''}`), el('span', '', head ? heroDish(head).main : closed ? copy().dayClosed : copy().none));
      row.append(when, what);
      row.addEventListener('click', () => chooseDate(date));
      group.append(row);
    }
    return group;
  }));
}

function renderDay() {
  $('dayMeta').textContent = nameOf(state.restaurantId);
  $('dayTitle').textContent = dayLabel(state.date);
  const restaurant = restaurantOn(state.date, state.restaurantId);
  const hours = serviceHours(restaurant, state.restaurantId);
  const meals = MEAL_ORDER.filter(meal => meal !== 'snack' || availableMeals(restaurant).includes('snack'));
  const closed = isClosedDay(restaurant, state.date);
  $('dayList').replaceChildren(...meals.map(meal => {
    const head = windowTabs(restaurant, meal, state.date)[0]?.section;
    return choiceButton({
      name: copy()[meal],
      aside: hours[meal] ? `${hours[meal].start}–${hours[meal].end}` : '',
      main: head ? heroDish(head).main : closed ? copy().dayClosed : copy().none,
      selected: meal === state.meal,
      disabled: !head,
      small: true,
      onClick: () => chooseMeal(meal, 0, 'now'),
    });
  }));
}

function renderViews() {
  for (const view of VIEWS) $(`view-${view}`).hidden = view !== state.view;
  for (const tab of document.querySelectorAll('.tab')) {
    if (tab.dataset.view === state.view) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
}

/* Settings */
function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'system') delete root.dataset.theme;
  else root.dataset.theme = theme;
  // Forced themes paint the browser bar in that theme; "system" restores the per-scheme colors.
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    const scheme = /dark/.test(meta.media) ? 'dark' : 'light';
    meta.content = THEME_COLORS[theme === 'system' ? scheme : theme];
  }
}
function chooseTheme(theme) {
  if (theme === state.theme) return;
  haptic();
  state.theme = theme;
  storageWrite('menuTheme', theme);
  applyTheme(theme);
  renderSettings();
}
function renderSettings() {
  segmented($('themeTabs'), THEMES.map(theme => ({ value: theme, label: copy()[`theme${theme[0].toUpperCase()}${theme.slice(1)}`] })), state.theme, chooseTheme);
  $('themeTitle').textContent = copy().appearance;
  const restaurant = restaurantOn(state.date, state.restaurantId);
  const notes = isClosedDay(restaurant, state.date) ? [] : operatingNotices(restaurant);
  $('operatingSection').hidden = notes.length === 0;
  $('operatingTitle').textContent = `${copy().operating} · ${nameOf(state.restaurantId)}`;
  $('operatingDetails').replaceChildren(...notes.map(item => el('p', '', itemText(item))));
}

function renderText() {
  document.documentElement.lang = isChinese() ? 'zh-CN' : 'ko';
  document.title = `${copy().brand} · Ajou Menu`;
  const text = { skipLink: 'skip', toolsTitle: 'tools', refreshLabel: 'refresh', sourceLabel: 'source', toolsDone: 'done', copyDone: 'done', copyTitle: 'share', copyHint: 'copyHint', disclaimer: 'disclaimer', footerNotice: 'footer', nowLabel: 'now' };
  for (const [id, name] of Object.entries(text)) $(id).textContent = copy()[name];
  for (const node of document.querySelectorAll('[data-label]')) { node.textContent = copy()[node.dataset.label]; node.closest('button')?.setAttribute('aria-label', node.textContent); }
  if (!$('refreshStatus').hidden) showStatus('refreshStatus', copy().refreshOffline);
  $('languageLabel').textContent = isChinese() ? '한' : '中';
  $('langToggle').setAttribute('aria-label', isChinese() ? '한국어로 전환' : '切换到中文');
  $('toolsToggle').setAttribute('aria-label', copy().tools);
  $('shareButton').setAttribute('aria-label', copy().share);
  $('placeButton').setAttribute('aria-label', `${nameOf(state.restaurantId)} · ${copy().switchRestaurant}`);
  $('tabbar').setAttribute('aria-label', copy().views);
  const generated = new Date(data?.generated_at);
  $('updatedAt').textContent = Number.isFinite(generated.getTime()) ? `${copy().updated} ${new Intl.DateTimeFormat(locale(), { timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(generated)} KST` : '';
}

function renderAll() {
  renderText(); renderNow(); renderCompare(); renderWeek(); renderDay(); renderSettings(); renderViews();
  // Keep shared links aligned with subsequent choices, including a language change.
  if (state.linked) window.history.replaceState(null, '', menuLink());
}
function notify(text) { clearTimeout(toastTimer); showStatus('actionStatus', text); toastTimer = setTimeout(() => showStatus('actionStatus', ''), 2000); }
function menuLink() { const url = new URL(window.location.href); url.search = ''; url.hash = ''; for (const [name, value] of Object.entries({ date: state.date, restaurant: state.restaurantId, meal: state.meal, lang: state.lang })) if (value != null) url.searchParams.set(name, value); return url.href; }
async function copyMenu() {
  const restaurant = restaurantOn(state.date, state.restaurantId);
  const sections = menuSections(restaurant, state.meal);
  if (!sections.length) return;
  const heading = `${copy().brand}\n${dateText(state.date, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}\n${nameOf(state.restaurantId)} · ${copy()[state.meal]}`;
  const body = sections.map(section => `【${localized(section.name_ko, section.name_cn)}】\n${section.items.map(itemText).join('\n')}`).join('\n\n');
  const text = `${heading}\n\n${body}`;
  try { await navigator.clipboard.writeText(text); haptic(); notify(copy().copied); }
  catch { $('copyText').value = text; openSheet('copyDialog'); $('copyText').focus(); $('copyText').select(); }
}

function clearRetiredAppearance() {
  // The glass and custom-background settings were retired; free what they stored on this device.
  try { localStorage.removeItem('menuGlassStyle'); localStorage.removeItem('menuBackgroundStyle'); } catch { /* optional */ }
  try { indexedDB?.deleteDatabase('ajou-menu-background'); } catch { /* optional */ }
}

function init() {
  clearRetiredAppearance();
  data = typeof MENU_DATA === 'undefined' ? null : MENU_DATA;
  schedule = buildSchedule(data);
  const params = new URLSearchParams(window.location.search);
  const language = params.get('lang') || storageRead('menuLang');
  const saved = storageRead('menuRestaurant');
  // Older links and settings may still ask for the retired compare mode: open the compare tab instead.
  const wantsCompare = params.get('restaurant') === 'compare' || (!params.has('restaurant') && saved === 'compare');
  if (!params.has('restaurant') && RESTAURANTS.some(info => info.id === Number(saved))) params.set('restaurant', saved);
  const savedTheme = storageRead('menuTheme');
  state = { ...initialSelection(data, params), lang: language === 'cn' ? 'cn' : 'ko', theme: THEMES.includes(savedTheme) ? savedTheme : 'system', view: wantsCompare ? 'compare' : 'now', windowKey: params.get('window') };
  applyTheme(state.theme);
  for (const node of document.querySelectorAll('[data-icon]')) node.replaceChildren(icon(node.dataset.icon));
  $('langToggle').addEventListener('click', () => {
    state.lang = isChinese() ? 'ko' : 'cn';
    storageWrite('menuLang', state.lang);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', state.lang);
    window.history.replaceState(null, '', url);
    renderAll();
  });
  $('placeButton').addEventListener('click', () => chooseRestaurant(RESTAURANTS.find(info => info.id !== state.restaurantId).id));
  $('nowButton').addEventListener('click', () => { haptic(); state.view = 'now'; refreshAutomaticSelection(true); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  $('shareButton').addEventListener('click', copyMenu);
  $('toolsToggle').addEventListener('click', () => { renderSettings(); openSheet('toolsDialog'); });
  for (const tab of document.querySelectorAll('.tab')) tab.addEventListener('click', () => switchView(tab.dataset.view));
  $('refreshButton').addEventListener('click', async () => {
    if (!navigator.onLine) { showStatus('refreshStatus', copy().refreshOffline); return; }
    showStatus('refreshStatus', '');
    $('refreshButton').disabled = true;
    $('refreshLabel').textContent = copy().refreshing;
    if (!state.automatic) window.history.replaceState(null, '', menuLink());
    let timeoutId;
    const updateWorker = (async () => {
      const registration = await navigator.serviceWorker?.getRegistration();
      await registration?.update();
    })().catch(() => {});
    await Promise.race([updateWorker, new Promise(resolve => { timeoutId = setTimeout(resolve, 2000); })]);
    clearTimeout(timeoutId);
    window.location.reload();
  });
  for (const event of ['online', 'offline']) window.addEventListener(event, () => {
    if (event === 'online') showStatus('refreshStatus', '');
    renderNow();
  });
  for (const node of document.querySelectorAll('[data-close]')) node.addEventListener('click', () => closeSheet($(node.dataset.close)));
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientY < rect.top || event.clientY > rect.bottom || event.clientX < rect.left || event.clientX > rect.right) closeSheet(dialog); } });
    dialog.addEventListener('cancel', event => { event.preventDefault(); closeSheet(dialog); });
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshAutomaticSelection(); });
  setInterval(refreshAutomaticSelection, 30000);
  observeStack();
  renderAll();
  prepareOffline();
}

async function prepareOffline() {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) { offlineState = 'cacheUnsupported'; return; }
  navigator.serviceWorker.addEventListener('message', event => {
    if (event.data?.type === 'menu-offline-fallback') { offlineFallback = true; renderNow(); }
  });
  try {
    const registration = await navigator.serviceWorker.register('sw.js', { scope: './', updateViaCache: 'none' });
    const inspect = async () => {
      const reply = await new Promise(resolve => {
        const channel = new MessageChannel();
        const timer = setTimeout(() => { channel.port1.close(); resolve(null); }, 5000);
        channel.port1.onmessage = event => { clearTimeout(timer); channel.port1.close(); resolve(event.data); };
        registration.active?.postMessage({ type: 'menu-cache-status' }, [channel.port2]);
      });
      offlineState = reply?.ready ? 'cacheReady' : 'cacheFailed';
      if (reply?.fallback) { offlineFallback = true; renderNow(); }
    };
    if (registration.active) await inspect();
    else navigator.serviceWorker.ready.then(inspect);
    navigator.serviceWorker.addEventListener('controllerchange', inspect);
  } catch { offlineState = 'cacheFailed'; }
}

if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', init);
if (typeof module !== 'undefined' && module.exports) module.exports = { splitWindows, compareMeals, getKstDate, getKstMinutes, buildSchedule, isNotice, isClosedDay, isUnpublishedDay, availableMeals, unavailableMeal, operatingNotices, validTranslation, resolveSection, stepDate, calendarMonths, stepCalendarMonth, serviceHours, selectDefaultMenu, initialSelection, dataFreshness, serviceStatus };
