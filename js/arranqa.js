
(function(){
  'use strict';
  window.arranqa=1;
  if(/[?&]plana/.test(location.search))document.documentElement.classList.add('plana');
  var d=document,h=d.documentElement,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
  var anim=function(){return h.classList.contains('anim')};
  var WA='https://wa.me/34711227981?text=';
  var P={12:{c:680,i:'822,80'},6:{c:715,i:'865,15'},3:{c:740,i:'895,40'},1:{c:890,i:'1.076,90'}};
  var ms=function(n){return n==1?'1 mes':n+' meses'};
  var T={pequena:{n:'Pequeña',tipo:'tipo Citroën Berlingo o similar',wa:'pequeña (tipo Berlingo)'},mediana:{n:'Mediana',tipo:'tipo Peugeot Expert',wa:'mediana (tipo Expert)'},grande:{n:'Grande',tipo:'tipo Renault Master, Fiat Ducato o similar',wa:'grande (tipo Master o Ducato)'}};
  var NADA={pon:function(){},elige:function(){}},gCompT=NADA,gCompP=NADA,est={talla:'mediana',plazo:12},mensaje=function(){},recomienda=function(){};
  var eur=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' €'};
  var cent=function(n){var p=n.toFixed(2).split('.');return p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.')+','+p[1]+' €'};

  /* Cambio cruzado: el contenido sale, se cambia y entra */
  function cambia(el,fn,espera){
    if(!anim()||!el.firstChild){fn();return}
    clearTimeout(el._t);el.classList.add('fuera');
    el._t=setTimeout(function(){fn();el.classList.remove('fuera')},espera||160);
  }

  /* Grupos de opciones con comportamiento de radio (flechas incluidas) */
  function grupo(g,alCambiar){
    var ops=$$('[role=radio]',g);
    function pon(o){ops.forEach(function(x){var k=x===o;x.setAttribute('aria-checked',k);x.tabIndex=k?0:-1})}
    function marca(o,foco){pon(o);if(foco)o.focus();alCambiar(o.dataset.v||o.dataset.plazo,o)}
    ops.forEach(function(o,i){
      o.addEventListener('click',function(){marca(o)});
      o.addEventListener('keydown',function(e){
        var s=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;
        if(!s)return;e.preventDefault();marca(ops[(i+s+ops.length)%ops.length],true);
      });
    });
    return {pon:function(v){var o=ops.filter(function(x){return (x.dataset.v||x.dataset.plazo)===String(v)})[0];if(o)pon(o)},elige:function(v){var o=ops.filter(function(x){return (x.dataset.v||x.dataset.plazo)===String(v)})[0];if(o)marca(o)}};
  }

  /* Titulares: cada palabra en su máscara, respetando el <em> */
  var n=0;
  function parte(nodo){
    [].slice.call(nodo.childNodes).forEach(function(c){
      if(c.nodeType===3){
        var f=d.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function(t){
          if(!t)return;
          if(/^\s+$/.test(t)){f.appendChild(d.createTextNode(' '));return}
          var w=d.createElement('span'),i=d.createElement('i');w.className='w';i.textContent=t;i.style.setProperty('--n',n++);w.appendChild(i);f.appendChild(w);
        });
        nodo.replaceChild(f,c);
      }else if(c.nodeType===1)parte(c);
    });
  }
  if(anim())$$('.tit').forEach(function(t){n=0;parte(t)});

  /* Escalonados: cada hijo sabe su turno */
  $$('.meses,.modelos,.preg .ops,.lista,.pasos,.reales,#faqs').forEach(function(g){[].slice.call(g.children).forEach(function(c,i){c.style.setProperty('--k',i);var p=$('.paso',c);if(p)p.style.setProperty('--k',i)})});

  /* La llave: capas apiladas con el trazado del logo, y detrás el contacto del salpicadero dibujado en plano */
  var VB='-10 -116 170 262',DIENTES=['127.51,38.87 142.67,38.87 142.67,51.51 127.51,56.57','127.51,62.89 142.67,67.95 142.67,75.53 127.51,80.59','127.51,85.65 142.67,90.7 142.67,97.02 127.51,103.52'],NY=[51.2,75.9,98.2];
  var CONTACTO='<ellipse cx="101.2" cy="110" rx="60" ry="44.6" fill="#061d15"/><ellipse cx="101.2" cy="104" rx="60" ry="44.6" fill="#0E3B2C"/><g transform="translate(101.2 104) scale(1 .743)"><circle r="57.6" fill="none" stroke="#2b7a5d" stroke-width="1"/>'+
    '<g transform="rotate(47)"><text class="kt" y="55">OFF</text></g><text class="kt" y="55">ON</text><g transform="rotate(-49)"><text class="kt" y="55">START</text></g><circle class="led" cy="45" r="2"/>'+
    '<circle r="42.2" fill="#061d15"/><circle r="41" fill="url(#k-met)"/><circle r="36" fill="url(#k-met2)"/><circle r="33" fill="#0a2a1f"/>'+
    '<g class="k-par"><g class="k-ran"><rect x="-19" y="-2.4" width="48.5" height="4.8" rx="2.4" fill="#010806"/></g></g></g>';
  function capa(cls,i,extra){return '<svg class="k-capa '+cls+'" style="--i:'+i+'" viewBox="'+VB+'" aria-hidden="true"><g clip-path="url(#k-rec)"><g class="k-mov"><use href="#k-q" class="kq"/><use href="#k-cola" class="kc"/>'+(extra||'')+'</g></g></svg>'}
  /* c: ángulos de reposo antes y después (g0, g1), el de arranque (pico) y cuánto entra el dibujo metido (en) y sacado (fu) */
  function llave(el,numeros,c){
    var fr='<use href="#k-q" class="bis"/><use href="#k-cola" class="bis"/><path class="ran" d="M94 18V98"/><path class="ran2" d="M96.6 18V98"/>';
    DIENTES.forEach(function(p,i){fr+='<polygon class="diente" data-i="'+i+'" points="'+p+'"/>'});
    if(numeros)[[36,23.5],[59.5,23.5],[83,23]].forEach(function(z,i){fr+='<rect class="dz" data-i="'+i+'" x="119" y="'+z[0]+'" width="32" height="'+z[1]+'"/>'});
    if(numeros)[12,6,3].forEach(function(x,i){fr+='<text class="kn" data-i="'+i+'" x="134.9" y="'+NY[i]+'">'+x+'</text>'});
    el.innerHTML='<svg class="k-atras" viewBox="'+VB+'" aria-hidden="true">'+CONTACTO+'</svg><div class="k-plano"><div class="k-tilt"><div class="k-giro">'+capa('tr',-2)+capa('m2',-1)+capa('md',0)+capa('m2',1)+capa('fr',2,fr)+'</div></div></div>';
    var g=$('.k-giro',el);c.mov=$$('.k-mov',el);c.ran=$('.k-ran',el);g._c=c;return g;
  }
  var E='cubic-bezier(.3,0,.2,1)',EM='cubic-bezier(.3,1.5,.5,1)';
  function para(giro){(giro._m||[]).forEach(function(x){x.cancel()});giro._m=null}
  /* entra (o se levanta y vuelve a entrar), gira hasta el tope y recupera, como la llave de un contacto. Avisa a mitad del giro */
  function gira(giro,desdeFuera,alGirar){
    if(!anim()||!giro.animate){alGirar();return}
    var c=giro._c,dur=desdeFuera?1000:900,o=desdeFuera?[0,.34,.62,1]:[0,.4,.66,1],an=[c.g0,c.g0,c.pico,c.g1],es=[E,E,EM,E];
    var ys=desdeFuera?[[c.fu,0],[c.en,.34],[c.en,1]]:[[c.en,0],[c.en-16,.2],[c.en,.4],[c.en,1]];
    function kf(fn){return an.map(function(a,i){return {transform:fn(a),offset:o[i],easing:es[i]}})}
    para(giro);
    giro._m=[giro.animate(kf(function(a){return 'rotateY('+a+'deg)'}),{duration:dur}),c.ran.animate(kf(function(a){return 'rotate('+(-a)+'deg)'}),{duration:dur})];
    c.mov.forEach(function(g){giro._m.push(g.animate(ys.map(function(y){return {transform:'translateY('+y[0]+'px)',offset:y[1],easing:E}}),{duration:dur}))});
    clearTimeout(giro._t);giro._t=setTimeout(alGirar,dur*(desdeFuera?.56:.6));
  }

  /* Entradas al llegar */
  var alEntrar={};
  var VISTOS='.rev,.tit,#plazos,#lista-tallas,#pasos,#tel-esc,.preg,#dos,#reales,#faqs,#compon,.poliza .lista,#meses';
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;var el=e.target;el.classList.add('in');io.unobserve(el);
      if(alEntrar[el.id])alEntrar[el.id]();
      if(/^(plazos|lista-tallas|pasos)$/.test(el.id)||el.classList.contains('preg'))setTimeout(function(){el.classList.add('fin')},1900);
    })},{rootMargin:'0px 0px -10% 0px',threshold:.12});
    $$(VISTOS).forEach(function(el){io.observe(el)});
  }else{$$(VISTOS).forEach(function(el){el.classList.add('in')})}

  /* Objetos que reaccionan al ratón (se inclinan) y al scroll (giran un poco según por dónde van en la pantalla) */
  var vivos=[];
  function vivo(zona,obj,fuerza){
    var o={zona:zona,obj:obj,f:fuerza||1,x:0,y:0,tx:0,ty:0,sy:0};vivos.push(o);
    zona.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=zona.getBoundingClientRect();o.tx=((e.clientX-r.left)/r.width-.5)*2;o.ty=((e.clientY-r.top)/r.height-.5)*2;pide()});
    zona.addEventListener('pointerleave',function(){o.tx=o.ty=0;pide()});
    return o;
  }
  var raf=0;
  function pide(){if(!raf&&anim())raf=requestAnimationFrame(paso)}
  function paso(){
    raf=0;var sigue=false,vh=innerHeight;
    vivos.forEach(function(o){
      var r=o.zona.getBoundingClientRect();
      if(r.bottom<-80||r.top>vh+80)return;
      var s=Math.max(-1,Math.min(1,((r.top+r.height/2)-vh/2)/vh));
      o.x+=(o.tx-o.x)*.14;o.y+=(o.ty-o.y)*.14;
      if(Math.abs(o.tx-o.x)>.004||Math.abs(o.ty-o.y)>.004)sigue=true;
      o.obj.style.setProperty('--ry',(o.x*9*o.f).toFixed(2));
      o.obj.style.setProperty('--rx',(-o.y*6*o.f).toFixed(2));
      o.obj.style.setProperty('--sy',(-s*14*o.f).toFixed(2));
      o.obj.style.setProperty('--px',o.x.toFixed(3));
    });
    if(sigue)pide();
  }
  addEventListener('scroll',pide,{passive:true});

  /* 1 · Cabecera: la llave entra, gira y la furgoneta arranca. Tocar la llave la para o la arranca otra vez */
  var escena=$('#escena');
  if(escena){
  var kHero=$('#k-hero'),gHero=llave(kHero,false,{g0:-26,g1:-8,pico:34,en:30,fu:0}),_vh=kHero.insertAdjacentHTML('beforeend','<span class="vh">Llave de contacto: toca para arrancar o parar la furgoneta</span>'),toca=$('#toca'),hero=$('.hero');
  function enciende(si){escena.classList.toggle('on',si);if(si)escena.classList.add('visto');kHero.setAttribute('aria-pressed',si);toca.textContent=si?'Arrancada. Toca la llave para parar':'Toca la llave para arrancar'}
  function arranca(){kHero.classList.remove('k-fuera');gira(gHero,true,function(){enciende(true)})}
  if(anim()){
    kHero.classList.add('k-fuera');
    requestAnimationFrame(function(){requestAnimationFrame(function(){hero.classList.add('ya')})});
    setTimeout(arranca,260);
  }else enciende(true);
  kHero.addEventListener('click',function(){
    if(escena.classList.contains('on')){para(gHero);enciende(false);kHero.classList.add('k-fuera')}
    else arranca();
  });
  vivo(escena,escena,1);
  }

  /* 2 · Precios: la llave entra y gira con cada plazo; el diente elegido se marca y el panel se enciende */
  var plazos=$('#plazos');
  if(plazos){
  var kPrecio=$('#k-precio'),gPrecio=llave(kPrecio,true,{g0:-18,g1:-18,pico:54,en:0,fu:-30}),plazo=12;
  function pinta(){var i=[12,6,3].indexOf(plazo);$$('.diente,.kn',kPrecio).forEach(function(e){e.classList.toggle('k',+e.getAttribute('data-i')===i)})}
  var det=$('#det'),waPlazo=$('#wa-plazo');
  function detalle(){
    var p=P[plazo],aho=740-p.c,li=[];
    li.push('<li><b>'+p.i+' € con IVA.</b> Con 2.500 km al mes, seguro y mantenimiento.</li>');
    if(aho)li.push('<li><b>'+aho+' € menos cada mes</b> que con el contrato de 3 meses.</li>');
    li.push('<li><b>Fianza de 600 €.</b> En dos veces si quieres; vuelve entera si la furgoneta vuelve bien.</li>');
    if(plazo===3)li.push('<li><b>Depósito de 300 € para multas</b>, solo en este plazo. Se devuelve a los 60 días de entregarla, descontando las multas que lleguen.</li>');
    li.push(plazo===3?'<li><b>Al terminar, decides.</b> Sin renovación automática: si quieres seguir, avisas 30 días antes.</li>':'<li><b>Si el trabajo cambia</b>, puedes devolverla desde el tercer mes avisando 30 días antes.</li>');
    det.innerHTML='<h3>A '+plazo+' meses</h3><p class="gr num">'+eur(p.c)+' <small>+ IVA al mes</small></p><ul>'+li.join('')+'</ul>';
    $('span',waPlazo).textContent='Pedir a '+plazo+' meses';
    waPlazo.href=WA+encodeURIComponent('Hola, me interesa la furgoneta mediana (tipo Expert) con contrato de '+plazo+' meses.');
  }
  var gPlazo=grupo($('.filas',plazos),function(v){
    plazo=+v;gCompP.pon(v);est.plazo=plazo;mensaje();
    kPrecio.classList.remove('dado');det.classList.add('fuera');
    gira(gPrecio,false,function(){pinta();detalle();det.classList.remove('fuera');kPrecio.classList.add('dado')});
  });
  kPrecio.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-i]');if(t)gPlazo.elige([12,6,3][+t.getAttribute('data-i')])});
  detalle();pinta();
  if(anim()){
    kPrecio.classList.add('k-fuera');
    alEntrar.plazos=function(){kPrecio.classList.remove('k-fuera');gira(gPrecio,true,function(){kPrecio.classList.add('dado')})};
  }else kPrecio.classList.add('dado');
  vivo($('#k-col'),kPrecio,.8);
  }

  /* 3 · Devolverla antes: pagas como si hubieras contratado el plazo que has cumplido */
  var meses=$('#meses');
  if(meses){
  var rango=$('#mes'),res=$('#res'),resTx=$('#res-tx'),con=12;
  function celdas(){
    var m=+rango.value,o='';
    for(var i=1;i<=con;i++)o+='<span style="--k:'+(i-1)+'" class="'+(i===m?'fin':i<3?'no':i<m?'si':'')+'">'+i+'</span>';
    meses.style.setProperty('--n',con);meses.innerHTML=o;
  }
  function cuenta(){
    var m=+rango.value,t,tt,pp;
    rango.setAttribute('aria-valuetext','mes '+m+' de '+con);
    if(m<3){tt='Los dos primeros meses no se puede devolver.';pp='La devolución anticipada empieza al cumplir el tercer mes, avisando 30 días antes.'}
    else if(m>=con){tt='Mes '+con+': has cumplido el contrato entero.';pp='No hay nada que ajustar. Tampoco se renueva solo: si quieres seguir, avísanos 30 días antes y firmamos la prórroga.'}
    else{
      t=m>=6?6:3;var dif=P[t].c-P[con].c,tope=con*740;
      tt='Pagas la diferencia con el precio de '+t+' meses.';
      pp='Firmaste '+con+' meses y la devuelves al cumplir el '+m+'.º: el plazo que has cumplido es el de '+t+' meses, que cuesta '+eur(P[t].c)+' + IVA al mes, '+dif+' € más que tu cuota.';
      $('#r-e1').textContent='Lo que llevas pagado, a '+eur(P[con].c);
      $('#r-v1').textContent=m+' × '+eur(P[con].c)+' = '+eur(m*P[con].c);
      $('#r-e2').textContent='Con la tarifa de '+t+' meses, a '+eur(P[t].c);
      $('#r-v2').textContent=m+' × '+eur(P[t].c)+' = '+eur(m*P[t].c);
      $('#r-u1').style.width=$('#r-u2').style.width=(m*P[con].c/tope*100).toFixed(2)+'%';
      $('#r-s').style.width=(m*dif/tope*100).toFixed(2)+'%';
      $('#r-dif').textContent=eur(dif*m);
      $('#r-det').textContent=dif+' € × '+m+' meses · '+cent(dif*m*1.21)+' con IVA · se ajusta en el último pago';
    }
    res.classList.toggle('sin',m<3||m>=con);
    return function(){$('#r-t').textContent=tt;$('#r-p').textContent=pp};
  }
  function calc(cruza){celdas();var f=cuenta();if(cruza)cambia(resTx,f);else f()}
  rango.addEventListener('input',function(){calc(true)});
  function aMes(e){var r=meses.getBoundingClientRect(),m=Math.min(con,Math.max(1,Math.floor((e.clientX-r.left)/r.width*con)+1));if(m!==+rango.value){rango.value=m;calc(true)}}
  var baja=false;
  meses.addEventListener('pointerdown',function(e){baja=true;try{meses.setPointerCapture(e.pointerId)}catch(_){}aMes(e);rango.focus({preventScroll:true})});
  meses.addEventListener('pointermove',function(e){if(baja)aMes(e)});
  ['pointerup','pointercancel'].forEach(function(n){meses.addEventListener(n,function(){baja=false})});
  grupo($('[data-grupo=con]'),function(v){con=+v;rango.max=con;if(+rango.value>=con)rango.value=con===6?4:7;calc(true)});
  calc(false);
  if(anim()){meses.classList.add('entra');alEntrar.meses=function(){meses.classList.remove('entra');setTimeout(function(){meses.classList.add('fin')},1100)}}else meses.classList.add('fin');
  }

  /* 4 · Tallas: varios modelos por talla, cada uno con su crédito */
  var CC='CC BY-SA 4.0',VX='Vauxford';
  var M={
    pequena:[['pequena-citroen-berlingo-1','Citroën Berlingo',728,VX,CC,'2019_Citroen_Berlingo_950_Enterprise_BlueHDi_1.5.jpg'],['pequena-peugeot-partner-3','Peugeot Partner',700,VX,CC,'2019_Peugeot_Partner_Professional_L1_BlueHDi_1.5_Front.jpg'],['pequena-renault-kangoo-2','Renault Kangoo',659,'Cutlass','CC0','2024_Renault_Kangoo_in_Mineral_White,_front_left,_06-12-2025.jpg'],['pequena-ford-transit-connect-1','Ford Transit Connect',716,VX,CC,'2016_Ford_Transit_Connect_240_1.5.jpg']],
    mediana:[['mediana-peugeot-expert-7','Peugeot Expert',734,'Alexander Migl',CC,'Peugeot_Expert_III_1X7A0318.jpg',''],['mediana-citroen-jumpy-1','Citroën Jumpy',610,VX,CC,'2016_Citroen_Dispatch_1000_BlueHDi_X_S_1.6_Front.jpg','Gemela de la Expert.'],['mediana-opel-vivaro-3','Opel Vivaro',656,'Alexander-93',CC,'Opel_Vivaro_C_IMG_8239.jpg','Gemela de la Expert.'],['mediana-ford-transit-custom-1','Ford Transit Custom',696,VX,CC,'2020_Ford_Transit_Custom_300_Leader_2.0_Front.jpg','De la misma talla.']],
    grande:[['grande-renault-master-1','Renault Master',724,VX,CC,'2015_Renault_Master_Mm35_Business_DCi_2.3_Front.jpg'],['grande-fiat-ducato-1','Fiat Ducato',798,VX,CC,'2017_Fiat_Ducato_35_Multijet_II_2.3.jpg'],['grande-mercedes-sprinter-1','Mercedes-Benz Sprinter',706,VX,CC,'2015_Mercedes-Benz_Sprinter_313_CDi_2.1.jpg'],['grande-ford-transit-2','Ford Transit',758,VX,CC,'2016_Ford_Transit_350_2.2.jpg']]
  };
  $$('.talla').forEach(function(ta){
    var ms=M[ta.dataset.talla],caja=$('.modelos',ta),foto=$('.foto',ta),cred=$('.cred-f',ta),sello=$('.sello',ta);
    function credito(m,i){
      cred.innerHTML='<b>'+m[1]+(ta.dataset.talla==='mediana'&&i===0?' · la nuestra':'')+'</b>'+(m[6]?m[6]+' ':'')+'Foto: <a href="https://commons.wikimedia.org/wiki/File:'+encodeURI(m[5])+'" rel="noopener">'+m[3]+'</a> / Wikimedia Commons, '+m[4]+'.';
      if(sello)sello.classList.toggle('no',i!==0);
    }
    function pon(m){foto.srcset='/img/'+m[0]+'-800.webp 800w, img/'+m[0]+'-1200.webp 1200w';foto.src='/img/'+m[0]+'-800.webp';foto.alt=m[1]+' blanca';foto.height=m[2]}
    ms.forEach(function(m,i){
      var b=d.createElement('button');b.type='button';b.className='mo';b.style.setProperty('--k',i);b.setAttribute('aria-pressed',i===0);b.setAttribute('aria-label','Ver '+m[1]);
      b.innerHTML='<img src="img/'+m[0]+'-240.webp" alt="" width="240" height="'+Math.round(m[2]/5)+'" loading="lazy">';
      b.addEventListener('click',function(){
        if(b.getAttribute('aria-pressed')==='true')return;
        $$('.mo',caja).forEach(function(x){x.setAttribute('aria-pressed',x===b)});
        credito(m,i);
        if(!anim()){pon(m);return}
        clearTimeout(foto._t);foto.classList.remove('viene');foto.classList.add('sale');
        foto._t=setTimeout(function(){
          var ya=false,entra=function(){if(ya)return;ya=true;foto.classList.remove('sale');foto.classList.add('viene');void foto.offsetWidth;foto.classList.remove('viene')};
          foto.addEventListener('load',entra,{once:true});pon(m);setTimeout(entra,500);
        },170);
      });
      caja.appendChild(b);
    });
    credito(ms[0],0);
  });

  /* 5 · ¿Cuál me conviene? */
  var rec=$('#rec');
  if(rec){
  var r={carga:'mediana',tiempo:'6',km:'igual'},waRec=$('#wa-rec'),fotos=$$('.rec-foto img');
  var PORQUE={pequena:'Para reparto ligero y poca herramienta, la pequeña te sobra y se aparca mejor.',mediana:'Para herramienta y material del oficio, la mediana: carga unos 1.000 kg y es la que tenemos nosotros.',grande:'Para material voluminoso necesitas la grande.'};
  recomienda=function(){
    var t=r.carga,pl=r.tiempo==='duda'?3:+r.tiempo,li=['<li>'+PORQUE[t]+'</li>'];
    if(pl===1&&t!=='mediana'){pl=3;li.push('<li>El mes suelto es solo con la mediana, la que tenemos. La pequeña y la grande las traemos para 3 meses o más.</li>')}
    var p=P[pl];
    if(r.tiempo==='duda')li.push('<li>Si aún no sabes cuánto, empieza por 3 meses. Al terminar no se renueva solo: si quieres seguir, firmamos la prórroga.</li>');
    else if(pl===12)li.push('<li>Con un año de trabajo por delante, la de 12 meses es la cuota más baja. Y si algo cambia, puedes devolverla desde el tercer mes.</li>');
    else if(pl===1)li.push('<li>Para un mes, el mes suelto. Si luego sigues, lo pasamos a 3 meses y pagas los tres a 740 €, descontando lo pagado.</li>');
    else if(pl===6)li.push('<li>Para medio año, el contrato de 6 meses: pagas menos que a 3 y no te atas un año.</li>');
    else li.push('<li>Para unos tres meses, el contrato de 3: sin atarte más de lo que dura el trabajo.</li>');
    if(r.km==='menos')li.push('<li>Si haces bastantes menos de 2.500 km, dínoslo: ajustamos la cuota en la propuesta.</li>');
    if(r.km==='mas')li.push('<li>Los km de más van a 0,22 € + IVA. Si vas a pasarte todos los meses, dínoslo y ajustamos la cuota en la propuesta.</li>');
    li.push('<li>'+(t==='mediana'?'La tenemos. ':'Bajo pedido. ')+'Entrega en unos 30 días.</li>');
    rec.innerHTML='<p class="t">'+T[t].n+', '+ms(pl)+'</p>'+
      '<p class="pr num">'+(t==='mediana'?eur(p.c)+' + IVA al mes <small>· '+p.i+' € con IVA</small>':'Precio cerrado en tu propuesta <small>· '+T[t].tipo+'</small>')+'</p>'+
      '<ul class="por">'+li.join('')+'</ul>';
    var km=r.km==='menos'?' Hago bastantes menos de 2.500 km al mes.':r.km==='mas'?' Hago más de 2.500 km al mes.':'';
    waRec.href=WA+encodeURIComponent('Hola, me interesa una furgoneta '+T[t].wa+' por '+ms(pl)+'.'+km);
    est.talla=t;est.plazo=pl;gCompT.pon(t);gCompP.pon(pl);mensaje();
  };
  $$('#pregs [role=radiogroup]').forEach(function(g){
    grupo(g,function(v){
      r[g.dataset.grupo]=v;
      if(g.dataset.grupo==='carga')fotos.forEach(function(f){f.classList.toggle('k',f.dataset.t===v)});
      cambia(rec,recomienda);
    });
  });
  }

  /* 6 · El seguro con un caso: sale de la lista de coberturas, sin añadir nada */
  var SI='<svg aria-hidden="true"><use href="#i-si"/></svg>',NO='<svg aria-hidden="true"><use href="#i-no"/></svg>';
  var CASOS={
    culpa:['mix',SI+'A medias','<b>Lo del otro, cubierto.</b> Sus daños los paga el seguro (responsabilidad civil). <b>Lo de la furgoneta, no:</b> si la culpa es tuya, sus daños los pagas tú.'],
    otro:['',SI+'Cubierto','<b>Si el otro está identificado y la culpa es suya</b>, el seguro cubre los daños de la furgoneta y reclama por ti. Si se da a la fuga y no se le identifica, no.'],
    solo:['nc',NO+'No cubierto','<b>Sin un contrario identificado y culpable</b>, los daños de la furgoneta los pagas tú. Es el caso de una columna, un bordillo o un golpe aparcando.'],
    robo:['nc',NO+'No cubierto','<b>El robo de la furgoneta no está cubierto</b>, y el incendio tampoco. Lleva un localizador GPS para recuperarla.'],
    luna:['',SI+'Cubierto','<b>La rotura de cristales está incluida.</b>'],
    tirado:['',SI+'Cubierto','<b>Asistencia en carretera y grúa incluidas.</b> Y si es una avería por desgaste, la reparación es cosa nuestra.'],
    carga:['mix',SI+'A medias','<b>Lo ajeno que rompas al cargar o descargar, cubierto</b> (responsabilidad civil de la carga). <b>Tu propia carga y tus herramientas, no.</b>']
  };
  var caso=$('#caso');
  if(caso){
  function ponCaso(v){var c=CASOS[v];caso.innerHTML='<span class="veredicto '+c[0]+'">'+c[1]+'</span><p>'+c[2]+'</p>'}
  grupo($('[data-grupo=caso]'),function(v){cambia(caso,function(){ponCaso(v)})});
  ponCaso('culpa');
  }

  /* 7 · Cómo funciona: el móvil enseña la conversación de cada paso. Avanza solo una vez; al tocar, mandas tú */
  var telEsc=$('#tel-esc');
  if(telEsc){
  var tel=$('#tel'),pasosB=$$('.paso'),msgs=$$('#chat .msg'),autoId=0;
  function verPaso(p){
    pasosB.forEach(function(b){var k=+b.dataset.p;if(k===p)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.classList.toggle('hecho',k<p)});
    var j=0;msgs.forEach(function(m){var v=+m.dataset.p<=p;if(v&&!m.classList.contains('v')){m.style.transitionDelay=(j*.3)+'s';$('.bur',m).style.transitionDelay=(j*.3+.1)+'s';j++}else{m.style.transitionDelay='0s';$('.bur',m).style.transitionDelay='0s'}m.classList.toggle('v',v)});
  }
  pasosB.forEach(function(b){
    b.addEventListener('click',function(){clearInterval(autoId);autoId=0;verPaso(+b.dataset.p)});
    b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&!autoId)verPaso(+b.dataset.p)});
  });
  if(anim()){
    verPaso(0);pasosB[0].setAttribute('aria-current','step');
    alEntrar['tel-esc']=function(){
      var p=1;verPaso(1);setTimeout(function(){telEsc.classList.add('fin')},900);
      autoId=setInterval(function(){p++;verPaso(p);if(p>=4){clearInterval(autoId);autoId=0}},1300);
    };
  }else{verPaso(4);telEsc.classList.add('fin')}
  vivo(telEsc,tel,1);
  }

  /* 10 · Cierre: el campo solo compone el mensaje de WhatsApp */
  var txt=$('#cuenta');
  if(txt){
  est={talla:'mediana',plazo:12};
  var vista=$('#vista'),enviar=$('#wa-enviar'),globo=$('#globo');
  mensaje=function(){
    var m='Hola, me interesa una furgoneta '+T[est.talla].wa+' por '+ms(est.plazo)+'.',x=txt.value.replace(/\s+/g,' ').trim();
    if(x)m+=' '+x+(/[.!?…]$/.test(x)?'':'.');
    if(vista.textContent&&vista.textContent!==m&&anim()){globo.classList.add('pum');clearTimeout(globo._t);globo._t=setTimeout(function(){globo.classList.remove('pum')},160)}
    vista.textContent=m;enviar.href=WA+encodeURIComponent(m);
  };
  gCompT=grupo($('[data-grupo=talla]'),function(v){est.talla=v;mensaje()});
  gCompP=grupo($('[data-grupo=plazo]'),function(v){est.plazo=+v;mensaje()});
  txt.addEventListener('input',function(){mensaje()});
  }
  if(rec){rec.innerHTML='';recomienda();est.plazo=12;gCompP.pon(12);mensaje();}

  /* Preguntas: acordeón con altura animada */
  $$('.faq button').forEach(function(b){
    b.addEventListener('click',function(){
      var ab=b.getAttribute('aria-expanded')==='true';
      b.setAttribute('aria-expanded',!ab);b.closest('.faq').classList.toggle('ab',!ab);
    });
  });

  /* Botón fijo del móvil: aparece cuando el de la cabecera ya no se ve y se quita al llegar al cierre */
  var fijo=$('#fijo'),ctaIni=$('#cta-hero'),fin0=$('#compon')||$('.cierre-p');
  if(!fijo){}
  else if('IntersectionObserver' in window&&ctaIni){
    var arriba=true,fin=false,ponF=function(){fijo.classList.toggle('v',!arriba&&!fin)};
    new IntersectionObserver(function(e){arriba=e[0].isIntersecting;ponF()}).observe(ctaIni);
    if(fin0)new IntersectionObserver(function(e){fin=e[0].isIntersecting;ponF()},{threshold:.2}).observe(fin0);
  }else fijo.classList.add('v');
  pide();
})();


