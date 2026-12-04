// Per-design page structure, applied by build.mjs to the live markup. Words stay in /data/content.json (data-t keys);
// nothing here adds a word. Keeper: padel-coach.c. Designs without an entry keep the live structure.

// 3 Court Lines: the hero is the court seen from above. The photo sits in one service box, the name runs along the baseline.
const COURT_LAND = '<svg class="cl-lines cl-land" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect x="0" y="0" width="200" height="100"/><line class="net" x1="100" y1="0" x2="100" y2="100"/><line x1="30.5" y1="0" x2="30.5" y2="100"/><line x1="169.5" y1="0" x2="169.5" y2="100"/><line x1="30.5" y1="50" x2="169.5" y2="50"/></svg>';
const COURT_HALF = '<svg class="cl-lines cl-half" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect x="0" y="0" width="100" height="100"/><line class="net" x1="0" y1="0" x2="100" y2="0"/><line x1="0" y1="69.5" x2="100" y2="69.5"/><line x1="50" y1="0" x2="50" y2="69.5"/></svg>';

function courtLines(h) {
  const img = h.match(/<section class="hero"[\s\S]*?(<img [^>]*>)/)[1].replace(' fetchpriority="high"', ' fetchpriority="high"');
  const hero = `<section class="hero cl-hero" data-t-label="name">
  <div class="wrap cl-wrap">
    <div class="cl-court">
      ${COURT_LAND}${COURT_HALF}
      <figure class="cl-photo">${img}</figure>
      <div class="cl-copy"><p class="lede" data-t="tagline"></p><p class="where cl-where-d" data-t="where"></p></div>
      <div class="cta-row cl-cta-d"><a class="btn btn-orange" href="#week" data-t="cta_week"></a><a class="btn btn-ghost" href="#level" data-t="cta_level"></a></div>
      <h1 class="cl-name">Tomás <span>Vilaréu</span></h1>
    </div>
    <p class="where cl-where-m" data-t="where"></p>
    <div class="cta-row cl-cta-m"><a class="btn btn-orange" href="#week" data-t="cta_week"></a><a class="btn btn-ghost" href="#level" data-t="cta_level"></a></div>
  </div>
</section>`;
  return h.replace(/<section class="hero"[\s\S]*?<\/section>/, hero);
}

// 4 Club Poster: stacked posters. The hero is a poster with the name set huge, and the photo is an asymmetric crop.
function clubPoster(h) {
  const img = h.match(/<section class="hero"[\s\S]*?(<img [^>]*>)/)[1];
  const hero = `<section class="hero cp-hero" data-t-label="name">
  <div class="wrap cp-wrap">
    <h1 class="cp-name"><span>Tomás</span><span>Vilaréu</span></h1>
    <figure class="cp-photo">${img}</figure>
    <div class="cp-text"><p class="lede" data-t="tagline"></p><p class="where" data-t="where"></p>
    <div class="cta-row"><a class="btn btn-orange" href="#week" data-t="cta_week"></a><a class="btn btn-ghost" href="#level" data-t="cta_level"></a></div></div>
  </div>
</section>`;
  return h.replace(/<section class="hero"[\s\S]*?<\/section>/, hero);
}

// 1 Matchday: a broadcast. The hero is a score bug beside a tightly cropped photo, with the buttons in a lower-third bar;
// the court lab frame carries a live-style label.
function matchday(h) {
  const img = h.match(/<section class="hero"[\s\S]*?(<img [^>]*>)/)[1];
  const hero = `<section class="hero md-hero" data-t-label="name">
  <div class="wrap md-wrap">
    <div class="md-bug">
      <div class="md-score"><h1 class="md-name"><span>Tomás</span><span>Vilaréu</span></h1><p class="where" data-t="where"></p><p class="lede" data-t="tagline"></p></div>
    </div>
    <figure class="md-photo">${img}</figure>
    <div class="md-lower cta-row"><a class="btn btn-orange" href="#week" data-t="cta_week"></a><a class="btn btn-ghost" href="#level" data-t="cta_level"></a></div>
  </div>
</section>`;
  return h.replace(/<section class="hero"[\s\S]*?<\/section>/, hero)
    .replace('<div class="court-frame">', '<div class="court-frame"><span class="md-onair" data-t="md_live"></span>');
}

// 5 Night Session: a dark hero with one cone of light on the name; every section a card lit from above;
// the week a horizontal scroller of session cards that snaps on phones.
function nightSession(h) {
  const img = h.match(/<section class="hero"[\s\S]*?(<img [^>]*>)/)[1];
  const hero = `<section class="hero ns-hero" data-t-label="name">
  <div class="ns-cone" aria-hidden="true"></div>
  <div class="wrap ns-wrap">
    <div class="ns-copy">
      <h1 class="ns-name"><span>Tomás</span><span>Vilaréu</span></h1>
      <p class="lede" data-t="tagline"></p><p class="where" data-t="where"></p>
      <div class="cta-row"><a class="btn btn-orange" href="#week" data-t="cta_week"></a><a class="btn btn-ghost" href="#level" data-t="cta_level"></a></div>
    </div>
    <figure class="ns-photo">${img}</figure>
  </div>
</section>`;
  return h.replace(/<section class="hero"[\s\S]*?<\/section>/, hero)
    .replace('<div class="week-list" id="weekList" role="group"', '<div class="week-list" id="weekList" tabindex="0" role="region"')
    .replace('data-t-label="show_prog" id="chips"></div>', 'data-t-label="show_prog" id="chips"></div><div class="ns-weekctl"><button type="button" class="ns-prev" data-t-label="week_prev"><span aria-hidden="true">&#8249;</span></button><button type="button" class="ns-next" data-t-label="week_next"><span aria-hidden="true">&#8250;</span></button></div>');
}

export const LAYOUTS = { 1: matchday, 3: courtLines, 4: clubPoster, 5: nightSession };
