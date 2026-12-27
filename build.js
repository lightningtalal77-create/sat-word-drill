const fs=require('fs');
const w=fs.readFileSync('words.txt','utf8').replace(/\r/g,'').trim();
if(w.includes('`')||w.includes('${')) throw new Error('bad chars');
const bad=w.split('\n').filter(l=>!/\*.+?\*/.test(l)); if(bad.length) throw new Error('no star: '+bad.join('\n'));
const names=w.split('\n').map(l=>l.split('|')[0]); const dup=names.filter((n,i)=>names.indexOf(n)!==i); if(dup.length) throw new Error('dup '+dup);
let h=fs.readFileSync('app.src.html','utf8').replace('__WORDS__',()=>w);
fs.writeFileSync('app.html',h);
console.log('words',names.length,'bytes',h.length);
// syntax check script
const m=h.match(/<script>([\s\S]*)<\/script>/)[1]; new Function(m); console.log('syntax ok');
fs.writeFileSync('test.html','<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<style>body{margin:0}</style>\n'+h);
