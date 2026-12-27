const fs=require('fs');const B=String.fromCharCode(92);
let L=fs.readFileSync('app.src.html','utf8').split('\n');
const i=L.findIndex(l=>l.startsWith('const exBlank'));
L[i]="const exBlank = s => esc(s).replace(/"+B+"b([Aa])n? (?="+B+"*)/g, '$1(n) ').replace(/"+B+"*(.+?)"+B+"*/g, '<span class=\"blank\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>');";
fs.writeFileSync('app.src.html',L.join('\n'));console.log(L[i]);
