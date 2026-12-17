// Original pixel type and interface sprites.
const font={
 G:['01111110','11111111','11000011','11000000','11000000','11001111','11001111','11000011','11111111','01111110'],
 i:['11','11','00','11','11','11','11','11','11','11'],
 r:['11011','11111','11100','11000','11000','11000','11000'],
 ş:['011111','111111','110000','011110','000011','111111','111110','001100','011000'],
 m:['111101110','111111111','110111011','110010011','110010011','110010011','110010011'],
 M:['11000011','11100111','11111111','11111111','11011011','11000011','11000011','11000011','11000011','11000011'],
 a:['011110','011111','000011','011111','110011','111111','011111'],
 c:['011111','111111','110000','110000','110000','111111','011111'],
 e:['011110','111111','110011','111111','110000','111111','011111'],
 s:['011111','111111','110000','011110','000011','111111','111110'],
 'ı':['11','11','11','11','11','11','11']
};
function word(w,i){
 let d='',x=1;
 for(let ch of w){
 let chset=font[ch],y=chset.length===10?1:4;
 chset.forEach((row,j)=>{for(const m of row.matchAll(/1+/g))d+='M'+(x+m.index)+' '+(y+j)+'h'+m[0].length+'v1h-'+m[0].length+'Z'});
 x+=chset[0].length+1;
 }
 const id='g'+i;
 return `<svg class="word w${i}" viewBox="0 0 ${x+.5} ${i?13.2:15}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><path id="${id}" d="${d}"/></defs>
 <g stroke="#180d34" stroke-width="1.08" stroke-linejoin="miter" fill="#180d34"><use href="#${id}" x=".42" y="1.42"/><use href="#${id}" y=".6"/><use href="#${id}"/></g>
 <use href="#${id}" y="1" fill="${i?'#bf542d':'#8063b6'}"/><use href="#${id}" y=".54" fill="${i?'#ef8d38':'#d0b2e0'}"/>
 <use href="#${id}" fill="${i?'#ffd35c':'#fff5dd'}"/><use href="#${id}" fill="${i?'#ffe47d':'#fffff1'}" y="-.1"/></svg>`
}
const paths={
 play:'M4 1h2v1h2v2h2v1h2v1h2v4h-2v1h-2v1H8v2H6v1H4Z',
 book:'M0 2h6v1h4V2h6v11h-6v1H6v-1H0zm2 2v7h4v1h1V5H6V4zm12 0h-4v1H9v7h1v-1h4z',
 trophy:'M3 1h10v2h3v5h-2v1h-2v1h-1v1H9v2h3v2H4v-2h3v-2H5v-1H4V9H2V8H0V3h3zm0 4H2v2h2zm10 0-1 2h2V5zM5 3v4h1V4h3V3z',
 sound:'M0 6h3V5h1V4h1V3h2V2h1v12H7v-1H5v-1H4v-1H3v-1H0zm10-1h2v6h-2zm2-3h2v2h1v2h1v4h-1v2h-1v2h-2v-2h1v-2h1V6h-1V4h-1z',
 mute:'M0 6h3V5h1V4h1V3h2V2h1v12H7v-1H5v-1H4v-1H3v-1H0zm10-1h2v2h2V5h2v2h-2v2h2v2h-2V9h-2v2h-2V9h2V7h-2z',
 full:'M1 1h6v2H3v4H1zm8 0h6v6h-2V3H9zm4 8h2v6H9v-2h4zM1 9h2v4h4v2H1z',
 shrink:'M5 1h2v6H1V5h4zm4 0h2v4h4v2H9zM1 9h6v6H5v-4H1zm8 0h6v2h-4v4H9z',
 spark:'M7 0h2v4h2v2h2v1h3v2h-3v1h-2v2H9v4H7v-4H5v-2H3V9H0V7h3V6h2V4h2z',
 pin:'M5 0h6v1h2v2h1v6h-1v2h-2v2h-1v1H9v2H7v-2H6v-1H5v-2H3V9H2V3h1V1h2zm1 4v4h4V4z',
 star:'M7 0h2v3h1v2h6v2h-1v1h-2v2h-1v2h1v4h-2v-1H9v-1H7v1H5v1H3v-4h1v-2H3V8H1V7H0V5h6V3h1z',
 heart:'M2 2h4v1h1v1h2V3h1V2h4v1h1v1h1v5h-2v2h-2v2h-2v2H6v-2H4v-2H2V9H0V4h1V3h1zm1 2v1H2v2h2V5h1V4z',
 close:'M2 2h3v2h2v2h2V4h2V2h3v3h-2v2h-2v2h2v2h2v3h-3v-2H9v-2H7v2H5v2H2v-3h2V9h2V7H4V5H2z',
 home:'M7 1h2v1h2v2h2v2h2v2h1v1h-2v6H9v-5H7v5H2V9H0V8h1V6h2V4h2V2h2z',
 check:'M1 8h2v2h2v1h1V9h2V7h2V5h2V3h3v3h-2v2h-2v2H9v2H7v2H4v-1H3v-1H1z',
 coin:'M5 0h6v1h2v2h2v2h1v6h-1v2h-2v2h-2v1H5v-1H3v-2H1v-2H0V5h1V3h2V1h2zM5 2v1H3v2H2v6h1v2h2v1h6v-1h2v-2h1V5h-1V3h-2V2zm2 2h2v1h2v1H7v1h4v4H9v1H7v-1H5v-1h4V9H5V5h2z',
 trend:'M1 12h3V8H1zm5-6h3v6H6zm5-4h3v10h-3zM0 14h16v2H0z',
 cup:'M1 5h14v1h1v4h-2v1h-2v2h-2v1H3v-2H2v-2H1zm11 2v2h2V7zM3 1h2v3H3zm4-1h2v3H7zm3 1h1v3h-1zM0 15h13v1H0z',
 chip:'M4 0h2v2h4V0h2v2h2v2h2v2h-2v4h2v2h-2v2h-2v2h-2v-2H6v2H4v-2H2v-2H0v-2h2V6H0V4h2V2h2zm0 4v8h8V4zm2 2h4v4H6z',
 pad:'M3 3h10v1h1v2h1v3h1v5h-3v-1h-1v-2H4v2H3v1H0V9h1V6h1V4h1zM4 5v2H2v1h2v2h1V8h2V7H5V5zm7 0v2h2V5zM9 8v2h2V8z',
 bot:'M7 0h2v3h4v2h2v2h1v4h-1v2h-2v2H3v-2H1v-2H0V7h1V5h2V3h4zM3 6v5h10V6zm2 1h2v3H5zm4 0h2v3H9z',
 shop:'M2 1h12v2H2zM1 4h14v2h1v3h-2v6H2V9H0V6h1zm3 5v4h4V9zm6 0v4h2V9z',
 leaf:'M13 1h2v9h-1v2h-2v1h-2v1H5l-2 2H1v-2l2-2V7h1V5h2V4h3V3h3zm-1 4-7 6 1 1 6-6z',
 people:'M3 2h4v1h1v4H7v1H3V7H2V3h1zm7 1h3v1h1v3h-1v1h-3zM2 9h6v1h2v4H0v-4h2zm8 0h4v1h2v4h-5v-4h-1z',
 grid:'M1 1h6v6H1zm8 0h6v6H9zm0 8h6v6H9zM1 9h6v6H1z',
 pen:'M12 0h2v1h1v1h1v2L5 15H1v-4zM3 11v2h2V12z',
 crown:'M0 3l5 4 3-6 3 6 5-4-2 9H2zM2 13h12v2H2z',
 target:'M5 0h6v2h3v3h2v6h-2v3h-3v2H5v-2H2v-3H0V5h2V2h3zM5 3v2H3v6h2v2h6v-2h2V5h-2V3zM6 6h4v4H6z',
 menu:'M1 2h14v2H1zm0 5h14v2H1zm0 5h14v2H1z',
 energy:'M8 0h6L9 6h5L4 16l2-7H2z'
};
const icon=(k,n=20)=>`<svg aria-hidden="true" class="ico i-${k}" width="${n}" height="${n}" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path fill-rule="evenodd" d="${paths[k]||paths.spark}"/></svg>`;
const logo=`<svg class="logo" aria-hidden="true" viewBox="0 0 35 36" shape-rendering="crispEdges"><path fill="#ffdc74" d="M16 0h3v4h2v3h2v3h3v3H9v-3h3V7h2V4h2zM11 14h13v3H11zM13 17h9v12h-9zM4 21h5v8H4zm22-3h5v11h-5z"/><path fill="#4d3267" d="M16 19h3v5h-3z"/><path fill="#6ce7e2" d="M0 30h35v2H0zm5 4h24v2H5z"/></svg>`;
function pixPortrait(i,n=48){return `<span class="face" style="--sz:${n}px;background-position:${i%4*100/3}% ${Math.floor(i/4)*50}%"></span>`}
function panorama(i){return `<div class="scene"><div style="background-position:${i%2*100}% ${Math.floor(i/2)*50}%"></div></div>`}

