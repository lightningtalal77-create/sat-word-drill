const fs=require('fs');
const h=fs.readFileSync('app.html','utf8');
const head='<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<style>body{margin:0}[hidden]{display:none!important}</style>\n';
// move first <meta charset> duplicate out: app.html starts with meta charset + title + styles etc
const body=h.replace(/^<meta charset="utf-8">\n/,'');
const i=body.indexOf('<div class="wrap" id="app">');
const out=head+body.slice(0,i)+'</head>\n<body>\n'+body.slice(i)+'\n</body>\n</html>\n';
fs.writeFileSync('netlify-site/index.html',out);
console.log(out.length);
