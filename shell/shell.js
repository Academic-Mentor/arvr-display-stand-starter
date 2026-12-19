/* Display Stand Builder shell: fixed views, a height ruler and the Scene Check panel.
   You do not need to edit this file. */
(function () {
  var STAGE = { x: 0, z: -3, half: 0.6 };
  var LIMITS = { minH: 0.6, maxH: 1.6 };
  var TOL = 0.015;
  var VIEWS = {
    front: { p: '0 1.1 -0.4', r: '-8 0 0' },
    side: { p: '2.6 1.0 -3', r: '-6 90 0' },
    angled: { p: '1.8 1.9 -1.2', r: '-22 45 0' }
  };
  var sceneEl = document.querySelector('a-scene');
  var cam = document.getElementById('cam');

  document.querySelectorAll('#views button').forEach(function (b) {
    b.onclick = function () {
      var v = VIEWS[b.dataset.view];
      cam.setAttribute('position', v.p); cam.setAttribute('rotation', v.r);
      document.querySelectorAll('#views button').forEach(function (x) { x.classList.toggle('on', x === b); });
    };
  });

  function buildRuler() {
    var r = document.getElementById('ruler');
    var pole = document.createElement('a-box');
    pole.setAttribute('width', 0.03); pole.setAttribute('depth', 0.03); pole.setAttribute('height', 1.6);
    pole.setAttribute('position', '0 0.8 0'); pole.setAttribute('color', '#64748b');
    r.appendChild(pole);
    for (var h = 0.2; h <= 1.61; h += 0.2) {
      var t = document.createElement('a-box');
      t.setAttribute('width', 0.12); t.setAttribute('height', 0.008); t.setAttribute('depth', 0.03);
      t.setAttribute('position', '0.06 ' + h.toFixed(1) + ' 0'); t.setAttribute('color', '#334155');
      r.appendChild(t);
      var l = document.createElement('a-text');
      l.setAttribute('value', h.toFixed(1) + ' m'); l.setAttribute('color', '#334155');
      l.setAttribute('width', 1.2); l.setAttribute('position', '0.14 ' + h.toFixed(1) + ' 0');
      l.setAttribute('rotation', '0 -45 0');
      r.appendChild(l);
    }
  }

  function f(n) { return (Math.round(n * 100) / 100).toFixed(2); }
  function vec(o) { return f(o.x) + ' ' + f(o.y) + ' ' + f(o.z); }
  function deg(o) { return [o.x, o.y, o.z].map(function (v) { return Math.round(THREE.MathUtils.radToDeg(v)); }).join(' '); }

  function run() {
    var list = [], root = document.getElementById('student-scene');
    var top = Array.prototype.filter.call(root.children, function (c) { return c.isEntity; });
    var parent = top.length === 1 ? top[0] : null;
    var summary = '';
    list.push([top.length === 1, 'One parent entity holds the stand',
      top.length === 0 ? 'Nothing inside STUDENT SCENE yet.' : top.length > 1 ? top.length + ' separate entities found. Put them all inside one parent.' : '']);
    if (!parent) return draw(list, '');

    var parentHasShape = !!parent.getObject3D('mesh');
    list.push([!parentHasShape, 'The parent is an empty a-entity', parentHasShape ? 'The parent has a shape. Use an empty a-entity as the parent.' : '']);

    var parts = Array.prototype.filter.call(parent.querySelectorAll('*'), function (e) { return e.isEntity && e.getObject3D('mesh'); });
    list.push([parts.length >= 3, 'At least 3 parts inside the parent', parts.length + ' part(s) found. You need a base, a support and a display object.']);

    sceneEl.object3D.updateMatrixWorld(true);
    var wp = new THREE.Vector3(); parent.object3D.getWorldPosition(wp);
    var onStage = Math.abs(wp.x - STAGE.x) < 0.05 && Math.abs(wp.y) < 0.05 && Math.abs(wp.z - STAGE.z) < 0.05;
    list.push([onStage, 'The parent is on the stage at 0 0 -3', onStage ? '' : 'Parent is at ' + vec(wp) + '.']);

    if (parts.length === 0) return draw(list, '');
    var boxes = parts.map(function (p) { return new THREE.Box3().setFromObject(p.getObject3D('mesh'), true); });
    var all = boxes.reduce(function (a, b) { return a.clone().union(b); });
    var onFloor = Math.abs(all.min.y) <= TOL;
    list.push([onFloor, 'The stand rests on the floor', onFloor ? '' : (all.min.y < 0 ? 'The lowest part sinks ' + f(-all.min.y) + ' m below the floor.' : 'The lowest part floats ' + f(all.min.y) + ' m above the floor.')]);

    var grounded = boxes.map(function (b) { return b.min.y <= TOL; });
    var changed = true;
    while (changed) {
      changed = false;
      boxes.forEach(function (b, i) {
        if (grounded[i]) return;
        var big = b.clone().expandByScalar(TOL);
        for (var j = 0; j < boxes.length; j++) if (grounded[j] && big.intersectsBox(boxes[j])) { grounded[i] = true; changed = true; break; }
      });
    }
    var floating = parts.filter(function (p, i) { return !grounded[i]; }).map(function (p) { return p.id || '<' + p.tagName.toLowerCase() + '>'; });
    list.push([floating.length === 0, 'Every part touches the stand', floating.length ? 'Floating: ' + floating.join(', ') + '. Check its Y.' : '']);

    var h = all.max.y - Math.max(0, all.min.y);
    var fits = all.min.x >= STAGE.x - STAGE.half - TOL && all.max.x <= STAGE.x + STAGE.half + TOL &&
      all.min.z >= STAGE.z - STAGE.half - TOL && all.max.z <= STAGE.z + STAGE.half + TOL;
    var far = parts.filter(function (p, i) { var c = new THREE.Vector3(); boxes[i].getCenter(c); return c.z < STAGE.z - 1.5; }).map(function (p) { return p.id || '<' + p.tagName.toLowerCase() + '>'; });
    var hOk = h >= LIMITS.minH - TOL && h <= LIMITS.maxH + TOL;
    list.push([fits && hOk, 'Fits the stage: inside the mat, 0.6 to 1.6 m tall',
      (!fits ? (far.length ? 'About 3 m behind the stage: ' + far.join(', ') + '. Did you write -3 on a child too? A child measures from its parent. ' : 'It sticks out past the 1.2 m stage mat. ') : '') + (!hOk ? 'Height is ' + f(h) + ' m.' : '')]);

    summary = 'Height ' + f(h) + ' m · footprint ' + f(all.max.x - all.min.x) + ' x ' + f(all.max.z - all.min.z) + ' m\n' +
      'Parent position ' + vec(parent.object3D.position) + '\n' +
      'Parent rotation ' + deg(parent.object3D.rotation) + '\n' +
      'Parent scale ' + vec(parent.object3D.scale);
    draw(list, summary);
  }

  function draw(list, summary) {
    var ok = list.length >= 7 && list.every(function (c) { return c[0]; });
    document.getElementById('check-list').innerHTML = list.map(function (c) {
      return '<li class="' + (c[0] ? 'pass' : 'fail') + '">' + c[1] + (c[0] || !c[2] ? '' : '<small>' + c[2] + '</small>') + '</li>';
    }).join('');
    document.getElementById('check-summary').innerHTML =
      (ok ? '<b class="ok">All checks passed</b>' : '<b class="bad">Not finished yet</b>') + (summary ? '\n' + summary : '');
  }

  function start() { buildRuler(); run(); setInterval(run, 1000); }
  if (sceneEl.hasLoaded) start(); else sceneEl.addEventListener('loaded', start);
})();