/* Menú, elegir cómo contactar y enlaces internos sin «#» en la dirección (22-12) */
(function(){
  var barra=document.querySelector('.barra'),mb=barra.querySelector('.menu-b');
  function cierra(){barra.classList.remove('abierta');mb.setAttribute('aria-expanded','false')}
  mb.addEventListener('click',function(){var a=barra.classList.toggle('abierta');mb.setAttribute('aria-expanded',a?'true':'false')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')cierra()});
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href^="#"]');
    if(a&&a.getAttribute('href').length>1){
      var t=document.getElementById(a.getAttribute('href').slice(1));
      if(t){e.preventDefault();cierra();t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});if(location.hash)history.replaceState(null,'',location.pathname+location.search);}
      return;
    }
    if(!e.target.closest('.barra'))cierra();
  });
  var d=document.getElementById('elige');
  if(!d||typeof d.showModal!=='function')return;
  d.querySelector('.cerrar').addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-elige]');if(!a)return;
    e.preventDefault();
    var tx='';try{tx=new URL(a.href).searchParams.get('text')||''}catch(_){}
    document.getElementById('elige-wa').href=a.href;
    document.getElementById('elige-mail').href='mailto:info@arranqa.es?subject='+encodeURIComponent(a.dataset.elige==='Contrato'?'Alquiler de furgoneta':a.dataset.elige)+(tx?'&body='+encodeURIComponent(tx):'');
    d.showModal();
  });
})();

