// Lucianz é o dono dessa porra, vem roubar essa porraaaaaaaa!!!!!
//ta ligado nessa porra


const frases = require('../bot/json/kuromi/frases.json')
function random(arr) {
return arr[Math.floor(Math.random() * arr.length)]}
function getFrase(estilo = 'auto') {
if (estilo === 'auto') {
const tipos = Object.keys(frases)
const tipoEscolhido = random(tipos)
return random(frases[tipoEscolhido])}
if (frases[estilo]) {
return random(frases[estilo])}
return random(frases.fofa)}

module.exports = { getFrase }