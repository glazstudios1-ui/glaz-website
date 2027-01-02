// Glaz Studios — the content of the Home photo wall and the Our work page.
// The dashboard (Website) edits these; what is published there replaces them.
// A photo:  { src, thumb, r }            (thumb = small copy for the wall, r = height ÷ width)
// A film:   { video, poster, full, small, r } (small = lighter copy for phones, full = the film with sound)
// Home: up to 60 photos on the wall, and two big films (featured) that stay where they are: one in the middle, one further down.
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

export const DEFAULT = {
  wall: [{"src":"media/temp/04.jpg","thumb":"media/wall/temp-04.jpg","r":0.667},{"src":"media/work/reel-02.jpg","thumb":"media/wall/work-reel-02.jpg","r":0.666},{"src":"media/work/gal-15.jpg","thumb":"media/wall/work-gal-15.jpg","r":1.5},{"src":"media/work/gal-16.jpg","thumb":"media/wall/work-gal-16.jpg","r":1.5},{"src":"media/work/gal-11.jpg","thumb":"media/wall/work-gal-11.jpg","r":1.5},{"src":"media/site/hero-2.jpg","thumb":"media/wall/site-hero-2.jpg","r":0.666},{"src":"media/work/gal-12.jpg","thumb":"media/wall/work-gal-12.jpg","r":1.25},{"src":"media/work/gal-17.jpg","thumb":"media/wall/work-gal-17.jpg","r":1.5},{"src":"media/temp/13.jpg","thumb":"media/wall/temp-13.jpg","r":0.667},{"src":"media/temp/08.jpg","thumb":"media/wall/temp-08.jpg","r":1.495},{"src":"media/work/film-02.jpg","thumb":"media/wall/work-film-02.jpg","r":0.667},{"src":"media/temp/11.jpg","thumb":"media/wall/temp-11.jpg","r":1.5},{"src":"media/temp/09.jpg","thumb":"media/wall/temp-09.jpg","r":1.495},{"src":"media/work/gal-09.jpg","thumb":"media/wall/work-gal-09.jpg","r":1.5},{"src":"media/work/gal-01.jpg","thumb":"media/wall/work-gal-01.jpg","r":1.5},{"src":"media/work/close-01.jpg","thumb":"media/wall/work-close-01.jpg","r":0.666},{"src":"media/work/gal-20.jpg","thumb":"media/wall/work-gal-20.jpg","r":1.5},{"src":"media/work/gal-13.jpg","thumb":"media/wall/work-gal-13.jpg","r":1.5},{"src":"media/temp/01.jpg","thumb":"media/wall/temp-01.jpg","r":0.667},{"src":"media/temp/19.jpg","thumb":"media/wall/temp-19.jpg","r":0.669},{"src":"media/work/film-03.jpg","thumb":"media/wall/work-film-03.jpg","r":0.667},{"src":"media/temp/02.jpg","thumb":"media/wall/temp-02.jpg","r":0.667},{"src":"media/site/hero-4.jpg","thumb":"media/wall/site-hero-4.jpg","r":0.667},{"src":"media/temp/10.jpg","thumb":"media/wall/temp-10.jpg","r":0.667},{"src":"media/temp/18.jpg","thumb":"media/wall/temp-18.jpg","r":1.5},{"src":"media/work/gal-19.jpg","thumb":"media/wall/work-gal-19.jpg","r":1.5},{"src":"media/work/gal-02.jpg","thumb":"media/wall/work-gal-02.jpg","r":1.5},{"src":"media/temp/16.jpg","thumb":"media/wall/temp-16.jpg","r":0.669},{"src":"media/work/gal-18.jpg","thumb":"media/wall/work-gal-18.jpg","r":1.5},{"src":"media/temp/15.jpg","thumb":"media/wall/temp-15.jpg","r":0.667},{"src":"media/work/gal-08.jpg","thumb":"media/wall/work-gal-08.jpg","r":1.5},{"src":"media/work/reel-03.jpg","thumb":"media/wall/work-reel-03.jpg","r":0.666},{"src":"media/temp/06.jpg","thumb":"media/wall/temp-06.jpg","r":0.669},{"src":"media/temp/07.jpg","thumb":"media/wall/temp-07.jpg","r":0.667},{"src":"media/work/gal-06.jpg","thumb":"media/wall/work-gal-06.jpg","r":1.5},{"src":"media/work/gal-03.jpg","thumb":"media/wall/work-gal-03.jpg","r":1.5},{"src":"media/work/gal-14.jpg","thumb":"media/wall/work-gal-14.jpg","r":1.5},{"src":"media/temp/12.jpg","thumb":"media/wall/temp-12.jpg","r":0.667},{"src":"media/work/film-01.jpg","thumb":"media/wall/work-film-01.jpg","r":0.667},{"src":"media/temp/17.jpg","thumb":"media/wall/temp-17.jpg","r":0.667},{"src":"media/temp/03.jpg","thumb":"media/wall/temp-03.jpg","r":0.667},{"src":"media/work/gal-07.jpg","thumb":"media/wall/work-gal-07.jpg","r":1.5},{"src":"media/temp/14.jpg","thumb":"media/wall/temp-14.jpg","r":0.667},{"src":"media/work/gal-05.jpg","thumb":"media/wall/work-gal-05.jpg","r":1.5},{"src":"media/work/gal-04.jpg","thumb":"media/wall/work-gal-04.jpg","r":1.5},{"src":"media/work/reel-01.jpg","thumb":"media/wall/work-reel-01.jpg","r":0.666},{"src":"media/temp/05.jpg","thumb":"media/wall/temp-05.jpg","r":0.667},{"src":"media/work/gal-10.jpg","thumb":"media/wall/work-gal-10.jpg","r":1.5},{"src":"media/temp/00.jpg","thumb":"media/wall/temp-00.jpg","r":0.667}],
  featured: [{"video":"media/site/hero.mp4","small":"media/wall/v4.mp4","poster":"media/site/hero-poster.jpg","r":0.5625},{"video":"media/site/hero-1.mp4","small":"media/wall/v3.mp4","poster":"media/site/hero-1-poster.jpg","r":0.5625}],
  ourwork: {
    films: [{"video":"media/site/hero-1.mp4","poster":"media/site/hero-1-poster.jpg","title":"Wedding film","r":0.5625},{"video":"media/site/hero.mp4","poster":"media/site/hero-poster.jpg","title":"Wedding film","r":0.5625}],
    photos: [{"src":"media/temp/04.jpg","thumb":"media/wall/temp-04.jpg","r":0.667},{"src":"media/work/reel-02.jpg","thumb":"media/wall/work-reel-02.jpg","r":0.666},{"src":"media/work/gal-15.jpg","thumb":"media/wall/work-gal-15.jpg","r":1.5},{"src":"media/work/gal-16.jpg","thumb":"media/wall/work-gal-16.jpg","r":1.5},{"src":"media/work/gal-11.jpg","thumb":"media/wall/work-gal-11.jpg","r":1.5},{"src":"media/site/hero-2.jpg","thumb":"media/wall/site-hero-2.jpg","r":0.666},{"src":"media/work/gal-12.jpg","thumb":"media/wall/work-gal-12.jpg","r":1.25},{"src":"media/work/gal-17.jpg","thumb":"media/wall/work-gal-17.jpg","r":1.5},{"src":"media/temp/13.jpg","thumb":"media/wall/temp-13.jpg","r":0.667},{"src":"media/temp/08.jpg","thumb":"media/wall/temp-08.jpg","r":1.495},{"src":"media/work/film-02.jpg","thumb":"media/wall/work-film-02.jpg","r":0.667},{"src":"media/temp/11.jpg","thumb":"media/wall/temp-11.jpg","r":1.5},{"src":"media/temp/09.jpg","thumb":"media/wall/temp-09.jpg","r":1.495},{"src":"media/work/gal-09.jpg","thumb":"media/wall/work-gal-09.jpg","r":1.5},{"src":"media/work/gal-01.jpg","thumb":"media/wall/work-gal-01.jpg","r":1.5},{"src":"media/work/close-01.jpg","thumb":"media/wall/work-close-01.jpg","r":0.666},{"src":"media/work/gal-20.jpg","thumb":"media/wall/work-gal-20.jpg","r":1.5},{"src":"media/work/gal-13.jpg","thumb":"media/wall/work-gal-13.jpg","r":1.5},{"src":"media/temp/01.jpg","thumb":"media/wall/temp-01.jpg","r":0.667},{"src":"media/temp/19.jpg","thumb":"media/wall/temp-19.jpg","r":0.669},{"src":"media/work/film-03.jpg","thumb":"media/wall/work-film-03.jpg","r":0.667},{"src":"media/temp/02.jpg","thumb":"media/wall/temp-02.jpg","r":0.667},{"src":"media/site/hero-4.jpg","thumb":"media/wall/site-hero-4.jpg","r":0.667},{"src":"media/temp/10.jpg","thumb":"media/wall/temp-10.jpg","r":0.667},{"src":"media/temp/18.jpg","thumb":"media/wall/temp-18.jpg","r":1.5},{"src":"media/work/gal-19.jpg","thumb":"media/wall/work-gal-19.jpg","r":1.5},{"src":"media/work/gal-02.jpg","thumb":"media/wall/work-gal-02.jpg","r":1.5},{"src":"media/temp/16.jpg","thumb":"media/wall/temp-16.jpg","r":0.669},{"src":"media/work/gal-18.jpg","thumb":"media/wall/work-gal-18.jpg","r":1.5},{"src":"media/temp/15.jpg","thumb":"media/wall/temp-15.jpg","r":0.667},{"src":"media/work/gal-08.jpg","thumb":"media/wall/work-gal-08.jpg","r":1.5},{"src":"media/work/reel-03.jpg","thumb":"media/wall/work-reel-03.jpg","r":0.666},{"src":"media/temp/06.jpg","thumb":"media/wall/temp-06.jpg","r":0.669},{"src":"media/temp/07.jpg","thumb":"media/wall/temp-07.jpg","r":0.667},{"src":"media/work/gal-06.jpg","thumb":"media/wall/work-gal-06.jpg","r":1.5},{"src":"media/work/gal-03.jpg","thumb":"media/wall/work-gal-03.jpg","r":1.5},{"src":"media/work/gal-14.jpg","thumb":"media/wall/work-gal-14.jpg","r":1.5},{"src":"media/temp/12.jpg","thumb":"media/wall/temp-12.jpg","r":0.667},{"src":"media/work/film-01.jpg","thumb":"media/wall/work-film-01.jpg","r":0.667},{"src":"media/temp/17.jpg","thumb":"media/wall/temp-17.jpg","r":0.667},{"src":"media/temp/03.jpg","thumb":"media/wall/temp-03.jpg","r":0.667},{"src":"media/work/gal-07.jpg","thumb":"media/wall/work-gal-07.jpg","r":1.5},{"src":"media/temp/14.jpg","thumb":"media/wall/temp-14.jpg","r":0.667},{"src":"media/work/gal-05.jpg","thumb":"media/wall/work-gal-05.jpg","r":1.5},{"src":"media/work/gal-04.jpg","thumb":"media/wall/work-gal-04.jpg","r":1.5},{"src":"media/work/reel-01.jpg","thumb":"media/wall/work-reel-01.jpg","r":0.666},{"src":"media/temp/05.jpg","thumb":"media/wall/temp-05.jpg","r":0.667},{"src":"media/work/gal-10.jpg","thumb":"media/wall/work-gal-10.jpg","r":1.5},{"src":"media/temp/00.jpg","thumb":"media/wall/temp-00.jpg","r":0.667}]
  }
};

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const isVid = (p) => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(p || '');
// Photos that live in this website get their small copy from media/wall
const smallOf = (src) => { const m = /^media\/(work|temp)\/([\w-]+\.jpg)$/.exec(src || ''); return m ? `media/wall/${m[1]}-${m[2]}` : ''; };
export const clean = (list) => (Array.isArray(list) ? list : []).map((x) => {
  if (typeof x === 'string') x = isVid(x) ? { video: x } : { src: x };
  if (!isObj(x)) return null;
  const r = Number(x.r) > 0.2 && Number(x.r) < 5 ? Number(x.r) : 0;
  if (x.video) return { video: x.video, small: x.small || '', poster: x.poster || '', full: x.full || x.video, title: x.title || '', r };
  if (x.src) {
    const p = { src: x.src, thumb: x.thumb || smallOf(x.src) || x.src, r };
    // focal point chosen in the dashboard: the part of the photo that stays in view when it has to be cut
    const ok = (v) => typeof v === 'string' && /^\d{1,3}(\.\d+)?% \d{1,3}(\.\d+)?%$/.test(v);
    if (ok(x.focus)) p.focus = x.focus;
    if (ok(x.mobileFocus)) p.mobileFocus = x.mobileFocus;
    if (typeof x.bw === 'boolean') p.bw = x.bw;   // chosen in the dashboard: black & white (true) or colour (false)
    return p;
  }
  return null;
}).filter(Boolean);