/* Web de varias páginas (22-12-2026): el desplegable «Para quién» y el formulario de llamada */
(function(){
  'use strict';
  var sub=document.querySelector('.sub'),sb=sub&&sub.querySelector('.sub-b');
  if(sb){
    var pon=function(a){sub.classList.toggle('ab',a);sb.setAttribute('aria-expanded',a?'true':'false')};
    sb.addEventListener('click',function(){pon(!sub.classList.contains('ab'))});
    document.addEventListener('click',function(e){if(!sub.contains(e.target))pon(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sub.classList.contains('ab')){pon(false);sb.focus()}});
    sub.addEventListener('focusout',function(e){if(!sub.contains(e.relatedTarget))pon(false)});
  }

  /* Grupos de preguntas (página Preguntas): cada grupo entra al llegar, con sus líneas escalonadas */
  var grupos=[].slice.call(document.querySelectorAll('.faqs:not(#faqs)'));
  grupos.forEach(function(g){[].slice.call(g.children).forEach(function(c,i){c.style.setProperty('--k',i)})});
  if(grupos.length&&'IntersectionObserver' in window){
    var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ob.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px',threshold:.05});
    grupos.forEach(function(g){ob.observe(g)});
  }else grupos.forEach(function(g){g.classList.add('in')});

  /* «¿Prefieres que te llamemos?»: manda los datos al panel, como el formulario de la web anterior */
  var f=document.getElementById('form-llamada');
  if(!f)return;
  var estado=document.getElementById('form-estado'),boton=f.querySelector('button[type=submit]');
  function error(campo,texto){
    var e=document.getElementById(campo.id+'-err');
    campo.setAttribute('aria-invalid',texto?'true':'false');
    if(e){e.textContent=texto||'';e.hidden=!texto}
    return !texto;
  }
  f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var nombre=f.elements.nombre,tel=f.elements.telefono,priv=f.elements.privacidad;
    var ok=error(nombre,nombre.value.trim().length<2?'Escribe tu nombre.':'');
    var t=tel.value.replace(/[\s.-]/g,'').replace(/^(\+34|0034)/,'');
    ok=error(tel,/^[6789]\d{8}$/.test(t)?'':'Escribe un teléfono español de 9 cifras.')&&ok;
    ok=error(priv,priv.checked?'':'Para llamarte necesitamos que aceptes la política de privacidad.')&&ok;
    if(!ok){f.querySelector('[aria-invalid="true"]').focus();return}
    boton.disabled=true;estado.textContent='Enviando…';
    var datos={nombre:nombre.value.trim(),telefono:t,uso:f.elements.uso.value,paraCuando:f.elements.paraCuando.value,municipio:f.elements.municipio.value.trim(),meses:f.elements.meses.value,pagina:location.pathname,privacidad:true,web:f.elements.web.value};
    fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(datos)})
      .then(function(r){if(!r.ok)throw new Error(r.status);
        f.hidden=true;var ok=document.getElementById('form-ok');ok.hidden=false;ok.focus();})
      .catch(function(){boton.disabled=false;estado.textContent='No se ha podido enviar. Escríbenos por WhatsApp o llámanos al 711 22 79 81.'});
  });
})();

