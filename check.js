const fs = require('fs');
let t = fs.readFileSync('index.js','utf8');
if (t.indexOf('MEU NUMERO BOT') === -1) {
  t = t.split("const botNumber =").join("console.log('MEU NUMERO BOT:', client.user.id);\nconst botNumber =");
  fs.writeFileSync('index.js', t);
  console.log('pronto');
} else {
  console.log('ja tem');
}