export const MAX_WALL = 1000, MAX_FACE = 1000;   // no real limit: only the photos on screen are loaded
export function shape(c) {
  const out = { films: [], about: { top: [], who: null, plan: null, svc: [] }, booking: { photos: [] }, face: [], wall: clean(DEFAULT.wall), featured: clean(DEFAULT.featured), ourwork: { films: clean(DEFAULT.ourwork.films), photos: clean(DEFAULT.ourwork.photos) } };
  out.films = clean(DEFAULT.ourwork.films);
  if (!isObj(c)) { out.face = out.wall.slice(0, 14); out.wall = out.wall.slice(14); return out; }
  // what the dashboard published is used as it is: no starting photos get mixed in
  if (Array.isArray(c.wall)) out.wall = clean(c.wall).filter((x) => x.src);
  // the first screen (black & white): when never set, the first 14 photos of the wall become it
  if (Array.isArray(c.face)) out.face = clean(c.face).filter((x) => x.src).slice(0, MAX_FACE);
  else { out.face = out.wall.slice(0, 14); out.wall = out.wall.slice(14); }
  out.wall = out.wall.slice(0, MAX_WALL);
  if (Array.isArray(c.featured)) { const f = clean(c.featured).filter((x) => x.video); if (f.length) out.featured = f.slice(0, 2); }
  // About page: photos by place (an empty place keeps the starting photo)
  if (isObj(c.about)) {
    const one = (x) => (x ? clean([x]).filter((p) => p.src)[0] || null : null);
    const many = (L, n) => (Array.isArray(L) ? L.slice(0, n).map(one) : []);
    out.about = { top: many(c.about.top, 6), who: one(c.about.who), plan: one(c.about.plan), svc: many(c.about.svc, 5) };
  }
  // Booking page: five photos by place (an empty place takes one from the wall)
  if (isObj(c.booking) && Array.isArray(c.booking.photos)) out.booking.photos = c.booking.photos.slice(0, 5).map((x) => (x ? clean([x]).filter((p) => p.src)[0] || null : null));
  // Film page: the studio's films, in the dashboard's order (the first is the big one)
  if (Array.isArray(c.films)) out.films = clean(c.films).filter((f) => f.video);
  else if (isObj(c.ourwork) && Array.isArray(c.ourwork.films)) out.films = clean(c.ourwork.films).filter((f) => f.video);
  if (isObj(c.ourwork)) {
    if (Array.isArray(c.ourwork.films)) out.ourwork.films = clean(c.ourwork.films);
    if (Array.isArray(c.ourwork.photos) && c.ourwork.photos.length) out.ourwork.photos = clean(c.ourwork.photos);
  }
  return out;
}