/* Disponibilidad (23-12-2026): el panel dice, por talla, si hay furgoneta libre. El HTML ya trae el texto correcto del
   día de la publicación; si el panel dice otra cosa, se cambia. Si la petición falla, se queda el del HTML. */
(function(){
  'use strict';
  var huecos=[].slice.call(document.querySelectorAll('[data-dispo]')),meta=document.querySelector('meta[name="arranqa-dispo"]');
  if(!huecos.length||!meta||!window.fetch)return;
  var MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var NOMBRE={pequena:'La pequeña',mediana:'La mediana, nuestra Peugeot Expert,',grande:'La grande'};
  function fecha(iso){var p=String(iso).split('-');return p.length===3?(+p[2])+' de '+MESES[+p[1]-1]:''}
  function corta(t){
    if(t.estado==='disponible')return 'Disponible ya';
    if(t.estado==='libre_desde'&&fecha(t.fecha))return 'Libre desde el '+fecha(t.fecha);
    if(t.estado==='bajo_pedido')return '≈ 30 días';
    return 'Pregúntanos';
  }
  function estado(t){
    if(t.estado==='disponible')return 'está disponible ya';
    if(t.estado==='libre_desde'&&fecha(t.fecha))return 'queda libre el '+fecha(t.fecha);
    if(t.estado==='bajo_pedido')return 'la traemos bajo pedido';
    return 'pregúntanos cuándo está libre';
  }
  function frase(talla,t){
    var n=NOMBRE[talla];
    if(t.estado==='disponible')return talla==='mediana'?n+' está disponible ya: en cuanto firmemos, te la llevamos.':n+' está disponible ya.';
    if(t.estado==='libre_desde'&&fecha(t.fecha))return n+' está alquilada y queda libre el '+fecha(t.fecha)+': puedes reservarla ya.';
    if(t.estado==='bajo_pedido')return n.replace(/,$/,'')+' la traemos bajo pedido, en unos 30 días.';
    return n.replace(/,$/,'')+': pregúntanos cuándo está libre.';
  }
  fetch(meta.content,{mode:'cors',credentials:'omit'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
    var ts=d&&d.tallas;if(!ts)return;
    huecos.forEach(function(h){
      var tallas=h.getAttribute('data-dispo').split(','),forma=h.getAttribute('data-forma');
      if(tallas.some(function(t){return !ts[t]}))return;
      var texto;
      if(forma==='frase'){
        // Dos tallas juntas (la pequeña y la grande): una frase si están igual, una por talla si no.
        if(tallas.length===2&&ts[tallas[0]].estado==='bajo_pedido'&&ts[tallas[1]].estado==='bajo_pedido')texto='La pequeña y la grande las traemos bajo pedido, en unos 30 días.';
        else texto=tallas.map(function(t){return frase(t,ts[t])}).join(' ');
      }else if(forma==='estado')texto=estado(ts[tallas[0]]);
      else texto=corta(ts[tallas[0]]);
      if(h.textContent!==texto)h.textContent=texto;
    });
  }).catch(function(){});
})();
