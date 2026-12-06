(function () {
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function rng(seed) {
    return () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  }

  function shuffled(a, r) {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function numericVariant(q, r, index) {
    const m = q.q && q.q.match(/^\s*(\d+)\s*([+\-])\s*(\d+)\s*=\s*\?/);
    if (!m) return null;
    const op = m[2];
    const limit = /100/.test(q.topic || '') ? 100 : /20/.test(q.topic || '') ? 20 : 10;
    let a, b, c;
    if (op === '+') {
      a = Math.floor(r() * (limit + 1));
      b = Math.floor(r() * (limit - a + 1));
      c = a + b;
    } else {
      a = Math.floor(r() * (limit + 1));
      b = Math.floor(r() * (a + 1));
      c = a - b;
    }
    const vals = new Set([c]);
    while (vals.size < 4) {
      const v = Math.max(0, Math.min(limit, c + Math.floor(r() * 9) - 4));
      vals.add(v);
    }
    const arr = shuffled([...vals], r).map(String);
    return {
      ...q,
      q: `${a} ${op} ${b} = ?`,
      a: arr,
      ok: arr.indexOf(String(c)),
      ex: `${a} ${op} ${b} = ${c}.`,
      variant: index
    };
  }

  function variant(base, i, key) {
    const r = rng(hash(key + '|' + i));
    const q = JSON.parse(JSON.stringify(base));
    const n = numericVariant(q, r, i);
    if (n) return n;
    if (q.a && Number.isInteger(q.ok)) {
      const correct = q.a[q.ok];
      const arr = shuffled(q.a, r);
      q.a = arr;
      q.ok = arr.indexOf(correct);
    }
    if (q.type === 'match' && q.pairs) q.pairs = shuffled(q.pairs, r);
    if (q.type === 'order' && q.words) q.words = shuffled(q.words, r);
    q.variant = i;
    q.bankCode = `${key.toUpperCase()}-${String(i + 1).padStart(3, '0')}`;
    return q;
  }

  function expand(bank) {
    Object.entries(bank || {}).forEach(([key, t]) => {
      if (!Array.isArray(t.questions) || !t.questions.length) return;
      const base = t.questions.map(x => ({ ...x, topic: t.name }));
      const list = [];
      for (let i = 0; i < 500; i++) {
        list.push(variant(base[i % base.length], i, key));
      }
      t.questions = list;
    });
  }

  expand(window.MATH_TOPICS);
  expand(window.SUBJECT_BANK);
})();