const fs = require('fs');
let t = fs.readFileSync('index.js','utf8');
t = t.split('558481625194').join('258846360319');
t = t.split('const isCreator = ownerNumber.includes(sender);').join('const isCreator = isDono;');
if (t.indexOf('DEBUG SENDER') === -1) {
  t = t.split('const { donoJid, donoLid }').join("console.log('DEBUG SENDER:', sender, '| SENDER2:', sender2);\nconst { donoJid, donoLid }");
}
fs.writeFileSync('index.js', t);
console.log('pronto');
