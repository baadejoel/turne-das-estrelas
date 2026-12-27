/* ---------- início ---------- */
window.claude?.hot?.snapshot(()=>DB);
const boot=d=>{const o=okD(d)&&d.prof.length?d:load();if(o)DB=o;DB.prof.forEach(norm);S=DB.prof.find(p=>p.id==DB.act)||null;go(S?(S.ready?'casa':'banda'):'perfis')};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