// What is published from the dashboard (null when nothing is, or the network is slow)
export async function published(wait = 1800) {
  const get = (async () => {
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/site_content?select=content&id=eq.home`, { headers: { apikey: SUPABASE_KEY } });
      if (!r.ok) return null;
      const rows = await r.json();
      return rows[0] && isObj(rows[0].content) ? rows[0].content : null;
    } catch { return null; }
  })();
  return Promise.race([get, new Promise((res) => setTimeout(() => res(null), wait))]);
}

// Height ÷ width of any photo or film we were not told about
export function measure(items, wait = 2500) {
  return Promise.all(items.map((it) => (it.r ? null : new Promise((res) => {
    const done = (w, h) => { it.r = w && h ? h / w : 1.4; res(); };
    const t = setTimeout(() => done(0, 0), wait);
    if (it.video && !it.poster) { const v = document.createElement('video'); v.muted = true; v.preload = 'metadata'; v.onloadedmetadata = () => { clearTimeout(t); done(v.videoWidth, v.videoHeight); }; v.onerror = () => { clearTimeout(t); done(0, 0); }; v.src = it.video; }
    else { const i = new Image(); i.onload = () => { clearTimeout(t); done(i.naturalWidth, i.naturalHeight); }; i.onerror = () => { clearTimeout(t); done(0, 0); }; i.src = it.poster || it.thumb || it.src; }
  }))));
}

// Where to keep a photo in view when it is cut to fit (its focal point), for this screen size
export const focusOf = (p) => (!p ? '' : (innerWidth < 860 && p.mobileFocus) || p.focus || '');

// Black & white or colour: the photo's own choice, or the place's default when it has none
export const isBW = (p, byDefault) => (p && typeof p.bw === 'boolean' ? p.bw : byDefault);
export const BW_FILTER = 'grayscale(1) contrast(1.04)';
