// abnerdev · utilidades compartidas
const CAT_SVG=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 30 14 10l14 9h8l14-9 2 20c3 14-8 26-20 26S9 44 12 30z" fill="#0b0813" stroke="#b57bff" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="34" r="3.2" fill="#ffd166"/><circle cx="40" cy="34" r="3.2" fill="#ffd166"/><path d="M29 41h6l-3 3z" fill="#ff7ac6"/></svg>`;
const BIG_CAT=`<svg class="hero__cat" viewBox="0 0 300 300" role="img" aria-label="Gatito oscuro con una laptop"><ellipse cx="150" cy="276" rx="105" ry="12" fill="#000" opacity=".35"/><path d="M62 150 70 52l60 40h40l60-40 8 98c14 66-40 118-88 118S48 216 62 150z" fill="#120d1f" stroke="#b57bff" stroke-width="5" stroke-linejoin="round"/><path d="M82 66l-6 40 28-22zM218 66l6 40-28-22z" fill="#ff7ac6" opacity=".55"/><ellipse cx="116" cy="150" rx="15" ry="19" fill="#ffd166"/><ellipse cx="184" cy="150" rx="15" ry="19" fill="#ffd166"/><ellipse cx="118" cy="152" rx="5" ry="14" fill="#120d1f"/><ellipse cx="186" cy="152" rx="5" ry="14" fill="#120d1f"/><path d="M143 176h14l-7 8z" fill="#ff7ac6"/><path d="M150 184q-10 14-24 8M150 184q10 14 24 8" fill="none" stroke="#b57bff" stroke-width="3" stroke-linecap="round"/><g stroke="#b57bff" stroke-width="2.5" stroke-linecap="round"><path d="M92 176 56 168M92 188 54 194M208 176l36-8M208 188l38 6"/></g><rect x="86" y="220" width="128" height="62" rx="9" fill="#241a3d" stroke="#a46bff" stroke-width="4"/><text x="150" y="258" text-anchor="middle" font-family="monospace" font-size="22" fill="#ff7ac6">&lt;/&gt;</text><ellipse cx="108" cy="224" rx="17" ry="11" fill="#120d1f" stroke="#b57bff" stroke-width="3"/><ellipse cx="192" cy="224" rx="17" ry="11" fill="#120d1f" stroke="#b57bff" stroke-width="3"/></svg>`;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function api(p,o){const r=await fetch('/api'+p,o);const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Error');return d}
const AB={};
AB.ready=(async()=>{
  try{const [c,p]=await Promise.all([api('/config'),api('/productos')]);AB.cfg=c;AB.cats=p.categorias;AB.prods=p.productos}
  catch(e){AB.cfg={sitio:{nombre:'abnerdev'},paypalListo:false};AB.cats=[];AB.prods=[];AB.error=true}
  nav();foot();
})();
function tel(){const s=AB.cfg.sitio;const n=(s.whatsapp||s.telefono||'').replace(/\D/g,'');return{n,txt:s.telefono||s.whatsapp||'',wa:n?'https://wa.me/'+n:''}}
function nav(){
  const t=tel();
  $('#nav').innerHTML=`<nav class="nav"><div class="wrap"><a class="logo" href="/">${CAT_SVG}<span>abner<b>dev</b></span></a>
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
  $('#foot').innerHTML=`<footer class="foot" id="contacto"><div class="wrap"><div><b style="font-family:Fredoka">abnerdev</b><br>Códigos hechos con cariño 🐾</div><div>${t.n?`<a href="${t.wa}" target="_blank" rel="noopener">WhatsApp: ${esc(t.txt)}</a><br>`:''}${s.email?`<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>`:''}${!t.n&&!s.email?'Contacto próximamente':''}</div><div>© ${new Date().getFullYear()} abnerdev</div></div></footer>`;
}
// vista previa: la imagen subida o una ventana de código dibujada
AB.img=p=>{
  if(p.imagen)return p.imagen;
  const c=p.color||'#a46bff';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#120d1f"/><rect x="40" y="40" width="560" height="320" rx="18" fill="#1b1430" stroke="${c}" stroke-width="3"/><circle cx="68" cy="66" r="7" fill="#ff5f6d"/><circle cx="92" cy="66" r="7" fill="#ffd166"/><circle cx="116" cy="66" r="7" fill="#3ddc97"/><g fill="${c}" opacity=".85"><rect x="70" y="110" width="190" height="14" rx="7"/><rect x="90" y="140" width="260" height="14" rx="7" opacity=".6"/><rect x="90" y="170" width="150" height="14" rx="7" opacity=".6"/><rect x="70" y="200" width="220" height="14" rx="7"/><rect x="90" y="230" width="180" height="14" rx="7" opacity=".6"/></g><g transform="translate(430 160) scale(2.2)"><path d="M12 30 14 10l14 9h8l14-9 2 20c3 14-8 26-20 26S9 44 12 30z" fill="#0b0813" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="34" r="3.2" fill="#ffd166"/><circle cx="40" cy="34" r="3.2" fill="#ffd166"/><path d="M29 41h6l-3 3z" fill="#ff7ac6"/></g></svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
};
AB.card=p=>`<a class="card" href="/producto.html?p=${encodeURIComponent(p.id)}"><div class="card__img"><img loading="lazy" src="${esc(AB.img(p))}" alt="Vista previa de ${esc(p.titulo)}"><span class="card__tag">${esc(p.categoria)}</span>${p.demo?'<span class="card__demo">Ejemplo</span>':''}</div><div class="card__body"><h3>${esc(p.titulo)}</h3><div class="techs">${(p.tecnologias||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div><p>${esc(p.resumen)}</p><div class="card__foot"><span class="price">$${Number(p.precio).toFixed(2).replace(/\.00$/,'')}</span><span class="btn" style="padding:.5rem 1.1rem">Ver código</span></div></div></a>`;
