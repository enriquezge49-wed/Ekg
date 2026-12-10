/* EKG · escáner: hace los cálculos pesados en un hilo aparte para que la pantalla no se trabe. Nada se envía a internet. */
'use strict';
importScripts('esc-vision.js');
const lienzoDe=d=>{const c=new OffscreenCanvas(d.width,d.height);c.getContext('2d',{willReadFrequently:true}).putImageData(d,0,0);return c};
onmessage=e=>{const{id,op,img,P}=e.data;try{
  if(op==='vivo'){const c=lienzoDe(img),q=Vision.esquinas(c,true),k=Vision.calidad(c);postMessage({id,r:{q,luz:k.luz}});return}
  if(op==='esquinas'){const c=lienzoDe(img);postMessage({id,r:{q:Vision.esquinas(c),cal:Vision.calidad(c)}});return}
  if(op==='prepara'){const r=Vision.prepara(lienzoDe(img),P,1900,n=>postMessage({id,n})),d=Vision.datos(r.foto);
    postMessage({id,r:{w:d.width,h:d.height,pix:d.data.buffer,T:r.K.T,g:{mx:r.g.mx,my:r.g.my,ok:r.g.ok},ren:r.ren,ri:r.ri,curva:r.def.length}},[d.data.buffer,r.K.T.buffer])}
 }catch(x){postMessage({id,error:String(x&&x.message||x)})}};
