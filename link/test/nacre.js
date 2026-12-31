/* 링크 페이지 배경: 옻칠 바탕에 박은 자개 조각.
   조각마다 결이 달라, 빛(마우스·손가락·스크롤)이 움직이면 결이 맞는 조각만 반짝인다. 누르면 빛이 물결처럼 번진다 */
(function(){
  var cv = document.createElement('canvas'); cv.id = 'bg-nacre'; cv.setAttribute('aria-hidden','true');
  cv.style.cssText = 'position:fixed;inset:0;z-index:-1;display:block;pointer-events:none';
  document.body.insertBefore(cv, document.body.firstChild);
  var cx = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W, H, D, S, tiles = [], sprites = [], rip = [], off = false, raf = 0;
  var light = {x:.5, y:.35, tx:.5, ty:.35, on:0, ton:0}, scr = scrollY, last = 0;
  var seed = 7; function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  // 자개 조각 그림 28가지: 청록에서 보라, 분홍으로 넘어가는 빛깔 위에 가는 물결 결
  var pal = [[96,214,206],[112,176,238],[168,150,240],[240,160,214],[250,212,196],[128,226,190]];
  function hue(p){ p = ((p % 6) + 6) % 6; var a = pal[p | 0], b = pal[((p | 0) + 1) % 6], f = p - (p | 0); f = f * f * (3 - 2 * f); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
  for (var k = 0; k < 28; k++){
    var N = 64, c = document.createElement('canvas'); c.width = c.height = N; var g = c.getContext('2d'), im = g.createImageData(N, N);
    var th = rnd() * 6.28, ca = Math.cos(th), sa = Math.sin(th), p0 = rnd() * 6, f1 = 3 + rnd() * 3, f2 = 9 + rnd() * 8, q1 = rnd() * 6.28, q2 = rnd() * 6.28;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++){
      var u = ((x - 32) * ca + (y - 32) * sa) / N, v = ((y - 32) * ca - (x - 32) * sa) / N;
      var w = v + .09 * Math.sin(u * f1 + q1) + .035 * Math.sin(u * 11 + q2 + v * 5);
      var col = hue(p0 + w * 2.6 + .5 * Math.sin(u * 2.4 + q2)), ri = Math.pow(.5 + .5 * Math.sin(w * f2 * 3 + q1), 3), li = .62 + .34 * Math.sin(w * f1 * 2 + q2) * .6 + ri * .34, o = (y * N + x) * 4;
      for (var z = 0; z < 3; z++) im.data[o + z] = Math.min(255, col[z] * li + ri * 34); im.data[o + 3] = 255;
    }
    g.putImageData(im, 0, 0); sprites.push(c);
  }
  function size(){
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2); S = W < 700 ? 22 : 27;
    cv.width = W * D; cv.height = H * D; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    seed = 7; tiles = [];
    for (var y = 0; y < H; y += S) for (var x = 0; x < W; x += S)
      tiles.push({x:x, y:y, a:rnd() * 6.283, s:(rnd() * 28) | 0, w:S - 1.2 - rnd(), h:S - 1.2 - rnd(), b:rnd() < .5 ? .008 : .022});
  }
  function draw(now){
    var dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    light.x += (light.tx - light.x) * Math.min(1, dt * 4.5); light.y += (light.ty - light.y) * Math.min(1, dt * 4.5); light.on += (light.ton - light.on) * Math.min(1, dt * 3);
    scr += (scrollY - scr) * Math.min(1, dt * 6);
    cx.setTransform(D,0,0,D,0,0); cx.clearRect(0,0,W,H);
    var t = still ? 0 : now / 1000, turn = t * .13 + scr * .0038 + light.x * 1.5 + light.y * .95;
    var px = light.x * W, py = light.y * H, R = Math.min(300, Math.max(150, W * .36)), R2 = R * R;
    rip = rip.filter(function(r){ return now - r.t < 2200; });
    for (var i = 0; i < tiles.length; i++){
      var q = tiles[i], mx = q.x + S / 2, my = q.y + S / 2, dx = mx - px, dy = my - py;
      var c = Math.cos(q.a + turn), sp = c > 0 ? Math.pow(c, 26) : 0;            // 결이 빛과 맞을 때만 반짝
      var al = q.b + sp * .27 + light.on * Math.exp(-(dx * dx + dy * dy) / R2 * 1.7) * (.04 + .48 * Math.pow(.5 + .5 * Math.cos(q.a * 2 + turn * 2 + dx * .012), 2));
      for (var j = 0; j < rip.length; j++){ var r = rip[j], e = (now - r.t) / 2200, d = Math.hypot(mx - r.x, my - r.y) - e * Math.max(W, 620) * .85; al += Math.exp(-d * d / 1500) * (.15 + .38 * Math.pow(.5 + .5 * Math.cos(q.a * 3), 2)) * (1 - e) * (1 - e); }
      if (al < .010) continue; cx.globalAlpha = Math.min(.54, al); cx.drawImage(sprites[q.s], q.x, q.y, q.w, q.h);
    }
    cx.globalAlpha = 1;
  }
  function loop(now){ if (off || document.hidden) { raf = 0; return; } draw(now); raf = requestAnimationFrame(loop); }
  function go(){ if (still) draw(0); else if (!raf && !off) raf = requestAnimationFrame(loop); }
  function at(x,y){ light.tx = x / W; light.ty = y / H; light.ton = 1; if (still) { light.x = light.tx; light.y = light.ty; light.on = 1; draw(0); } }
  addEventListener('pointermove', function(e){ if (e.pointerType === 'mouse') at(e.clientX, e.clientY); }, {passive:true});
  document.documentElement.addEventListener('mouseleave', function(){ light.ton = 0; });
  addEventListener('touchstart', function(e){ var p = e.touches[0]; if (light.on < .05) { light.x = p.clientX / W; light.y = p.clientY / H; } at(p.clientX, p.clientY); }, {passive:true});
  addEventListener('touchmove', function(e){ var p = e.touches[0]; at(p.clientX, p.clientY); }, {passive:true});
  addEventListener('touchend', function(){ light.ton = 0; }, {passive:true});
  addEventListener('click', function(e){ if (!still && (e.clientX || e.clientY)) rip.push({x:e.clientX, y:e.clientY, t:performance.now()}); });
  addEventListener('resize', function(){ if (innerWidth !== W || Math.abs(innerHeight - H) > 120) { size(); if (still) draw(0); } });
  addEventListener('scroll', function(){ if (still) { scr = scrollY; draw(0); } }, {passive:true});
  document.addEventListener('visibilitychange', go);
  size(); go();
  window.__nacre = { pause:function(){ off = true; cv.style.display = 'none'; }, resume:function(){ off = false; cv.style.display = 'block'; go(); } };
})();
