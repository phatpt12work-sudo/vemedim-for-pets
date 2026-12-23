// Phần chạy chung cho hai trang: gắn dữ liệu và sự kiện vào HTML.
class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }
  setState(next) { Object.assign(this.state, next); if (this.ve) this.ve(); }
}

function chay(Lop) {
  const trang = new Lop({});
  let vals = trang.renderVals();
  const lay = (k) => k.split('.').reduce((o, y) => (o == null ? o : o[y]), vals);
  const dien = (s) => s.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (m, k) => {
    const v = lay(k);
    return v == null || typeof v === 'function' ? '' : String(v);
  });

  function gan(goc) {
    const viec = [];
    goc.querySelectorAll('[data-b]').forEach((e) => {
      const b = JSON.parse(e.dataset.b);
      viec.push(() => Object.keys(b).forEach((a) => {
        const v = dien(b[a]);
        if (a === 'value') { if (e.value !== v) e.value = v; }
        else if (e.getAttribute(a) !== v) e.setAttribute(a, v);
      }));
    });
    goc.querySelectorAll('[data-t]').forEach((e) => {
      viec.push(() => { const v = dien(e.dataset.t); if (e.textContent !== v) e.textContent = v; });
    });
    goc.querySelectorAll('[data-e]').forEach((e) => {
      const ev = JSON.parse(e.dataset.e);
      Object.keys(ev).forEach((t) => e.addEventListener(t, (x) => { const f = lay(ev[t]); if (f) f(x); }));
    });
    goc.querySelectorAll('template[data-if]').forEach((tp) => {
      let nut = null, con = null;
      viec.push(() => {
        const mo = !!lay(tp.dataset.if);
        if (mo && !nut) {
          const manh = tp.content.cloneNode(true);
          con = gan(manh);
          con();
          nut = Array.from(manh.childNodes);
          tp.after(manh);
        } else if (!mo && nut) {
          nut.forEach((n) => n.remove());
          nut = con = null;
        } else if (nut) con();
      });
    });
    return () => viec.forEach((v) => v());
  }

  const ve = gan(document);
  trang.ve = () => { vals = trang.renderVals(); ve(); };
  ve();
}
