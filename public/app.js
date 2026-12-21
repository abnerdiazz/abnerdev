// abnerdev · utilidades compartidas
const CAT_SVG=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 30 14 10l14 9h8l14-9 2 20c3 14-8 26-20 26S9 44 12 30z" fill="#2b2350" stroke="#ff4f9b" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="34" r="3.2" fill="#ffd166"/><circle cx="40" cy="34" r="3.2" fill="#ffd166"/><path d="M29 41h6l-3 3z" fill="#ff7ac6"/></svg>`;
const BIG_CAT=`<svg class="hero__cat" viewBox="0 0 300 300" role="img" aria-label="Gatito oscuro con una laptop"><ellipse cx="150" cy="276" rx="105" ry="12" fill="#e0287f" opacity=".2"/><g fill="#ff4f9b"><path d="M40 70c-3-8-16-5-14 5 2 8 14 14 14 14s12-6 14-14c2-10-11-13-14-5z"/><path d="M252 40c-2-6-12-4-10 4 2 6 10 10 10 10s9-4 10-10c2-8-8-10-10-4z" opacity=".7"/><path d="M262 130c-2-5-10-3-8 3 1 5 8 9 8 9s7-4 8-9c2-7-6-8-8-3z" opacity=".5"/></g><path d="M62 150 70 52l60 40h40l60-40 8 98c14 66-40 118-88 118S48 216 62 150z" fill="#2b2350" stroke="#ff4f9b" stroke-width="5" stroke-linejoin="round"/><path d="M82 66l-6 40 28-22zM218 66l6 40-28-22z" fill="#ff9fcf" opacity=".9"/><ellipse cx="116" cy="150" rx="15" ry="19" fill="#ffd166"/><ellipse cx="184" cy="150" rx="15" ry="19" fill="#ffd166"/><ellipse cx="118" cy="152" rx="5" ry="14" fill="#2b2350"/><ellipse cx="186" cy="152" rx="5" ry="14" fill="#2b2350"/><path d="M143 176h14l-7 8z" fill="#ff7ac6"/><path d="M150 184q-10 14-24 8M150 184q10 14 24 8" fill="none" stroke="#ff4f9b" stroke-width="3" stroke-linecap="round"/><g stroke="#ff4f9b" stroke-width="2.5" stroke-linecap="round"><path d="M92 176 56 168M92 188 54 194M208 176l36-8M208 188l38 6"/></g><rect x="86" y="220" width="128" height="62" rx="9" fill="#ffd1e6" stroke="#ff4f9b" stroke-width="4"/><text x="150" y="258" text-anchor="middle" font-family="monospace" font-size="22" fill="#e0287f">&lt;/&gt;</text><ellipse cx="108" cy="224" rx="17" ry="11" fill="#2b2350" stroke="#ff4f9b" stroke-width="3"/><ellipse cx="192" cy="224" rx="17" ry="11" fill="#2b2350" stroke="#ff4f9b" stroke-width="3"/></svg>`;
const catHead=(e='n')=>{
  const eyes={n:'<ellipse cx="24" cy="34" rx="3.4" ry="4.6" fill="#ffd166"/><ellipse cx="40" cy="34" rx="3.4" ry="4.6" fill="#ffd166"/>',
   h:'<path d="M20 36q4-7 8 0M36 36q4-7 8 0" fill="none" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/>',
   l:'<path d="M21 34q3 4 6 0M37 34q3 4 6 0" fill="none" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/><path d="M28 6h7l-7 8h7" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".9"/>',
   x:'<path d="M24 30c-3-3-7 0-4 4l4 4 4-4c3-4-1-7-4-4zM40 30c-3-3-7 0-4 4l4 4 4-4c3-4-1-7-4-4z" fill="#ff4f9b"/>'}[e];
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 30 14 10l14 9h8l14-9 2 20c3 14-8 26-20 26S9 44 12 30z" fill="#2b2350" stroke="#ff4f9b" stroke-width="3" stroke-linejoin="round"/>${eyes}<path d="M29 41h6l-3 3z" fill="#ff8fc4"/><path d="M12 38 4 36M12 43l-8 3M52 38l8-2M52 43l8 3" stroke="#ff8fc4" stroke-width="1.6" stroke-linecap="round"/><circle cx="17" cy="42" r="3.5" fill="#ff8fc4" opacity=".55"/><circle cx="47" cy="42" r="3.5" fill="#ff8fc4" opacity=".55"/></svg>`};
const CAT_PEEK=`<svg class="foot__peek" viewBox="0 0 120 60" aria-hidden="true"><path d="M14 60V24L22 6l18 12h40L98 6l8 18v36z" fill="#2b2350" stroke="#ff4f9b" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="44" cy="38" rx="6" ry="8" fill="#ffd166"/><ellipse cx="76" cy="38" rx="6" ry="8" fill="#ffd166"/><ellipse cx="45" cy="39" rx="2" ry="6" fill="#2b2350"/><ellipse cx="77" cy="39" rx="2" ry="6" fill="#2b2350"/><path d="M56 48h8l-4 5z" fill="#ff8fc4"/><ellipse cx="34" cy="58" rx="9" ry="5" fill="#2b2350" stroke="#ff4f9b" stroke-width="3"/><ellipse cx="86" cy="58" rx="9" ry="5" fill="#2b2350" stroke="#ff4f9b" stroke-width="3"/></svg>`;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function api(p,o){const r=await fetch('/api'+p,o);const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Error');return d}
const AB={FB:{}};
// espacio para tus imágenes: /img/mascota/<nombre>.png (si no existe, se usa el dibujo por defecto)
AB.slot=(n,fb,cls='')=>{AB.FB[n]=fb;return `<img class="slot slot--${n} ${cls}" src="/img/mascota/${n}.png" alt="" onerror="AB.fb(this,'${n}')">`};
AB.fb=(el,n)=>{el.outerHTML=AB.FB[n]};
AB.imgErr=(el,id)=>{const p=AB.prods.find(x=>x.id===id);el.onerror=null;el.src=AB.gen(p||{})};
AB.ready=(async()=>{
  try{const [c,p]=await Promise.all([api('/config'),api('/productos')]);AB.cfg=c;AB.cats=p.categorias;AB.prods=p.productos}
  catch(e){AB.cfg={sitio:{nombre:'abnerdev'},paypalListo:false};AB.cats=[];AB.prods=[];AB.error=true}
  nav();foot();
})();
function tel(){const s=AB.cfg.sitio;const n=(s.whatsapp||s.telefono||'').replace(/\D/g,'');return{n,txt:s.telefono||s.whatsapp||'',wa:n?'https://wa.me/'+n:''}}
function nav(){
  const t=tel();
  $('#nav').innerHTML=`<nav class="nav"><div class="wrap"><a class="logo" href="/">${AB.slot('logo',CAT_SVG)}<span>abner<b>dev</b></span></a>
  <button class="burger" aria-label="Menú" id="bg">☰</button>
  <div class="nav__links" id="nl"><a href="/#codigos">Códigos</a>
  <div class="dd"><button type="button">Categorías ▾</button><div class="dd__menu">${AB.cats.map(c=>`<a href="/?cat=${encodeURIComponent(c)}#codigos">${esc(c)}</a>`).join('')}</div></div>
  <a href="/#como">Cómo funciona</a>
  ${t.n?`<a class="nav__tel" href="${t.wa}" target="_blank" rel="noopener">📞 ${esc(t.txt)}</a>`:`<a class="nav__tel" href="/#contacto">Contacto</a>`}</div></div></nav>`;
  $('#bg').onclick=()=>$('#nl').classList.toggle('open');
  document.querySelectorAll('.dd button').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));
}
function foot(){
  const s=AB.cfg.sitio,t=tel();
  $('#foot').innerHTML=`<footer class="foot" id="contacto">${AB.slot('pie',CAT_PEEK,'foot__peek')}<div class="wrap"><div><b style="font-family:Fredoka">abnerdev</b><br>Códigos hechos con cariño 🐾</div><div>${t.n?`<a href="${t.wa}" target="_blank" rel="noopener">WhatsApp: ${esc(t.txt)}</a><br>`:''}${s.email?`<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>`:''}${!t.n&&!s.email?'Contacto próximamente':''}</div><div>© ${new Date().getFullYear()} abnerdev</div></div></footer>`;
}
// vista previa: la imagen subida o una ventana de código dibujada
AB.gen=p=>{
  const c=p.color||'#ff4f9b';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#c9d5fb"/><rect x="40" y="40" width="560" height="320" rx="18" fill="#ffffff" stroke="${c}" stroke-width="3"/><circle cx="68" cy="66" r="7" fill="#ff5f6d"/><circle cx="92" cy="66" r="7" fill="#ffd166"/><circle cx="116" cy="66" r="7" fill="#3ddc97"/><g fill="${c}" opacity=".85"><rect x="70" y="110" width="190" height="14" rx="7"/><rect x="90" y="140" width="260" height="14" rx="7" opacity=".6"/><rect x="90" y="170" width="150" height="14" rx="7" opacity=".6"/><rect x="70" y="200" width="220" height="14" rx="7"/><rect x="90" y="230" width="180" height="14" rx="7" opacity=".6"/></g><g transform="translate(430 160) scale(2.2)"><path d="M12 30 14 10l14 9h8l14-9 2 20c3 14-8 26-20 26S9 44 12 30z" fill="#0b0813" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="34" r="3.2" fill="#ffd166"/><circle cx="40" cy="34" r="3.2" fill="#ffd166"/><path d="M29 41h6l-3 3z" fill="#ff7ac6"/></g></svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
};
AB.img=p=>p.imagen||'/img/mascota/card.png';
AB.imgTag=(p,alt)=>`<img loading="lazy" src="${esc(AB.img(p))}" alt="${esc(alt)}" onerror="AB.imgErr(this,'${esc(p.id)}')">`;
AB.card=p=>`<a class="card" href="/producto.html?p=${encodeURIComponent(p.id)}"><div class="card__img">${AB.imgTag(p,'Vista previa de '+p.titulo)}<span class="card__tag">${esc(p.categoria)}</span>${p.demo?'<span class="card__demo">Ejemplo</span>':''}</div><div class="card__body"><h3>${esc(p.titulo)}</h3><div class="techs">${(p.tecnologias||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div><p>${esc(p.resumen)}</p><div class="card__foot"><span class="price">$${Number(p.precio).toFixed(2).replace(/\.00$/,'')}</span><span class="btn" style="padding:.5rem 1.1rem">Ver código</span></div></div></a>`;
