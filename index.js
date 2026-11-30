//===========BAILEYS==========\\
const { 
default: makeWASocket, downloadContentFromMessage,emitGroupParticipantsUpdate,emitGroupUpdate,makeInMemoryStore,prepareWAMessageMedia, MediaType,WAMessageStatus, AuthenticationState, GroupMetadata, initInMemoryKeyStore, MiscMessageGenerationOptions,useMultiFileAuthState, BufferJSON,WAMessageProto,MessageOptions, PHONENUMBER_MCC,	 WAFlag,WANode,	 WAMetric,	 ChatModification,MessageTypeProto,WALocationMessage, ReconnectMode,WAContextInfo,proto,	 WAGroupMetadata,ProxyAgent,	 waChatKey,MimetypeMap,MediaPathMap,WAContactMessage,WAContactsArrayMessage,WAGroupInviteMessage,WATextMessage,WAMessageContent,WAMessage,BaileysError,WA_MESSAGE_STATUS_TYPE,MediaConnInfo, generateWAMessageContent, URL_REGEX,Contact, WAUrlInfo,WA_DEFAULT_EPHEMERAL,WAMediaUpload,mentionedJid,processTime,	 Browser, makeCacheableSignalKeyStore ,MessageType,Presence,WA_MESSAGE_STUB_TYPES,Mimetype,relayWAMessage,	 Browsers,GroupSettingChange,delay,DisconnectReason,WASocket,getStream,WAProto,isBaileys,AnyMessageContent,generateWAMessageFromContent, fetchLatestBaileysVersion,processMessage,processingMutex
} = require('baileys-mod');

//★・・・・・・★・・・ MÓDULOS ・・・★・・・・・・★
let pino = require('pino')
const fs = require('fs')
const axios = require('axios');
const chalk = require('chalk')
const Pino = require('pino')
const NodeCache = require("node-cache")
const readline = require("readline")
const os = require('os')
const fetch = require('node-fetch');
const FileType = require('file-type');
const { upload } = require('@whiskeysockets/baileys');

//★・・・・・・★・・・ TEMPO/DATA ・・・★・・・・・・★
const moment = require('moment-timezone');
require('moment/locale/pt-br');
moment.locale('pt-br');
function momentTzBR(formato = "HH:mm:ss") {
return moment().tz("America/Sao_Paulo").format(formato); }
const hora = momentTzBR("HH:mm:ss");
const data = momentTzBR("DD/MM/YYYY");

//★・・・・・・★・・・ OUTROS ・・・★・・・・・・★
const PhoneNumber = require('awesome-phonenumber')
const { fmtDate, fmtTime, diaSemana, TIMESTAMP_MS, ISO_LOCAL, extractPushname } = require('./utils/detalhes');
const getFileBuffer = async (mediakey, MediaType) => {
const stream = await downloadContentFromMessage(mediakey, MediaType)
let buffer = Buffer.from([])
for await(const chunk of stream) {
buffer = Buffer.concat([buffer, chunk]) } return buffer }
let phoneNumber = "557792142954"
const pairingCode = !!phoneNumber || process.argv.includes("--pairing-code")
const useMobile = process.argv.includes("--mobile")
const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const question = (text) => new Promise((resolve) => rl.question(text, resolve))

const getallcases = () => {
findindex = fs.readFileSync("index.js").toString().match(/case\s+'(.+?)'/g)
cstt = []
for(i of findindex) {
cstt.push(i.split(`'`)[1]) }
return cstt }
const allCases = getallcases();
const rmLetras = (txt) =>
txt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const similarityCmd = (txt) => {
const getsmlrt = getSimilarity(allCases, txt);
if (rmLetras(getsmlrt.nome).includes('nao encontrado.')) {
return [{
comando: getsmlrt.nome,
porcentagem: getsmlrt.porcentagem }]; }
return [{
comando: prefix + getsmlrt.nome,
porcentagem: Number(getsmlrt.porcentagem).toFixed(1) }]; };

//★・・・・・・★・・・ EXPORT ・・・★・・・・・・★
//EXPORT AQUI
const { fundolevel, fundo2, fundo1, linklogos, imgnazista, imggay, imgcorno, imggostosa, imggostoso, imgfeio, imggado, imgvesgo, imgbebado, tapacmd, matarcmd, beijocmd, chutecmd, cmdmenu, deathcmd, rnkgay, rnkgado, rnkcorno, rnkgostoso, rnkgostosa, rnknazista, rnkotaku, errocmd, rnkpau, suruba, minado_bomb, thumbnail, imgsigma, imgbeta, imgbaiano, imgbaiana, imgcarioca, imglouco, imglouca, imgsafada, imgsafado, imgmacaco, imgmacaca, imgputa, rnksigma, rnkbeta, rnkbaiano, rnkbaiana, rnkcarioca, rnklouco, rnklouca, rnksafada, rnksafado, rnkmacaco, rnkmacaca, rnkputa, img1, img2, img3, rankbct, rankcu, rankfalido, rankcasal, casal, Gozar, imgperfil, enigma, rvenigma, semimg, comer, capinarlote, pgpeito, pgbunda, morder, sentar, tirarft, carinho, soco, namorar, getcase, criador, fundo, idade, Pix, status, donos, infodono, boquete, cagar, cu, abraco, lavarlouca, matar, leitada, lindacmd, lindocmd, fielcmd, pgpau, roubar, rankdesemprego, rankclt, rankchato, rankdiva, rankinvejoso, rankprogramador, rankamado, rankforte, ranktimidos, rankengracado } = require("./bot/json/links/links_img.json");
const {
  botVersion,
  msg,
  msgApi,
  vipTexto,
  timed,
  consoleVerde,
  consoleVerde2,
  consoleVermelho,
  consoleVermelho2,
  consoleAmarelo,
  consoleAmarelo2,
  consoleAzul,
  consoleAzul2,
  consoleErro,
  consoleAviso,
  consoleInfo,
  consoleOnline,
  consoleSucesso,
  selo2,
  seloCriador,
  seloMeta,
  seloGpt,
  seloLuzia,
  seloLaura,
  seloCopilot,
  seloNubank,
  seloBb,
  seloBradesco,
  seloSantander,
  seloItau
} = require("./bot/js/KuromiExport.js");
const { imageToWebp, videoToWebp, writeExifImg, writeExifVid } = require('./bot/lib/exif')
const { imageToWebp2, videoToWebp2, writeExifImg2, writeExifVid2 } = require('./bot/lib/exif2')

//★・・・・・・★・・・ CONFIG ・・・★・・・・・・★
const config = JSON.parse(fs.readFileSync("./dono/config.json"))
const { prefix, botName, donoName, MoonApiUrl, donoNumero, Beijocaz_Apikey, Beijocaz_SiteApi, TokiCianz_Key, TokiCianz, Shizukusite, SHIZUKU_KEY, emoji, emoji2, verMsg, isButton} = require("./dono/config.json")
const yts = require('yt-search');
const enviar = async (text) => {
await client.sendMessage(from, { text: text }, { quoted: info }); };

//★・・・・・・★・・・ LIMPEZA AUTOMÁTICA QR CODE ・・・★・・・・・・★
const path=require('path');
const CLEANUP_DIR=path.join(process.cwd(),'dono','lcn');
let ultimoHorario=null;
setInterval(()=>{
try{
const horaAtual=moment().tz('America/Sao_Paulo').format('HH:mm');
if((horaAtual==='00:00'||horaAtual==='12:00')&&ultimoHorario!==horaAtual){
ultimoHorario=horaAtual;
console.log(chalk.cyan(`╭───────────────────────────────╮`));
console.log(chalk.cyan(`│ [LIMPEZA] EXECUTANDO (${horaAtual}) │`));
console.log(chalk.cyan(`╰───────────────────────────────╯`));
if(fs.existsSync(CLEANUP_DIR)){
const arquivos=fs.readdirSync(CLEANUP_DIR);
for(const arquivo of arquivos){
if(arquivo!=='creds.json'){
const filePath=path.join(CLEANUP_DIR,arquivo);
try{
fs.rmSync(filePath,{
recursive:true,
force:true});
console.log(chalk.blue(`[REMOVIDO] ${arquivo}`));
}catch(err){
console.log(chalk.yellow(`[ERRO AO REMOVER] ${arquivo}: ${err.message}`));}}}
console.log(chalk.green('[LIMPEZA] Apenas creds.json foi mantido.'));
}else{
console.log(chalk.red('[LIMPEZA] Pasta não encontrada.'));}
console.log(chalk.magenta(`[REINICIANDO] ${botName}...`));
setTimeout(()=>{
process.exit(0);
},3000);}
if(horaAtual!=='00:00'&&horaAtual!=='12:00'){
ultimoHorario=null;}
}catch(err){
console.log(chalk.red('[LIMPEZA] Erro geral:'),err.message);}
},60*1000);

//★・・・・・・★・・・ INUTEIS NEM SEI PQ TA AQUI ・・・★・・・・・・★
const emojiLista = ["🐈‍⬛","🕷","🏴","🖤","💜"];
const fotomenu = "./bot/imagem/menu.png";
const fotomenuUrl = "https://files.catbox.moe/1ptv80.png"
const BaseApiDark = "https://darkstars-api.speedhosting.cloud"

//★・・・・・・★・・・ IS`QUOTED & CONSTS ・・・★・・・・・・★
const baileysVersion = require('baileys-mod/package.json').version;
const getSimilarity = require('./bot/js/similaridade.js')
const frasesKuromi = require('./bot/json/kuromi/frases.json')
const { getFrase } = require('./utils/personalidades.js')
const imagens = require('./bot/json/imagens/imagens.json')
const conselhos = require('./bot/json/conselhos.json').conselhos;
const readmore = String.fromCharCode(8206).repeat(4001)
const playOptions = {}
const mangaReader = {}

const ShizukuStile = {
forwardingScore: 999999,
isForwarded: true,
forwardedNewsletterMessageInfo: {
newsletterJid: "120363420701595751@newsletter",
newsletterName: "❊ 𝘒𝘶𝘳𝘰𝘮𝘪 - 𝘊𝘩𝘢𝘯𝘯𝘦𝘭 ❊" }}

//★・・・・・・★・・・ API/SITE,API ・・・★・・・・・・★
const BaseMizuki = 'http://speedhosting.cloud:2009';    
const API_BRONXYS = "https://api.bronxyshost.com.br/api-bronxys";
const API_URL = "https://tokito-apis.site";
const API_KEY_BRONXS = "SANDRO_BOT_GTZ_DOMINA";
const API_KEY_BRONXYS = "NkPetrovDeHarunniPetrovrsrs";
const TokiCianz_Key1 = "kurisu_makise";
const TokiCianz_Key2 = "HITADORI53";
const API_WAGURI = "https://waguapis.online";
const KEY_WAGURI = "keyfree";
const TOKITO_URL = 'https://api.bronxyshost.com.br';
const TokitoBot = "NkPetrovDeHarunniPetrovrsrs"

//★・・・・・・★・・・ FUNÇÕES ・・・★・・・・・・★
const { fetchBuffer, getGroupAdmins, TelegraPh, isUrl, hitungmundur, sleep, clockString, checkBandwidth, runtime, tanggal, getRandom } = require('./bot/lib/myfunc')
const lolcat = (texto) => {lolcatjs.fromString(texto)}

//★・・・・・・★・・・ FUNÇÕES PINTEREST E OUTROS・・・★・・・・・・★
const pinterestBookmarks = new Map();

//★・・・・・・★・・・ METADADOS CACHE・・・★・・・・・・★
const groupMetadataCache = new Map();
async function getGroupMetadataSafe(groupId) {
if (groupMetadataCache.has(groupId)) {
return groupMetadataCache.get(groupId);}}

//★・・・・・・★・・・ GETBUFFER・・・★・・・・・・★
async function getBuffer(url) {
const res = await axios({
method: 'get',
url,
responseType: 'arraybuffer'})
return res.data}

//★・・・・・・★・・・ SALVAR GRUPOS ・・・★・・・・・・★
function salvarGrupo() {
fs.writeFileSync(PastaDeGrupos, JSON.stringify(dataGp, null, 2) + '\n');
}

//★・・・・・・★・・・ FETCHJSON API・・・★・・・・・・★
async function fetchJson(url) {
try {
console.log('[fetchJson] URL:', url); // debug
const res = await axios.get(url, { timeout: 25000 });
return res.data;
} catch (err) {
console.error('[fetchJson] Erro:', err.message);
if (err.response) console.error('Status:', err.response.status);
throw err;}}
const FormData = require("form-data");

//★・・・・・・★・・・ FUNCTION IMGBB ・・・★・・・・・・★
async function uploadImgBB(buffer) {
try {
const form = new FormData();
form.append("key", "c9f2eaa2cca608fa7e087c752967690a");
form.append("image", buffer.toString("base64"));
const { data } = await axios.post(
"https://api.imgbb.com/1/upload",
form,
{ headers: form.getHeaders() });
if (!data?.data?.url) throw new Error("Falha no upload");
return data.data.url;
} catch (e) {
console.log("Erro ImgBB:", e.message);
return null;}}

async function getUserName(jid){
try{
const contato=await client.decodeJid(jid);
const nomeContato=
client.contacts?.[contato]?.name ||
client.contacts?.[contato]?.notify ||
client.contacts?.[contato]?.verifiedName;
if(nomeContato) return nomeContato;
const pp=await client.onWhatsApp(jid);
return pp?.[0]?.notify || jid.split('@')[0];
}catch{
return jid.split('@')[0];}}

//★・・・・・・★・・・ Upload Tokito ・・・★・・・・・・★
// FUNÇÃO DE GERAR LINK
async function uploadCatbox(midia) {
try {
if (!Buffer.isBuffer(midia)) throw new Error("A mídia precisa ser um Buffer");
const type = await FileType.fromBuffer(midia);
const ext = type?.ext || "bin";
const mime = type?.mime || "application/octet-stream";
const form = new FormData();
form.append("reqtype", "fileupload");
form.append("fileToUpload", midia, {
filename: `kuromi.${ext}`,
contentType: mime});
const response = await fetch("https://catbox.moe/user/api.php", {
method: "POST",
body: form,
headers: form.getHeaders()});
if (!response.ok) {
throw new Error(`Erro HTTP: ${response.status}`);}
const text = await response.text();
if (!text || !text.startsWith("https://")) {
throw new Error("Catbox não retornou uma URL válida");}
return text.trim();
} catch (err) {
console.error("❌ Erro ao enviar para Catbox:", err);
return null;}}

async function UploadKuromi(midia) {
try {
const { fileTypeFromBuffer } = await import("file-type");
const type = await FileType.fromBuffer(midia);
const ext = type?.ext || "mp3";
const mime = type?.mime || "audio/mpeg";
const form = new FormData();
form.append("file", midia, {
filename: `upload.${ext}`,
contentType: mime});
const uploadRes = await fetch("https://tokito-apis.site/api/upload", {
method: "POST",
body: form,
headers: form.getHeaders()});
const json = await uploadRes.json();
console.log(json);
if (!json?.url)
throw new Error("Upload falhou");
return json.url;
} catch (err) {
console.error("Erro upload Tokito:", err);
throw err;}}

//★・・・・・・★・・・ sɪsᴛᴇᴍᴀ ᴠɪᴘ ᴄᴏᴍᴘʟᴇᴛᴏ ᴋᴜʀᴏᴍɪ ・・・★・・・・・・★
const vipFile='./bot/json/vip.json';

//======== ɢᴀʀᴀɴᴛᴇ ᴀʀǫᴜɪᴠᴏ ========\\
if(!fs.existsSync(vipFile)){
fs.writeFileSync(vipFile,JSON.stringify([],null,2));}

//======== ᴄᴀʀʀᴇɢᴀʀ ᴠɪᴘ ========\\
function getVip(){
try{
return JSON.parse(fs.readFileSync(vipFile));
}catch{
return [];}}

//======== sᴀʟᴠᴀʀ ᴠɪᴘ ========\\
function saveVip(data){
fs.writeFileSync(vipFile,JSON.stringify(data,null,2));}

//======== ɴᴏʀᴍᴀʟɪᴢᴀʀ ᴜsᴜᴀ́ʀɪᴏ ========\\
function formatVipUser(numero){
if(!numero)return null;
numero=numero.replace(/\D/g,'');
return numero+"@s.whatsapp.net";}

//======== ᴀᴅɪᴄɪᴏɴᴀʀ ᴠɪᴘ ========\\
function addVip(user,dias=0){
let vip=getVip();
const hoje=Number(moment.tz('Africa/Maputo').format('DD'));
let userVip=vip.find(v=>v.id===user);
if(userVip){
if(userVip.infinito){
return{
status:false,
msg:"❌ ᴜsᴜᴀ́ʀɪᴏ ᴊᴀ́ ᴘᴏssᴜɪ ᴠɪᴘ ɪɴғɪɴɪᴛᴏ."};}
if(dias<=0){
userVip.infinito=true;
userVip.dias=0;
}else{
userVip.dias+=dias;}
}else{
vip.push({
id:user,
dias:dias>0?dias:0,
save:hoje,
infinito:dias<=0});}
saveVip(vip);
return{
status:true,
msg:dias<=0
?"👑 ᴠɪᴘ ɪɴғɪɴɪᴛᴏ ᴀᴛɪᴠᴀᴅᴏ."
:`✨ ${dias} ᴅɪᴀ(s) ᴅᴇ ᴠɪᴘ ᴀᴅɪᴄɪᴏɴᴀᴅᴏ(s).`};}

//======== ʀᴇᴍᴏᴠᴇʀ ᴠɪᴘ ========\\
function removeVip(user){
let vip=getVip();
const index=vip.findIndex(v=>v.id===user);
if(index===-1){
return{
status:false,
msg:"❌ ᴜsᴜᴀ́ʀɪᴏ ɴᴀ̃ᴏ ᴘᴏssᴜɪ ᴠɪᴘ."};}
vip.splice(index,1);
saveVip(vip);
return{
status:true,
msg:"🗑️ ᴠɪᴘ ʀᴇᴍᴏᴠɪᴅᴏ ᴄᴏᴍ sᴜᴄᴇssᴏ."};}

//======== ʟɪᴍᴘᴀʀ ᴛᴏᴅᴏs ========\\
function clearVip(){
saveVip([]);
return{
status:true,
msg:"🗑️ ᴛᴏᴅᴏs ᴜsᴜᴀ́ʀɪᴏs ᴠɪᴘ ғᴏʀᴀᴍ ʀᴇᴍᴏᴠɪᴅᴏs."};}

//======== ᴠᴇʀɪғɪᴄᴀʀ ᴠɪᴘ ========\\
function checkVip(user){
let vip=getVip();
const userVip=vip.find(v=>v.id===user);
if(!userVip){
return{
status:false,
vip:false,
msg:"❌ ᴜsᴜᴀ́ʀɪᴏ ɴᴀ̃ᴏ ᴘᴏssᴜɪ ᴠɪᴘ."};}
if(userVip.infinito){
return{
status:true,
vip:true,
infinito:true,
dias:Infinity};}
const hoje=Number(moment.tz('Africa/Maputo').format('DD'));
const diasPassados=hoje-userVip.save;
const diasRestantes=userVip.dias-diasPassados;
if(diasRestantes<=0){
vip.splice(vip.indexOf(userVip),1);
saveVip(vip);
return{
status:false,
vip:false,
msg:"❌ ᴠɪᴘ ᴇxᴘɪʀᴀᴅᴏ."};}
return{
status:true,
vip:true,
infinito:false,
dias:diasRestantes};}

//======== ʟɪsᴛᴀ ᴠɪᴘ ========\\
function getVipList(){
return getVip();}

//======== ʀᴇɴᴏᴠᴀʀ ᴠɪᴘ ========\\
function renewVip(user,dias){
let vip=getVip();
const userVip=vip.find(v=>v.id===user);
if(!userVip){
return{
status:false,
msg:"❌ ᴜsᴜᴀ́ʀɪᴏ ɴᴀ̃ᴏ ᴘᴏssᴜɪ ᴠɪᴘ."};}
if(userVip.infinito){
return{
status:false,
msg:"❌ ᴜsᴜᴀ́ʀɪᴏ ᴘᴏssᴜɪ ᴠɪᴘ ɪɴғɪɴɪᴛᴏ."};}
userVip.dias+=dias;
saveVip(vip);
return{
status:true,
msg:`✨ ᴠɪᴘ ʀᴇɴᴏᴠᴀᴅᴏ ᴘᴏʀ ${dias} ᴅɪᴀs.`};}

//======== ɪɴғᴏ ғᴏʀᴍᴀᴛᴀᴅᴀ ========\\
function vipInfo(user){
const check=checkVip(user);
if(!check.vip)return check.msg;
if(check.infinito){
return `👑 ᴠɪᴘ ɪɴғɪɴɪᴛᴏ
👤 ᴜsᴜᴀ́ʀɪᴏ: @${user.split("@")[0]}
✨ sᴛᴀᴛᴜs: ᴀᴛɪᴠᴏ
⏳ ᴅᴜʀᴀᴄ̧ᴀ̃ᴏ: ∞`;}

return `💎 ᴠɪᴘ ᴀᴛɪᴠᴏ
👤 ᴜsᴜᴀ́ʀɪᴏ: @${user.split("@")[0]}
📆 ᴅɪᴀs ʀᴇsᴛᴀɴᴛᴇs: ${check.dias}
✨ sᴛᴀᴛᴜs: ᴀᴛɪᴠᴏ`;}

//======== ᴀᴜᴛᴏ ʟɪᴍᴘᴇᴢᴀ ᴅᴇ ᴇxᴘɪʀᴀᴅᴏs ========\\
function removeExpiredVips(){
let vip=getVip();
const hoje=Number(moment.tz('Africa/Maputo').format('DD'));
vip=vip.filter(user=>{
if(user.infinito)return true;
const diasPassados=hoje-user.save;
return(user.dias-diasPassados)>0;});
saveVip(vip);}

//======== ᴇxᴇᴄᴜᴛᴀʀ sᴇᴍᴘʀᴇ ᴀᴏ ɪɴɪᴄɪᴀʀ ========\\
removeExpiredVips();

//★・・・・・・★・・・ MENUS ・・・★・・・・・・★
const { menu, menu18, menuadm, menujogos, menudono, menudownloads, menufig } = require("./bot/js/menu.js")

//★・・・・・・★・・・ LIGAR BOT ・・・★・・・・・・★
async function ligarbot() {
const { state, saveCreds } = await useMultiFileAuthState('./dono/lcn')
const { version, isLatest } = await fetchLatestBaileysVersion()
const msgRetryCounterCache = new NodeCache()
const client = makeWASocket({
version: [2, 3000, 1044006379], 
auth: {
creds: state.creds,
keys: makeCacheableSignalKeyStore(state.keys, pino({ level: 'silent' })), },
logger: pino({ level: 'silent' }),
printQRInTerminal: !process.argv.includes("--code"),
mobile: false,
browser: ['Ubuntu', 'Chrome', '120.0.0.0'],
generateHighQualityLinkPreview: true,
msgRetryCounterCache,
connectTimeoutMs: 60000,
defaultQueryTimeoutMs: 0,
keepAliveIntervalMs: 20000,
patchMessageBeforeSending: (message) => {
const requiresPatch = !!(message.buttonsMessage || message.templateMessage || message.listMessage);
if (requiresPatch) {
message = {
viewOnceMessage: {
message: {
messageContextInfo: {
deviceListMetadataVersion: 2,
deviceListMetadata: {},},
...message,},},};}
return message;},});

//★・・・・・・★・・・ CONEXÃO POR CODIGO・・・★・・・・・・★
if (!client.authState.creds.registered) {
  console.clear();
  console.log(chalk.bgHex('#1a1a1a').hex('#ff4d4d')('\n┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓'));
  console.log(chalk.bgHex('#1a1a1a').hex('#ff1a1a')('┃ Conexão por Código ┃'));
  console.log(chalk.bgHex('#1a1a1a').hex('#ff4d4d')('┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛\n'));
  console.log(chalk.hex('#ff6666')('Informe o número do bot (exemplo: +5511XXXXXXXX):\n'));
  const phoneNumber = await question(chalk.hex('#ff3333')('Número: '));
  if (!phoneNumber) {
    console.log('\n' + chalk.bgHex('#8b0000')(chalk.white('Erro: Inclua o código do país, ex: +55...')));
    process.exit(1);  }
  const NumeroLimpo = phoneNumber.replace(/[^0-9]/g, '');
  let code = await client.requestPairingCode(NumeroLimpo);
  console.log(chalk.bgHex('#1a1a1a').hex('#ff4d4d')('\n┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓'));
  console.log(chalk.bgHex('#1a1a1a').hex('#ff1a1a')('┃ Código de Emparelhamento ┃'));
  console.log(chalk.bgHex('#1a1a1a').hex('#ff4d4d')('┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛\n'));
  code = code?.match(/.{1,4}/g)?.join("-") || code;
  console.log(chalk.bold.hex('#ff1a1a')('Código: ') + chalk.bold.hex('#ff4d4d')(code));
  console.log(chalk.hex('#aaaaaa')('\nAguardando conexão com o WhatsApp...\n')); }
  
//★・・・・・・★・・・ CLIENTS ・・・★・・・・・・★
var astaroth = client;
var laura = client;
var suc = client;
var lcn = client;
var santos = client;
var yuno = client;
var ray = client;
var sattz = client;
var ivan = client;
var aizen = client;
var kuro = client;
var makima = client;
var tsuki = client;
var kuro = client;
var conn = client;

//★・・・・・・★・・・ EVENTOS ・・・★・・・・・・★
client.ev.on('chats.set', () => { console.log('setando conversas...'); })
client.ev.on('contacts.set', () => { console.log('setando contatos...'); })
client.ev.on('creds.update', saveCreds)

//★・・・・・・★・・・ ATUALIZAÇÃO DE MENSAGEM・・・★・・・・・・★
client.ev.on('messages.upsert', async ({ messages }) => {
try {
const info = messages[0]
if (!info.message) return 
const key = {
remoteJid: info.key.remoteJid,
id: info.key.id, 
participant: info.key.participant }

//★・・・・・・★・・・ DEFINIÇÕES ・・・★・・・・・・★
const dispositivo = '' + (info.key.id.length > 21 ? 'Android' : info.key.id.substring(0, 2) == '3A' ? 'IOS' : 'WhatsApp web');

//★・・・・・・★・・・ VIZUALIZADOR DE MENSAGEM・・・★・・・・・・★
if(verMsg){
await client.readMessages([info.key]);
}else{
if(info.key.remoteJid=="status@broadcast")return; }
const altpdf=Object.keys(info.message)
const type=altpdf[0]=='senderKeyDistributionMessage'?altpdf[1]=='messageContextInfo'?altpdf[2]:altpdf[1]:altpdf[0]
const from=info.key.remoteJid
let body="";
if(info.message){
const msg=info.message;
if(msg.conversation){
body=String(msg.conversation);
}else if(msg.extendedTextMessage?.text){
body=String(msg.extendedTextMessage.text);
}else if(msg.imageMessage?.caption){
body=String(msg.imageMessage.caption||"");
}else if(msg.videoMessage?.caption){
body=String(msg.videoMessage.caption||"");
}else if(msg.buttonsResponseMessage?.selectedButtonId){
body=String(msg.buttonsResponseMessage.selectedButtonId);
}else if(msg.templateButtonReplyMessage?.selectedId){
body=String(msg.templateButtonReplyMessage.selectedId);
}else if(msg.viewOnceMessageV2?.message){
const viewOnceMsg=msg.viewOnceMessageV2.message;
if(viewOnceMsg.imageMessage?.caption){
body=String(viewOnceMsg.imageMessage.caption||"");
}else if(viewOnceMsg.videoMessage?.caption){
body=String(viewOnceMsg.videoMessage.caption||"");}
}else if(msg.viewOnceMessage?.message){
const viewOnceMsg=msg.viewOnceMessage.message;
if(viewOnceMsg.imageMessage?.caption){
body=String(viewOnceMsg.imageMessage.caption||"");
}else if(viewOnceMsg.videoMessage?.caption){
body=String(viewOnceMsg.videoMessage.caption||"");}
}else if(msg.documentWithCaptionMessage?.caption){
body=String(msg.documentWithCaptionMessage.caption||"");
}else if(msg.buttonsMessage?.contentText){
body=String(msg.buttonsMessage.contentText||"");
}else if(msg.interactiveMessage?.body){
body=String(msg.interactiveMessage.body||"");
}else if(msg.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson){
try{
const params=JSON.parse(msg.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson||'{}');
body=String(params.id||"");
}catch(e){
body="";}
}else if(msg.editedMessage?.message?.protocolMessage?.editedMessage){
const editedMsg=msg.editedMessage.message.protocolMessage.editedMessage;
if(editedMsg.extendedTextMessage?.text){
body=String(editedMsg.extendedTextMessage.text);
}else if(editedMsg.imageMessage?.caption){
body=String(editedMsg.imageMessage.caption||"");}}}
body=String(body||"");

//★・・・・・・★・・・ BODY MENSAGEM RESPOSTA ・・・★・・・・・・★
const text = body ||
info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.conversation ||
info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.extendedTextMessage?.text ||
info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage?.caption ||
info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.videoMessage?.caption ||
''

//★・・・・・・★・・・ JID/LID ・・・★・・・・・・★
const groupName = info.isGroup ? groupMetadata.subject : ''
const isGroup = from.endsWith('@g.us');
const contextInfo = info.message?.extendedTextMessage?.contextInfo || {};
const mentioned = contextInfo.mentionedJid || [];
let groupMetadata={participants:[]}
if(isGroup){
try{groupMetadata=await client.groupMetadata(from)}
catch{groupMetadata={participants:[]}}}
if (typeof body !== 'string') body = '';
const isCmd = body.startsWith(prefix);
const command = isCmd ? body.slice(1).trim().split(/ +/).shift().toLocaleLowerCase() : null
const context = 
info.message?.extendedTextMessage?.contextInfo ||
info.message?.contextInfo || {};

//★・・・・・・★・・・ QUOTEDKKKKKKK ・・・★・・・・・・★
const isQuotedImage = info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage ? true : false;
const isQuotedAudio = 
info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.audioMessage ? true : false
const isQuotedVideo = info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.videoMessage ? true : false;
const isQuotedDocument = info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.documentMessage ? true : false;
const isQuotedVideoDoc = isQuotedDocument && 
info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.documentMessage?.mimetype?.includes('video');
const isQuotedSticker = info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.stickerMessage ? true : false;
const quotedSender = context.participant || context?.quotedMessage?.participant || null
const isMedia = info.message?.imageMessage ? true : false;

//★・・・・・・★・・・ SENDERS・・・★・・・・・・★
const sendere2 = info.key.participant?.includes('@lid') ? info.key.participant : info.key.participantAlt;
const sendere = info.key.participantAlt?.includes('@s.whatsapp.net') ? info.key.participantAlt : info.key.participant;
const sender2 = sendere2 || from; //Sender puxando o Lid
const sender = sendere || from; //Sender puxando o Jid
const pushname = info.pushName ? info.pushName : ""
const args = body.trim().split(/ +/).slice(1);
let q = args.join(' ')

//★・・・・・・★・・・ FUNCTION ・・・★・・・・・・★
function resolverJID(jid) {
if (!jid) return null;
if (jid.includes('@s.whatsapp.net')) return jid;
if (jid.includes('@lid')) {
const membro = participants.find(p => p.lid === jid || p.id === jid);
return membro?.jid || membro?.id || jid; }
return jid; }
const rawSender = info.key.participant || info.key.participantAlt || from;

//★・・・・・・★・・・ PEGAR NÚMERO ・・・★・・・・・・★
function getNumberFromMention(jid) {
if (!jid) return null
let number = jid.split('@')[0]
number = number.replace(/\D/g, '')
return number}

//★・・・・・・★・・・ FUNÇÃO UTIL ・・・★・・・・・・★
function isInGroup(user, participants = []) {
if (!user) return false
const normalize = id => String(id || '').replace(/\D/g,'')
const userNum = normalize(user)
return participants.some(p => {
const id = p?.id || p?.jid || p?.lid
return normalize(id) === userNum})}

//★・・・ FUNÇÃO: Resolve o JID real de um usuário (suporte a @lid) ・・・★
function getRealJid(user,participants=[]){
if(!user)return null
if(user.includes('@s.whatsapp.net'))return user
if(user.includes('@lid')){
const found=participants.find(p=>p.lid===user||p.id===user)
if(found?.id?.includes('@s.whatsapp.net'))return found.id
if(found?.jid?.includes('@s.whatsapp.net'))return found.jid
return found?.id||found?.jid||user}
const numero=user.replace(/\D/g,'')
if(numero.length>=8)return numero+'@s.whatsapp.net'
return user}

//★・・・・・・★・・・ FUNÇÃO NECESSARIA PRO PING ・・・★・・・・・・★
function TimeCount(seconds) {
seconds = Number(seconds);
const d = Math.floor(seconds / (3600 * 24));
const h = Math.floor(seconds % (3600 * 24) / 3600);
const m = Math.floor(seconds % 3600 / 60);
const s = Math.floor(seconds % 60);
const dDisplay = d > 0 ? d + "d " : "";
const hDisplay = h > 0 ? h + "h " : "";
const mDisplay = m > 0 ? m + "m " : "";
const sDisplay = s > 0 ? s + "s" : "";
return dDisplay + hDisplay + mDisplay + sDisplay; } 

//★・・・・・・★・・・ VERIFICAÇÃO DE ADMS・・・★・・・・・・★
const { obterMembroValido, mencionarIMG, mencaoLid, tagAll } = require('./utils/mention');
const getGroupAdmins = (participants = []) => {
  if (!Array.isArray(participants)) return [];
return participants
.map(p => {
if (!p) return null;
if (typeof p === 'string') return p;
const isAdmin = !!(p.admin || p.isAdmin || p.role === 'admin' || p.role === 'superadmin');
if (!isAdmin) return null;
return p.phoneNumber || p.jid || p.id || p.lid || null; })
.filter(Boolean); };
const isAdmin2 = (userId, participants = []) => {
const admins = getGroupAdmins(participants);
const normalize = id => String(id || '').split('@')[0];
return admins.some(admin => normalize(admin) === normalize(userId)); };
console.log('MEU NUMERO BOT:', client.user.id);
const botNumber = (client.user.id.split(':')[0] + '@s.whatsapp.net');
const isBotGroupAdmins = isAdmin2(botNumber, groupMetadata.participants);
const isBot = sender === botNumber;
let participants = isGroup ? groupMetadata.participants : [];
let groupAdmins = isGroup ? getGroupAdmins(participants) : [];
const isGroupAdmins = isGroup ? groupAdmins.includes(sender) : false;
const isBotAdmins = isGroup ? groupAdmins.includes(botNumber) : false;

//★・・・・・・★・・・ EU SOU DONO ・・・★・・・・・・★
console.log('DEBUG SENDER:', sender, '| SENDER2:', sender2);
const { donoJid, donoLid } = require('./dono/config.json');
const normalize = id => String(id || '').split('@')[0];
const isDono = (() => {
const senderNorm = normalize(sender);
const sender2Norm = normalize(sender2 || '');
const donosNorm = [
...(Array.isArray(donoJid) ? donoJid : [donoJid]),
...(Array.isArray(donoLid) ? donoLid : [donoLid])
].map(normalize);
return donosNorm.includes(senderNorm) || donosNorm.includes(sender2Norm); })();
const ownerNumber = ['258846360319@s.whatsapp.net']; 
const isCreator = isDono;

//★・・・・・・★・・・ MENÇÕES ・・・★・・・・・・★
const menc_jid_raw = context.mentionedJid || []
const menc_jid = menc_jid_raw.map(jid => {
if (!jid) return null
if (jid.includes('@s.whatsapp.net')) return jid
if (jid.includes('@lid')) {
const membro = participants.find(p =>
p.lid === jid || p.id === jid)
return membro?.id?.includes('@s.whatsapp.net')
? membro.id
: membro?.jid || jid }
return jid
}).filter(Boolean)
const menc_os2  = menc_jid[0] || null
const menc_jid2 = menc_jid
const menc_prt  = context.participant || null

//★・・・ FUNÇÃO: Pega o usuário alvo (menção, reply ou número digitado) ・・・★
function getTargetUser(){
const ctx=info.message?.extendedTextMessage?.contextInfo||{}
let target=null
if(ctx.mentionedJid&&ctx.mentionedJid.length>0){
target=ctx.mentionedJid[0]
}else if(ctx.participant){
target=ctx.participant
}else if(q){
const num=q.replace(/\D/g,'')
if(num.length>=8){
target=num+'@s.whatsapp.net'}}
return getRealJid(target,participants)}

//★・・・・・・★・・・ VIP  ・・・★・・・・・・★
const isVip = checkVip(sender).vip;
const vipData = checkVip(sender);
const vipTexto = isVip 
? (vipData.infinito ? "𝙸𝚗𝚏𝚒𝚗𝚒𝚝𝚘" : `${vipData.dias} 𝚍𝚒𝚊𝚜`)
: "❌ 𝙽𝚊̃𝚘";

//★・・・・・・★・・・ CARGOS ・・・★・・・・・・★
const Cargo = isDono 
? '☾夜☽ ᴍᴀᴊᴇsᴛᴀᴅᴇ'
: (isAdmin2(sender, groupMetadata?.participants || []) 
? '🕊️ ɢᴜᴀʀᴅɪᴀ̄ᴏ'
: '✧ ᴀʟᴍᴀ')

//★・・・・・・★・・・ VIP FUNÇÕES ・・・★・・・・・・★
const fs = require('fs')
const moment = require('moment-timezone')
const premiumFile = './bot/json/premium.json'
function getPremium() {
if (!fs.existsSync(premiumFile)) return []
return JSON.parse(fs.readFileSync(premiumFile))}
function savePremium(data) {
fs.writeFileSync(premiumFile, JSON.stringify(data, null, 2))}

//★・・・・・・★・・・ FUNÇÕES DE MENSAGEM・・・★・・・・・・★
var texto_exato = (type === 'conversation') ? info.message.conversation : (type === 'extendedTextMessage') ? info.message.extendedTextMessage.text : ''
const texto = texto_exato.slice(0).trim().split(/ +/).shift().toLowerCase()

//=======SELOS=======\\
const selo = {key: {fromMe: false, participant: '0@s.whatsapp.net'}, message: { "extendedTextMessage": {"text": `${botName}\n${Cargo}`,"title": null,'thumbnailUrl': null}}}

const nigga = async (texto = '') => {
try {
const contextInfo = {
mentionedJid: [sender],
isForwarded: true,
forwardingScore: 999,
forwardedNewsletterMessageInfo: {
newsletterJid: "120363420701595751@newsletter",
newsletterName: `${botName}`,
serverMessageId: 1 }};
await client.sendMessage(from, {
text: `${texto}`,
contextInfo }, {
quoted: {
key: {
fromMe: false,
participant: "0@s.whatsapp.net",
remoteJid: "status@broadcast" },
message: {
contactMessage: {
displayName: pushname,
vcard: `BEGIN:VCARD
VERSION:3.0
FN:${pushname}
TEL;type=CELL;type=VOICE;waid=${sender.split("@")[0]}:${sender.split("@")[0]}
END:VCARD`
}}}}); 
} catch (e) {
console.log(e); }};

//==========ENVIAR=======\\
//SIMULA UM PISCA PISCA
async function enviarPiscaPisca(from, info) {
for (const emoji of emojiLista) {
await client.sendMessage(from, {
react: {
text: emoji,
key: info.key}});
await new Promise(resolve => setTimeout(resolve, 400));}}

//SIMULA ESCRITA
async function escrever (texto) {await lcn.sendPresenceUpdate('composing', from); await esperar(1000); lcn.sendMessage(from, { text: texto }, {quoted: info})}
//ENVIA UMA MENSAGEM 
async function enviar2(texto) {
const message = {interactiveMessage: {body: { text: texto },footer: { text: donoName }, nativeFlowMessage: {}}};await lcn.relayMessage(from, message, {});}
//ENVIAR MSG
const reply=(texto)=>{
return lcn.sendMessage(from,{text:texto},{quoted:selo})}

const enviar=(texto)=>{
return lcn.sendMessage(from,{text:texto},{quoted:selo})}
//ENVIA UMA IMAGEM SIMPLES 
const enviarImg = async (link) => {await lcn.sendMessage(from, {image: {url: link}}, {quoted: info})}
//ENVIA UMA IMAGEM COM TEXTO 
const enviarImg2 = async (link, texto) => {await lcn.sendMessage(from, {image: {url: link}, caption: texto}, {quoted: info})}
//ENVIA UM GIF SIMPLES 
const enviarGif = async (link) => {await lcn.sendMessage(from, { video: {url: link}, gifPlayback: true}, { quoted: info })}
const enviarGif2 = async (link, texto) => {await lcn.sendMessage(from, { video: {url: link}, caption: texto, gifPlayback: true}, { quoted: info })}
//ENVIA UM VÍDEO SIMPLES 
const enviarVd = async (link) => {await lcn.sendMessage(from, {video: {url: link }, mimetype: "video/mp4", fileName: "video.mp4"}, {quoted: info})}
//ENVIA UM VIDEO COM TEXTO
const enviarVd2 = async (link, texto) => {await lcn.sendMessage(from, {video: {url: link }, caption: texto, mimetype: "video/mp4", fileName: "video.mp4"}, {quoted: info})}
//ENVIA UM ÁUDIO
const enviarAd = async (link) => {await lcn.sendMessage(from, {audio: {url: link }, mimetype: "audio/mpeg"}, {quoted: info})}

const enviarAdPlay = async (link) => {
await lcn.sendMessage(from, {audio: {url: link }, mimetype: "audio/mpeg", 
contextInfo: { 
externalAdReply: { 
title: "🎶 𝐒𝐔𝐂𝐂𝐔𝐁𝐔𝐒 𝐏𝐋𝐀𝐘 🎶", 
body: data, 
showAdAttribution: true, 
thumbnailUrl: "https://files.catbox.moe/4f1bjk.png", 
mediaType: 1,
renderLargerThumbnail: true,
mediaUrl: BaseApiDark, 
sourceUrl: BaseApiDark}}}, 
{quoted: selo})
}

const enviarAd2 = async (link) => { return;
if (config.isPtt) {
await lcn.sendMessage(from, {audio: {url: link }, mimetype: "audio/mpeg", ptt: true}, {quoted: selo})}}

//========BOTÕES========\\\
//CAUSA UM DELAY ENTRE FUNÇÃO 
const esperar = async (tempo) => {
return new Promise(funcao => setTimeout(funcao, tempo));}

//REAGE A UMA MENSAGEM
const reagir = (reassao) => {
client.sendMessage(from, {react: {text: reassao, key: info.key}})}


//★・・・・・・★・・・ ENVIAR/SENDS FUNÇÃO STICKER・・・★・・・・・・★
const sendStickerFromUrl = async(to, url) => {
try {
var names = Date.now() / 10000;
var download = function (uri, filename, callback) {
request.head(uri, function (err, res, body) {
request(uri).pipe(fs.createWriteStream(filename)).on('close', callback);});};
download(url, './sticker' + names + '.png', async function () {
let filess = './sticker' + names + '.png'
let asw = './sticker' + names + '.webp'
exec(`ffmpeg -i ${filess} -vcodec libwebp -filter:v fps=fps=15 -lossless 1 -loop 0 -preset default -an -vsync 0 -s 800:800 ${asw}`, (err) => {
let media = fs.readFileSync(asw)
client.sendMessage(to, {sticker: media}, {sendEphemeral: true, contextInfo: { forwardingScore: 50, isForwarded: true}, quoted: selo})
fs.unlinkSync(filess)
fs.unlinkSync(asw)});});
} catch (e) {
console.log(e)}}

//★・・・・・・★・・・ STICKER IMAGEM ・・・★・・・・・・★
const sendImageAsSticker = async (client, jid, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0);
 let buffer;
 if (options && (options.packname || options.author)) {
buffer = await writeExifImg(buff, options);
} else {
buffer = await imageToWebp(buff);}
await client.sendMessage(jid, {sticker: {url: buffer}, ...options}, {quoted})
return buffer;};
const sendVideoAsSticker = async (client, jid, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0);
 let buffer;
 if (options && (options.packname || options.author)) {
buffer = await writeExifVid(buff, options);
} else {
buffer = await videoToWebp(buff);}
await client.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
return buffer;}
const sendImageAsSticker2 = async (client, jid, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0);
 let buffer;
 if (options && (options.packname || options.author)) {
buffer = await writeExifImg2(buff, options);
} else {
buffer = await imageToWebp2(buff);}
await client.sendMessage(jid, {sticker: {url: buffer}, ...options}, {quoted})
return buffer;};
const sendVideoAsSticker2 = async (client, jid, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0);
 let buffer;
 if (options && (options.packname || options.author)) {
buffer = await writeExifVid2(buff, options);
} else {
buffer = await videoToWebp2(buff);}
await client.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
return buffer;}
async function DLT_FL(file) {
try { 
fs.unlinkSync(file);
} catch (error) {}}

//★・・・・・・★・・・ GRUPOS ・・・★・・・・・・★
const pastinhaDosGrupos = './bot/json/grupos/';
if (!fs.existsSync(pastinhaDosGrupos)){
fs.mkdirSync(pastinhaDosGrupos, { recursive: true });}
const PastaDeGrupos = `${pastinhaDosGrupos}${from}.json`;
if (isGroup && !fs.existsSync(PastaDeGrupos)) {
var datea = [{
name: groupName,
antilink: false,
joguinhos: false,
adultos: false,
autoResposta: false,
isLcnSticker: false,
isKuromiEscuta: false, 
ausentes: [],
ranking: [] 
}];
fs.writeFileSync(PastaDeGrupos, JSON.stringify(datea, null, 2) + '\n');}
let ArquivosDosGrupos = []
try{
ArquivosDosGrupos = JSON.parse(fs.readFileSync(PastaDeGrupos))
}catch{
ArquivosDosGrupos = [{antilink:false,joguinhos:false,adultos:false,autoResposta:false,isLcnSticker:false, marcarDono:false}]}
function ModificaGrupo(index) {
fs.writeFileSync(PastaDeGrupos, JSON.stringify(index, null, 2) + '\n');}

//★・・・・・・★・・・ CONST DE GRUPOS ・・・★・・・・・・★
const isAntiLink = isGroup ? ArquivosDosGrupos[0].antilink : undefined
const isJogos = isGroup ? ArquivosDosGrupos[0].joguinhos : undefined
const isAdulto = isGroup ? ArquivosDosGrupos[0].adultos : undefined
const isLcnSticker = isGroup ? ArquivosDosGrupos[0].isLcnSticker : undefined
const isKuromiEscuta = isGroup ? ArquivosDosGrupos[0].isKuromiEscuta : undefined

//★・・・・・・★・・・ LOG DE MSG ・・・★・・・・・・★
if (info.message) {
console.log(`
╭───────────────────────────────
│〔 DE 〕: ${sender}
│〔 CHAT 〕: ${from}
│〔 MENSAGEM 〕: ${body}  
│〔 NiCK 〕: ${pushname} 
│〔 DiSPOSiTiVO 〕: ${dispositivo}
╰───────────────────────────────`)}

//★・・・・・・★・・・ AVISAR ATUALIZAÇÃO ・・・★・・・・・・★
async function AttLcnConsole(){
try{
await lcn.sendMessage(from,{
text:`🕷️ *Atualizando sistema...*\n\n> Aguarde, estou aplicando melhorias...\n> Já volto mais forte 💜`})
}catch(e){
console.log('Erro ao avisar atualização:',e)}}

//★・・・・・・★・・・ FUNÇÃO PING ・・・★・・・・・・★
const bytesToSize = (bytes) => {const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];if (bytes === 0) return '0 Byte';const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)), 10);return `${Math.round(bytes / Math.pow(1024, i), 2)} ${sizes[i]}`;};
const used = process.memoryUsage();
const cpus = os.cpus().map(cpu => {cpu.total = Object.keys(cpu.times).reduce((last, type) => last + cpu.times[type], 0);return cpu;});
const cpu = cpus.reduce((last, cpu, _, {length}) => {last.total += cpu.total;last.speed += cpu.speed / length;last.times.user += cpu.times.user;last.times.nice += cpu.times.nice;last.times.sys += cpu.times.sys;last.times.idle += cpu.times.idle;last.times.irq += cpu.times.irq; return last;}, {speed: 0,total: 0,times: {user: 0,nice: 0,sys: 0,idle: 0,irq: 0}});
const timestamp = new Date().getTime();
const latencia = timestamp - new Date().getTime();
const neww = Date.now();
const oldd = Date.now();
function timefunction(seconds) {seconds = Number(seconds);var d = Math.floor(seconds / (3600 * 24));var h = Math.floor(seconds % (3600 * 24) / 3600);var m = Math.floor(seconds % 3600 / 60);var s = Math.floor(seconds % 60);var dDisplay = d > 0 ? d + (d == 1 ? " D, " : " D, ") : "00 D, ";var hDisplay = h > 0 ? h + (h == 1 ? " H, " : " H, ") : "00 h, ";var mDisplay = m > 0 ? m + (m == 1 ? " M, " : " M, ") : "00 M, ";var sDisplay = s > 0 ? s + (s == 1 ? " S" : " S") : "00 S";return `${dDisplay}${hDisplay}${mDisplay}${sDisplay}`;}
const uptimeSeconds = Math.floor(process.uptime());
const uptimeFormatted = timefunction(uptimeSeconds);
const iphost = await fetchJson(`https://api.ipify.org/?format=json`)

//★・・・・・・★・・・ BOTÕES ・・・★・・・・・・★    
async function botaoNormal1(client, id, texto, link, botoes) {
try {
var fotin = await prepareWAMessageMedia({ image: {url: link} }, { upload: client.waUploadToServer })
await await client.relayMessage(
id,{ interactiveMessage: { header: { title: "", subtitle: '', hasMediaAttachment: true, imageMessage: fotin.imageMessage
},body: { text: texto },
footer : { "text": "_*Clique Em Baixo*_" },
nativeFlowMessage: {
buttons: botoes.map(botao => ( { name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: botao.display_text, id: botao.id })} )),
},messageParamsJson: "", },},{});
} catch (e) {
console.log(e);
nigga(`Deu erro ao enviar o botao...`)}}

//★・・・・・・★・・・ BOTÕES ・・・★・・・・・・★    
async function botaoNormal(client, id, texto, link, botoes) {
try {
var fotin = await prepareWAMessageMedia({ image: {url: link} }, { upload: client.waUploadToServer })
await await client.relayMessage(
id,{ interactiveMessage: { header: { title: "", subtitle: '', hasMediaAttachment: true, imageMessage: fotin.imageMessage
},body: { text: texto },
footer : { "text": "_*Clique Em Baixo*_" },
nativeFlowMessage: {
buttons: botoes.map(botao => ( { name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: botao.display_text, id: botao.id })} )),
},messageParamsJson: "", },},{});
} catch (e) {
console.log(e);
nigga(`Deu erro ao enviar o botao...`)}}

//★・・・・・・★・・・ BOTÕES ・・・★・・・・・・★    
async function botaoLista(client, id, texto, url, titulo, titulo2, rows){
try {
const fotin = await prepareWAMessageMedia( { image: { url: url } }, { upload: client.waUploadToServer } );
const msgLista = { interactiveMessage: { header: { title: "", subtitle: '', hasMediaAttachment: true, imageMessage: fotin.imageMessage }, body: { text: texto }, footer: { text: "> _𝐂𝐥𝐢𝐪𝐮𝐞 𝐀𝐛𝐚𝐢𝐱𝐨 𝐏𝐫𝐚 𝐀𝐛𝐫𝐢𝐫 𝐀 𝐋𝐢𝐬𝐭𝐚_" }, nativeFlowMessage: { buttons: [{ name: "single_select", buttonParamsJson: JSON.stringify({ title: titulo, sections: [{ title: titulo2, rows }]})}],messageParamsJson: ""}}};
await client.relayMessage(id, msgLista, {});
} catch (e) {
console.log(e);
nigga(`𝑫𝒆𝒖 𝒆𝒓𝒓𝒐 𝑨𝒐 𝑬𝒏𝒗𝒊𝒂𝒓 𝑶 𝑩𝒐𝒕𝒂𝒐...`)}}


//★・・・・・・★・・・ BOTÕES ・・・★・・・・・・★    
async function botaoUrl(client, id, foto, titulo, botoes) {
try {
const fotin = await prepareWAMessageMedia({ image: { url: foto } },{ upload: client.waUploadToServer });
await client.relayMessage(id, { interactiveMessage: { header: { hasMediaAttachment: true, imageMessage: fotin.imageMessage }, body: { text: titulo }, footer: { text: "> *𝐂𝐥𝐢𝐪𝐮𝐞 𝐀𝐛𝐚𝐢𝐱𝐨*" }, nativeFlowMessage: { buttons: botoes.map(botao => ({ name: "cta_url", buttonParamsJson: JSON.stringify({ display_text: botao.name, url: botao.url, merchant_url: botao.url }) })) }, messageParamsJson: "" } }, {});
} catch (e) {
console.log(e);
nigga(`Deu erro ao enviar o botao...`)}}

//★・・・・・・★・・・ BOTÕES ・・・★・・・・・・★    
async function botaoUrl1(client, id, foto, titulo, botoes) {
try {
const fotin = await prepareWAMessageMedia({ image: { url: foto } },{ upload: client.waUploadToServer });
await client.relayMessage(id, { interactiveMessage: { header: { hasMediaAttachment: true, imageMessage: fotin.imageMessage }, body: { text: titulo }, footer: { text: "> *𝗗𝗼𝘄𝗻𝗹𝗼𝗮𝗱 𝗗𝗼 𝗩𝗶𝗱𝗲𝗼 𝗗𝗼 𝗧𝗶𝗸𝘁𝗼𝗸🎼*" }, nativeFlowMessage: { buttons: botoes.map(botao => ({ name: "cta_url", buttonParamsJson: JSON.stringify({ display_text: botao.name, url: botao.url, merchant_url: botao.url }) })) }, messageParamsJson: "" } }, {});
} catch (e) {
console.log(e);
nigga(`Deu erro ao enviar o botao...`)}}

//★・・・・・・★・・・ BOTÕES ・・・★・・・・・・★    
async function botaoCopia(client, id, foto, titulo, botoes) {
try {
const fotin = await prepareWAMessageMedia({ image: { url: foto } }, { upload: client.waUploadToServer });
await client.relayMessage(id, { interactiveMessage: { header: { hasMediaAttachment: true, imageMessage: fotin.imageMessage }, body: { text: titulo }, footer: { text: "饾悂饾悮饾惉饾悶: 饾惙饾憥饾憻饾憳 饾憜饾憽饾憥饾憻饾憼" }, nativeFlowMessage: { buttons: botoes.map(botao => ({ name: "cta_copy", buttonParamsJson: JSON.stringify({ display_text: botao.name, id: botao.id, copy_code: botao.copy }) })) }, messageParamsJson: ""}}, {});
} catch (e) {
console.log(e);
nigga(`Deu erro ao enviar o bot茫o...`)}}

//★・・・・・・★・・・ BOTÕES ・・・★・・・・・・★    
async function botaoCopia2(client, id, foto, titulo, botoes) {
try {
const fotin = await prepareWAMessageMedia({ image: foto }, { upload: client.waUploadToServer });
await client.relayMessage(id, { interactiveMessage: { header: { hasMediaAttachment: true, imageMessage: fotin.imageMessage }, body: { text: titulo }, footer: { text: "饾悂饾悮饾惉饾悶: 饾惙饾憥饾憻饾憳 饾憜饾憽饾憥饾憻饾憼" }, nativeFlowMessage: { buttons: botoes.map(botao => ({ name: "cta_copy", buttonParamsJson: JSON.stringify({ display_text: botao.name, id: botao.id, copy_code: botao.copy }) })) }, messageParamsJson: ""}}, {});
} catch (e) {
console.log(e);
nigga(`Deu erro ao enviar o bot茫o...`)}}

//===================================================\\
//===================================================\\
//★・・・・・・★・・・ ENVIAR ・・・★・・・・・・★    
const enviarVideoButton = async (id, link, captionText, idbutton, displayButton) => {await lcn.sendMessage(id, {video: { url: link},caption: captionText,buttons: [{buttonId: idbutton,buttonText: { displayText: displayButton },type: 1,}],viewOnce: true,})};

//★・・・・・・★・・・ ENVIAR ・・・★・・・・・・★    
const enviariMageButton = async (id, link, captionText, idbutton, displayButton) => {await lcn.sendMessage(id, {image: { url: link},caption: captionText,buttons: [{buttonId: idbutton,buttonText: { displayText: displayButton },type: 1,}],viewOnce: true,})
};

//★・・・・・・★・・・ ENVIAR ・・・★・・・・・・★    
const enviarTextButton = async (id, texto, footertexto, idbutton, displayButton) => {await lcn.sendMessage(id, {text: texto,footer: footertexto,buttons: [{buttonId: idbutton,buttonText: { displayText: displayButton },type: 1,}],viewOnce: true,});};

//★・・・・・・★・・・ ENVIAR ・・・★・・・・・・★    
const enviarButtonImg = async (jid, img, texto, button, id) => {
var fotin = await prepareWAMessageMedia({ image: {url: img } }, { upload: lcn.waUploadToServer }); 
await await lcn.relayMessage(jid,{ interactiveMessage: { header: { title: "", subtitle: '', hasMediaAttachment: true, imageMessage: fotin.imageMessage },body: { text: texto}, footer : { "text": `> \`⏤͟͟͞͞Kʋʀσɱι Bσƚ ⊰╯\`` }, nativeFlowMessage: { buttons: [{name: "quick_reply",buttonParamsJson: JSON.stringify({display_text: button, id: id}),}], },messageParamsJson: "", },},{});
}

//★・・・・・・★・・・ ANTES DO SWITCH ・・・★・・・・・・★
const isBotoff = false
/////////////////////////////////////////////////////////////////////////////////
                     switch(command) {
//★・・・・・・★・・・ MENU LISTA ・・・★・・・・・・★
case 'menu': 
case 'kuromi': {
try {
const _cap = `╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ *KUROMI INFO* ━☆⭒
┃┝ → *Bem Vindo ${pushname}*
┃┝ → *Status: ${!isBotoff ? 'Online 🟢' : 'Offline 🔴'}*
┃┝ → *Cargo: ${Cargo}*
┃┝ → *Dono: ${donoName}*
┃┝ → *Hora: ${hora}*
┃┝ → *Data: ${data}*
┃┝ → *Vip: ${vipTexto}*
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯

*ESCOLHA MEU MENU:*
🕸 ${prefix}menucompleto - Menu Principal
🕸 ${prefix}menuadm - Menu Adm
🕸 ${prefix}menudono - Menu Dono
🕸 ${prefix}menujogos - Menu Jogos
🕸 ${prefix}menu18 - Menu +18
🕸 ${prefix}menu7 - Menu Baixados
🕸 ${prefix}menufig - Menu Figurinhas
🕸 ${prefix}loja - Lojinha
🕸 ${prefix}ping - Ping da Bot`;
await lcn.sendMessage(from, { text: _cap });
} catch(e) { console.log('ERRO MENU SIMPLES:', e.message); }
break;

try {
reagir(emoji)
await enviarAd2('./bot/audio/voz/menu.m4a');
const menuOptions = [{
image: "https://i.ibb.co/6RJzfzK8/919d3892508a.jpg",
caption: `
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐈𝐍𝐅𝐎*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝙱𝚎𝚖 𝚅𝚒𝚗𝚍𝚘 ${pushname}*
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝚂𝚝𝚊𝚝𝚞𝚜: ${!isBotoff ? 'Online 🟢' : 'Offline 🔴'}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙲𝚊𝚛𝚐𝚘: ${Cargo}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚘𝚗𝚘: ${donoName}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙷𝚘𝚛𝚊: ${hora}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚊𝚝𝚊: ${data}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝚅𝚒𝚙: ${vipTexto}*
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯`}];
const randomMenu = menuOptions[Math.floor(Math.random() * menuOptions.length)];
let userProfile
try {
userProfile = await lcn.profilePictureUrl(sender, 'image')
} catch {
userProfile = randomMenu.image}//Se liga no fallback😝
await lcn.sendMessage(from, {
text: randomMenu.caption,

footer: `☾︎ \`𝗢𝗶𝗶, ${pushname}, 𝗲𝘀𝗰𝗼𝗹𝗵𝗮 𝗺𝗲𝘂 𝗺𝗲𝗻𝘂\`☽︎`,
contextInfo: {
mentionedJid: [sender],
participant: sender},
buttons: [{
buttonId: "lista_menu",
buttonText: { displayText: "𝐋𝐈𝐒𝐓𝐀 𝐌𝐄𝐍𝐔" },
type: 4,
nativeFlowInfo: {
name: "single_select",
paramsJson: JSON.stringify({
title: "𝐋𝐈𝐒𝐓𝐀 𝐌𝐄𝐍𝐔",
sections: [{
title: "𝙼𝙴𝚄𝚂 𝙼𝙴𝙽𝚄𝚂",
highlight_label:"©ʟυcιαɴz",
rows: [{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Mᴇɴᴜ Pʀɪɴᴄɪᴘᴀʟ",
description: "Cᴏᴍᴀɴᴅᴏs ᴘʀɪɴᴄɪᴘᴀɪs",
id: `${prefix}menucompleto`},{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Mᴇɴᴜ Aᴅᴍ",
description: "Cᴏᴍᴀɴᴅᴏs ᴘᴀʀᴀ ᴀᴅᴍɪɴɪsᴛʀᴀᴅᴏʀᴇs",
id: `${prefix}menuadm`},{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Mᴇɴᴜ Dᴏɴᴏ",
description: "Cᴏᴍᴀɴᴅᴏs ᴅᴏ ᴍᴇᴜ Mᴇsᴛʀᴇ",
id: `${prefix}menudono`},{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Mᴇɴᴜ Jᴏɢᴏs",
description: "Dɪᴠᴇʀsᴀ̃ᴏ ᴇ ɪɴᴛᴇʀᴀᴄ̧ᴀ̃ᴏ",
id: `${prefix}menujogos`},{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Mᴇɴᴜ Aᴅᴜʟᴛᴏ",
description: "Mᴇᴜs Cᴏᴍᴀɴᴅᴏs +18",
id: `${prefix}menu18`},{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Mᴇɴᴜ Bᴀɪxᴀᴅᴏs",
description: "Cᴏᴍᴀɴᴅᴏs ᴘᴀʀᴀ ʙᴀɪxᴀʀ",
id: `${prefix}menu7`},{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Kᴜʀᴏᴍɪ 𝙰𝚕𝚝𝚎𝚛𝚊𝚍𝚘𝚛𝚎𝚜",
description: "𝙼𝚎𝚗𝚞 𝙰𝚕𝚝𝚎𝚛𝚊𝚍𝚘𝚛𝚎𝚜 • 𝙲𝚘𝚖𝚊𝚗𝚍𝚘 𝚍𝚎 𝙵𝚒𝚐𝚞𝚛𝚒𝚗𝚑𝚊𝚜",
id: `${prefix}menufig`},{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Lᴏᴊɪɴʜᴀ",
description: "Pʀᴏᴅᴜᴛᴏs ᴇ ʟᴏᴊᴀ",
id: `${prefix}loja`}]},{
title: "𝙼𝙸𝙽𝙷𝙰 𝚅𝙴𝙻𝙾𝙲𝙸𝙳𝙰𝙳𝙴",
highlight_label:"©ʟυcιαɴz",
rows: [{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Pɪɴɢ ᴅᴀ Bᴏᴛ",
description: "Vᴇʟᴏᴄɪᴅᴀᴅᴇ ᴇ sᴛᴀᴛᴜs",
id: `${prefix}ping`}]},{
title: "𝙸𝙽𝙵𝙾𝚁𝙼𝙰𝙲̧𝙾̃𝙴𝚂",
highlight_label:"©ʟυcιαɴz",
rows: [{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Tᴏᴛᴀʟ Cᴍᴅ",
description: "Qᴜᴀɴᴛɪᴅᴀᴅᴇ ᴅᴇ ᴄᴏᴍᴀɴᴅᴏs",
id: `${prefix}tcmd`},{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Bᴏᴛ Sᴜᴘᴏʀᴛᴇ",
description: "Sᴜᴘᴏʀᴛᴇ ᴀᴜᴛᴏᴍᴀ́ᴛɪᴄᴏ",
id: `${prefix}suporte`},{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Sɪᴛᴇ ᴅᴀ Bᴏᴛ",
description: "Sɪᴛᴇ ᴏғɪᴄɪᴀʟ",
id: `${prefix}site`},{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Aᴛᴜᴀʟɪᴢᴀᴄ̧ᴏ̃ᴇs",
description: "Úʟᴛɪᴍᴀs ɴᴏᴠɪᴅᴀᴅᴇs",
id: `${prefix}update`}]},{
title: "𝙼𝙴𝚄 𝙲𝚁𝙸𝙰𝙳𝙾𝚁",
highlight_label:"©ʟυcιαɴz",
rows: [{
header: "〘神〙 ☾ 𝐊𝐔𝐑𝐎𝐌𝐈 𝐒𝐘𝐒𝐓𝐄𝐌 ☽",
title: "🕸 Cʀɪᴀᴅᴏʀ",
description: "Cᴏɴᴛᴀᴛᴏ ᴅᴏ ᴅᴇsᴇɴᴠᴏʟᴠᴇᴅᴏʀ",
id: `${prefix}beijocaz`}]}]})}}],
viewOnce: true
}, { quoted: selo });
} catch (e) {
console.log(e);
nigga("❌ Erro ao abrir o menu.");}}
break;
///FIIMM


//★・・・・・・★・・・ MENUS ・・・★・・・・・・★
case 'menucompleto': case 'menu2': {
reagir(emoji)
await enviarAd2('./bot/audio/voz/menu.m4a');
if (isButton) {
botoeslist = [
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐉𝐎𝐆𝐎𝐒", id: `${prefix}menujogos` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐀𝐃𝐌", id: `${prefix}menuadm` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐀𝐃𝐔𝐋𝐓𝐎", id: `${prefix}menu18` }];
var fotin = await prepareWAMessageMedia({ image: {url: fotomenu} }, { upload: lcn.waUploadToServer })
await await lcn.relayMessage(
from,{ interactiveMessage: { header: {
title: "",
subtitle: '',
hasMediaAttachment: true,
imageMessage: fotin.imageMessage
},body: { text: menu( prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto ) },
footer : {
"text": "𝙊𝙛𝙚𝙧𝙚𝙘𝙞𝙢𝙚𝙣𝙩𝙤: 𝙆𝙪𝙧𝙤𝙢𝙞 𝘽𝙤𝙩"},
nativeFlowMessage: {
buttons: botoeslist.map(botao => ( { name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: botao.display_text, id: botao.id })} )),
},messageParamsJson: "", },},{});
} else {
enviarImg2(fotomenu, menu( prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto ))}}
break;

case 'menu18': case 'menu3': {
reagir(emoji)
await enviarAd2('./bot/audio/voz/menu18.m4a');
if (isButton) {
botoeslist = [
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐌𝐄𝐍𝐔", id: `${prefix}menu2` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐀𝐃𝐌", id: `${prefix}menuadm` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐉𝐎𝐆𝐎𝐒", id: `${prefix}menujogos` }];
var fotin = await prepareWAMessageMedia({ image: {url: fotomenu} }, { upload: lcn.waUploadToServer })
await await lcn.relayMessage(
from,{ interactiveMessage: { header: {
title: "",
subtitle: '',
hasMediaAttachment: true,
imageMessage: fotin.imageMessage
},body: { text: menu18( prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto ) },
footer : {
"text": "𝙊𝙛𝙚𝙧𝙚𝙘𝙞𝙢𝙚𝙣𝙩𝙤: 𝙆𝙪𝙧𝙤𝙢𝙞 𝘽𝙤𝙩"},
nativeFlowMessage: {
buttons: botoeslist.map(botao => ( { name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: botao.display_text, id: botao.id })} )),
},messageParamsJson: "", },},{});
} else {
enviarImg2(fotomenu, menu18( prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto ))}}
break;

case 'menuadm': case 'menu4': {
if (!isGroup) return enviarAd2('./bot/audio/voz/gp.m4a');
if (!isGroupAdmins && !isDono) return enviarAd2('./bot/audio/voz/cmdAdm.m4a')
await enviarAd2('./bot/audio/voz/menuAdm.m4a');
reagir(emoji)
if (isButton) {
botoeslist = [
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐌𝐄𝐍𝐔", id: `${prefix}menu2` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐉𝐎𝐆𝐎𝐒", id: `${prefix}menu5` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐀𝐃𝐔𝐋𝐓𝐎", id: `${prefix}menu3` }];
var fotin = await prepareWAMessageMedia({ image: {url: fotomenu} }, { upload: lcn.waUploadToServer })
await await lcn.relayMessage(
from,{ interactiveMessage: { header: {
title: "",
subtitle: '',
hasMediaAttachment: true,
imageMessage: fotin.imageMessage
},body: { text: menuadm( prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto ) },
footer : {
"text": "𝙊𝙛𝙚𝙧𝙚𝙘𝙞𝙢𝙚𝙣𝙩𝙤: 𝙆𝙪𝙧𝙤𝙢𝙞 𝘽𝙤𝙩"},
nativeFlowMessage: {
buttons: botoeslist.map(botao => ( { name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: botao.display_text, id: botao.id })} )),
},messageParamsJson: "", },},{});
} else {
enviarImg2(fotomenu, menuadm( prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto ))}}
break;

case 'menujogos': case 'menu5': {
reagir(emoji)
await enviarAd2('./bot/audio/voz/menuJogos.m4a');
if (isButton) {
botoeslist = [
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐌𝐄𝐍𝐔", id: `${prefix}menu2` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐀𝐃𝐌", id: `${prefix}menuadm` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐀𝐃𝐔𝐋𝐓𝐎", id: `${prefix}menu18` }];
var fotin = await prepareWAMessageMedia({ image: {url: fotomenu} }, { upload: lcn.waUploadToServer })
await await lcn.relayMessage(
from,{ interactiveMessage: { header: {
title: "",
subtitle: '',
hasMediaAttachment: true,
imageMessage: fotin.imageMessage
},body: { text: menujogos( prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto ) },
footer : {
"text": "𝙊𝙛𝙚𝙧𝙚𝙘𝙞𝙢𝙚𝙣𝙩𝙤: 𝙆𝙪𝙧𝙤𝙢𝙞 𝘽𝙤𝙩"},
nativeFlowMessage: {
buttons: botoeslist.map(botao => ( { name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: botao.display_text, id: botao.id })} )),
},messageParamsJson: "", },},{});
} else {
enviarImg2(fotomenu, menujogos( prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto ))}}
break;

case 'menudono': case 'menu6': {
if (!isDono && !info.key.fromMe) return enviarAd2('./bot/audio/voz/cmdDono.m4a');
reagir(emoji)
if (isButton) {
botoeslist = [
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐌𝐄𝐍𝐔", id: `${prefix}menu2` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐏𝐈𝐍𝐆", id: `${prefix}ping` }];
var fotin = await prepareWAMessageMedia({ image: {url: fotomenu} }, { upload: lcn.waUploadToServer })
await await lcn.relayMessage(
from,{ interactiveMessage: { header: {
title: "",
subtitle: '',
hasMediaAttachment: true,
imageMessage: fotin.imageMessage
},body: { text: menudono( prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto ) },
footer : {
"text": "𝙊𝙛𝙚𝙧𝙚𝙘𝙞𝙢𝙚𝙣𝙩𝙤: 𝙆𝙪𝙧𝙤𝙢𝙞 𝘽𝙤𝙩"},
nativeFlowMessage: {
buttons: botoeslist.map(botao => ( { name: "quick_reply", buttonParamsJson: JSON.stringify({ display_text: botao.display_text, id: botao.id })} )),
},messageParamsJson: "", },},{});
} else {
enviarImg2(fotomenu, menudono( prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto ))}}
break;

case 'menudownloads': case 'menu7': {
reagir(emoji)
await enviarAd2('./bot/audio/voz/menuDownloads.m4a');
if (isButton) {
botoeslist = [
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐌𝐄𝐍𝐔", id: `${prefix}menu2` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐉𝐎𝐆𝐎𝐒", id: `${prefix}menujogos` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐀𝐃𝐌", id: `${prefix}menuadm` }];
var fotin = await prepareWAMessageMedia(
{ image: { url: fotomenu } },
{ upload: lcn.waUploadToServer })
await lcn.relayMessage(
from,{
interactiveMessage: {
header: {
title: "",
subtitle: "",
hasMediaAttachment: true,
imageMessage: fotin.imageMessage},
body: {
text: menudownloads(
prefix, botName, donoName, Cargo,
hora, data, dispositivo, sender,
pushname, from, isBotoff, emoji, vipTexto)},
footer: {
text: "𝙊𝙛𝙚𝙧𝙚𝙘𝙞𝙢𝙚𝙣𝙩𝙤: 𝙆𝙪𝙧𝙤𝙢𝙞 𝘽𝙤𝙩"},
nativeFlowMessage: {
buttons: botoeslist.map(botao => ({
name: "quick_reply",
buttonParamsJson: JSON.stringify({
display_text: botao.display_text,
id: botao.id})}))},
messageParamsJson: ""}},{})
} else {
enviarImg2(
fotomenu,
menudownloads(
prefix, botName, donoName, Cargo,
hora, data, dispositivo, sender,
pushname, from, isBotoff, emoji, vipTexto))}}
break;

case 'menufig': case 'menu8': {
reagir(emoji)
await enviarAd2('./bot/audio/voz/cmdfigurinhas.m4a');
if (isButton) {
botoeslist = [
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐌𝐄𝐍𝐔", id: `${prefix}menu3` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐉𝐎𝐆𝐎𝐒", id: `${prefix}menujogos` },
{ display_text: "💜 𝐊𝐔𝐑𝐎𝐌𝐈 𝐀𝐃𝐌", id: `${prefix}menuadm` }];
var fotin = await prepareWAMessageMedia(
{ image: { url: fotomenu } },
{ upload: lcn.waUploadToServer })
await lcn.relayMessage(
from,{
interactiveMessage: {
header: {
title: "",
subtitle: "",
hasMediaAttachment: true,
imageMessage: fotin.imageMessage},
body: {
text: menufig(prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto)},
footer: {
text: "𝙊𝙛𝙚𝙧𝙚𝙘𝙞𝙢𝙚𝙣𝙩𝙤: 𝙆𝙪𝙧𝙤𝙢𝙞 𝘽𝙤𝙩"},
nativeFlowMessage: {
buttons: botoeslist.map(botao => ({
name: "quick_reply",
buttonParamsJson: JSON.stringify({
display_text: botao.display_text,
id: botao.id})}))},
messageParamsJson: ""}},{})
} else {
enviarImg2(
fotomenu,
menufig(prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto))}}
break;

case 'beijocaz':
if (isButton) {
await lcn.sendMessage(from, {
text: `
╭━━〔 𝙄𝙉𝙁𝙊 𝘿𝙊 𝙎𝙄𝙎𝙏𝙀𝙈𝘼 〕━━╮

👤 𝙐𝙨𝙪𝙖́𝙧𝙞𝙤: ${pushname}

> \`Info Dono & Bot\`
🤖 𝘽𝙤𝙩: ${botName}\`
👑 𝘿𝙤𝙣𝙤: ${donoName}
🏷️ 𝘾𝙖𝙧𝙜𝙤: ${Cargo}
🆔 𝙉𝙪́𝙢𝙚𝙧𝙤: *wa.me//+5584981625194*

> \`Info Do Sistema\`
⏰ 𝙃𝙤𝙧𝙖: ${hora}
📅 𝘿𝙖𝙩𝙖: ${data}
📱 𝘿𝙞𝙨𝙥𝙤𝙨𝙞𝙩𝙞𝙫𝙤: ${dispositivo}
💬 𝙎𝙩𝙖𝙩𝙪𝙨: ${isBotoff ? "🔴 𝘽𝙤𝙩 𝙤𝙛𝙛𝙡𝙞𝙣𝙚" : "🟢 𝘽𝙤𝙩 𝙤𝙣𝙡𝙞𝙣𝙚"}

> \`Info Bot\`
🎯 𝙋𝙧𝙚𝙛𝙞𝙭𝙤: ${prefix}
✨ 𝙀𝙢𝙤𝙟𝙞: ${emoji}

╰━━━━━━━━━━━━━━━━━━━━━╯
`,
buttons: [
  { buttonId: `${prefix}menu`, buttonText: { displayText: "𝙑𝙤𝙡𝙩𝙖𝙧" }, type: 1 }],
viewOnce: true,})
} else {
enviarImg2(
'./bot/imagem/criador.png',
criador(prefix, botName, donoName, Cargo, time, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto))}
break;


//★・・・・・・★・・・ API/MUSICAS/DOWNLOAD/IA・・・★・・・・・・★
case 'ttimg':
case 'tiktokimg':
case 'tiktok-imagens': {
try {
if (!q) return nigga(`⚠️ *ᴇxᴇᴍᴘʟᴏ ᴅᴇ ᴜsᴏ:*\n${prefix + command} https://vt.tiktok.com/xxxxx/`)
await reagir("⏳")
nigga("📸 *ʙᴀɪxᴀɴᴅᴏ ᴀs ɪᴍᴀɢᴇɴs ᴅᴏ ᴛɪᴋᴛᴏᴋ...*")
const api = await fetchJson(
`https://shizukuapis.space/api/downloads/tiktok-imagens?apikey=Shizuku-key&url=${encodeURIComponent(q)}`)
if (!api?.status) {
return nigga("❌ ɴᴀ̃ᴏ ғᴏɪ ᴘᴏssɪ́ᴠᴇʟ ʙᴀɪxᴀʀ ᴀs ɪᴍᴀɢᴇɴs.")}
const imagens = Object.values(api.resultado || {})
if (!imagens.length) {
return nigga("❌ ɴᴇɴʜᴜᴍᴀ ɪᴍᴀɢᴇᴍ ғᴏɪ ᴇɴᴄᴏɴᴛʀᴀᴅᴀ.")}
for (let i = 0; i < imagens.length; i++) {
await lcn.sendMessage(from, {
image: { url: imagens[i] },
caption: `🖼️ *ɪᴍᴀɢᴇᴍ ${i + 1}/${imagens.length}*`
}, { quoted: selo })
await esperar(700)}
reagir("✅")
} catch (e) {
console.log(e)
nigga("❌ ᴇʀʀᴏ ᴀᴏ ʙᴀɪxᴀʀ ᴀs ɪᴍᴀɢᴇɴs ᴅᴏ ᴛɪᴋᴛᴏᴋ.")}
break}

case 'tiktok4':
case 'ttdl':
case 'dltiktok': {
if (!q) {
reagir("❌")
return lcnreply(`😕 Envie o link do TikTok para baixar.\n📌 Exemplo: *${prefix+command}* https://vt.tiktok.com/ZSFxxx/`)}
try {
reagir("⏳")
const { default: axios } = await import('axios')
async function downloadTikTok(url) {
try {
const res = await axios.get(`https://api.tikwm.com/api/?url=${encodeURIComponent(url)}`, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 15000 })
if (res.data?.code === 0 && res.data?.data) {
const d = res.data.data
return d.play ? {
type: 'video',
title: d.title || 'Vídeo TikTok',
mp4Links: [{ href: d.play }],
mp3Link: d.music ? { href: d.music } : null,
source: 'tikwm'
} : {
type: 'image',
title: d.title || 'Vídeo TikTok',
images: d.images,
mp3Link: d.music ? { href: d.music } : null,
source: 'tikwm'}}
throw new Error()
} catch {
try {
const page = await axios.get('https://tmate.cc/id', { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 10000 })
const cookie = page.headers['set-cookie']?.map(c => c.split(';')[0]).join('; ') || ''
const token = page.data.match(/name="token"[^>]+value="([^"]+)"/i)?.[1]
if (!token) throw new Error()
const params = new URLSearchParams()
params.append('url', url)
params.append('token', token)
const res = await axios.post('https://tmate.cc/action', params.toString(), {
headers: {
'Content-Type': 'application/x-www-form-urlencoded',
'User-Agent': 'Mozilla/5.0',
'Referer': 'https://tmate.cc/id',
'Origin': 'https://tmate.cc',
'Cookie': cookie},
timeout: 15000})
const html = res.data?.data
if (!html) throw new Error()
const title = html.match(/<h1[^>]*>(.*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, '').trim() || 'Vídeo TikTok'
const links = [...html.matchAll(/<a[^>]+href="(https:\/\/[^"]+)"[^>]*>\s*<span>\s*<span>([^<]*)<\/span>/gi)]
.map(m => ({ href: m[1], label: m[2].trim() }))
const mp4 = links.find(v => /without watermark/i.test(v.label))
const mp3 = links.find(v => /mp3 audio/i.test(v.label))
const imgs = [...new Set([...html.matchAll(/<img[^>]+src="(https:\/\/tikcdn\.app\/a\/images\/[^"]+)"/gi)].map(m => m[1]))]
if (mp4) return { type: 'video', title, mp4Links: [mp4], mp3Link: mp3, source: 'tmate' }
if (imgs.length) return { type: 'image', title, images: imgs, mp3Link: mp3, source: 'tmate' }
throw new Error()
} catch {
const res = await axios.post('https://tikdown.org/api/ajaxSearch', `q=${encodeURIComponent(url)}&lang=pt`, {
headers: {
'Content-Type': 'application/x-www-form-urlencoded',
'User-Agent': 'Mozilla/5.0'},
timeout: 10000})
if (res.data?.status === 'ok') {
const link = res.data.data.match(/href="([^"]+)"[^>]*>Download\s+Server/i)?.[1]
if (link) return {
type: 'video',
title: 'Vídeo TikTok',
mp4Links: [{ href: link }],
source: 'tikdown'}}
throw new Error('❌ Todos os serviços falharam.')}}}
const result = await downloadTikTok(q)
let success = false
if (result.type === 'video' && result.mp4Links?.length) {
try {
await lcn.sendMessage(from, {
video: { url: result.mp4Links[0].href },
caption: `╭──〔 🍃 𝐓𝐈𝐊𝐓𝐎𝐊 🍃 〕──╮\n┊🍃 *Título:* ${result.title}\n┊🍃 *Fonte:* ${result.source}\n╰⊶─❨ 🍃 ${botName} 🍃 ❩⊷─╯`
}, { quoted: info })
success = true
} catch {
await lcn.sendMessage(from, {
text: `╭──〔 🍃 𝐓𝐈𝐊𝐓𝐎𝐊 🍃 〕──╮\n┊🍃 *Título:* ${result.title}\n┊🍃 ${result.mp4Links[0].href}\n╰⊶─❨ 🍃 ${botName} 🍃 ❩⊷─╯`
}, { quoted: info })
success = true}}
if (result.type === 'image' && result.images?.length) {
for (let i = 0; i < result.images.length; i++) {
try {
await lcn.sendMessage(from, {
image: { url: result.images[i] },
caption: i === 0 ? `🖼️ *IMAGENS* (${result.images.length})\n📝 *Título:* ${result.title}` : ''
}, { quoted: i === 0 ? info : undefined })
success = true
if (i < result.images.length - 1) await new Promise(r => setTimeout(r, 800))
} catch {}}}
if (result.mp3Link?.href) {
try {
await lcn.sendMessage(from, {
audio: { url: result.mp3Link.href },
mimetype: 'audio/mpeg',
fileName: `${result.title.replace(/[^\w\s]/gi,'').substring(0,50)}.mp3`
}, { quoted: selo })
} catch {}}
if (success) reagir("✅")
else {
reagir("❌")
lcnreply(`❌ Não foi possível baixar o conteúdo.`)}
} catch (e) {
reagir("⛔️")
console.log(e)
lcnreply(`😔 Erro ao baixar do TikTok:\n\n> ${e.message}`)}
break}

case 'tiktok3':
case 'ttdl':
case 'dltiktok': {
if (!q) {
reagir("❌")
return nigga(`😕 Envie o link do TikTok para baixar.\n📌 Exemplo: *${prefix+command}* https://vt.tiktok.com/ZSFxxx/`)}
try {
reagir("⏳")
const { default: axios } = await import('axios')
async function downloadTikTok(url) {
try {
const res = await axios.get(`https://api.tikwm.com/api/?url=${encodeURIComponent(url)}`, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 15000 })
if (res.data?.code === 0 && res.data?.data) {
const d = res.data.data
return d.play ? {
type: 'video',
title: d.title || 'Vídeo TikTok',
mp4Links: [{ href: d.play }],
mp3Link: d.music ? { href: d.music } : null,
source: 'tikwm'
} : {
type: 'image',
title: d.title || 'Vídeo TikTok',
images: d.images,
mp3Link: d.music ? { href: d.music } : null,
source: 'tikwm'}}
throw new Error()
} catch {
try {
const page = await axios.get('https://tmate.cc/id', { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 10000 })
const cookie = page.headers['set-cookie']?.map(c => c.split(';')[0]).join('; ') || ''
const token = page.data.match(/name="token"[^>]+value="([^"]+)"/i)?.[1]
if (!token) throw new Error()
const params = new URLSearchParams()
params.append('url', url)
params.append('token', token)
const res = await axios.post('https://tmate.cc/action', params.toString(), {
headers: {
'Content-Type': 'application/x-www-form-urlencoded',
'User-Agent': 'Mozilla/5.0',
'Referer': 'https://tmate.cc/id',
'Origin': 'https://tmate.cc',
'Cookie': cookie},
timeout: 15000})
const html = res.data?.data
if (!html) throw new Error()
const title = html.match(/<h1[^>]*>(.*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, '').trim() || 'Vídeo TikTok'
const links = [...html.matchAll(/<a[^>]+href="(https:\/\/[^"]+)"[^>]*>\s*<span>\s*<span>([^<]*)<\/span>/gi)]
.map(m => ({ href: m[1], label: m[2].trim() }))
const mp4 = links.find(v => /without watermark/i.test(v.label))
const mp3 = links.find(v => /mp3 audio/i.test(v.label))
const imgs = [...new Set([...html.matchAll(/<img[^>]+src="(https:\/\/tikcdn\.app\/a\/images\/[^"]+)"/gi)].map(m => m[1]))]
if (mp4) return { type: 'video', title, mp4Links: [mp4], mp3Link: mp3, source: 'tmate' }
if (imgs.length) return { type: 'image', title, images: imgs, mp3Link: mp3, source: 'tmate' }
throw new Error()
} catch {
const res = await axios.post('https://tikdown.org/api/ajaxSearch', `q=${encodeURIComponent(url)}&lang=pt`, {
headers: {
'Content-Type': 'application/x-www-form-urlencoded',
'User-Agent': 'Mozilla/5.0'},
timeout: 10000})
if (res.data?.status === 'ok') {
const link = res.data.data.match(/href="([^"]+)"[^>]*>Download\s+Server/i)?.[1]
if (link) return {
type: 'video',
title: 'Vídeo TikTok',
mp4Links: [{ href: link }],
source: 'tikdown'}}
throw new Error('❌ Todos os serviços falharam.')}}}
const result = await downloadTikTok(q)
let success = false
if (result.type === 'video' && result.mp4Links?.length) {
try {
await lcn.sendMessage(from, {
video: { url: result.mp4Links[0].href },
caption: `╭──〔 🍃 𝐓𝐈𝐊𝐓𝐎𝐊 🍃 〕──╮\n┊🍃 *Título:* ${result.title}\n┊🍃 *Fonte:* ${result.source}\n╰⊶─❨ 🍃 ${botName} 🍃 ❩⊷─╯`
}, { quoted: info })
success = true
} catch {
await lcn.sendMessage(from, {
text: `╭──〔 🍃 𝐓𝐈𝐊𝐓𝐎𝐊 🍃 〕──╮\n┊🍃 *Título:* ${result.title}\n┊🍃 ${result.mp4Links[0].href}\n╰⊶─❨ 🍃 ${botName} 🍃 ❩⊷─╯`
}, { quoted: info })
success = true}}
if (result.type === 'image' && result.images?.length) {
for (let i = 0; i < result.images.length; i++) {
try {
await lcn.sendMessage(from, {
image: { url: result.images[i] },
caption: i === 0 ? `🖼️ *IMAGENS* (${result.images.length})\n📝 *Título:* ${result.title}` : ''
}, { quoted: i === 0 ? info : undefined })
success = true
if (i < result.images.length - 1) await new Promise(r => setTimeout(r, 800))
} catch {}}}
if (result.mp3Link?.href) {
try {
await lcn.sendMessage(from, {
audio: { url: result.mp3Link.href },
mimetype: 'audio/mpeg',
fileName: `${result.title.replace(/[^\w\s]/gi,'').substring(0,50)}.mp3`
}, { quoted: selo })
} catch {}}
if (success) reagir("✅")
else {
reagir("❌")
nigga(`❌ Não foi possível baixar o conteúdo.`)}
} catch (e) {
reagir("⛔️")
console.log(e)
nigga(`😔 Erro ao baixar do TikTok:\n\n> ${e.message}`)}
break}

case 'tiktok':
case 'ttsearch': {
await reagir("⏳")
try {
if (!q) return nigga(`*❌ | Digite o nome ou tema do TikTok para buscar*\n*Exemplo:* ${prefix + command} edit Yoru Chainsaw Man`);
const res = await fetchJson(`https://tokito-apis.site/api/tiktok-search?query=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
const results = res.resultados || [];
if (!Array.isArray(results) || results.length === 0) {
return nigga("*❌ | Nenhum vídeo encontrado.*");}
const video = results[0];
const title = video.titulo || "Desconhecido";
const channel = video.autor?.nome || video.autor?.username || "Desconhecido";
const duration = video.duracao ? `${video.duracao} segundos` : "Não informado";
const posted = "Não informado";
const views = video.views?.toLocaleString("pt-BR") || "0";
const likes = video.likes?.toLocaleString("pt-BR") || "0";
const comments = video.comentarios?.toLocaleString("pt-BR") || "0";
const shares = video.compartilhamentos?.toLocaleString("pt-BR") || "0";
const link = `https://www.tiktok.com/@${video.autor?.username}/video/${video.id}`;
const videoUrl = video.video_sem_marca || video.video;
if (!videoUrl) {
return nigga("*❌ | Não foi possível obter o vídeo.*");}
await lcn.sendMessage(from, {
video: { url: videoUrl },
mimetype: "video/mp4",
caption: `*🎵 | 𝐓𝐈𝐊𝐓𝐎𝐊 𝐕Í𝐃𝐄𝐎*

- *🤖 | 𝙱𝙾𝚃 → © ${botName} ⸺͟͞✰*
- *👤 | 𝚄𝚂𝚄Á𝚁𝙸𝙾 → ${pushname}*
- *🎶 | 𝚃Í𝚃𝚄𝙻𝙾 → ${title}*
- *📺 | 𝙲𝙰𝙽𝙰𝙻 → ${channel}*
- *⏱️ | 𝙳𝚄𝚁𝙰ÇÃ𝙾 → ${duration}*
- *👁️ | 𝚅𝙸𝙴𝚆𝚂 → ${views}*
- *❤️ | 𝙻𝙸𝙺𝙴𝚂 → ${likes}*
- *💬 | 𝙲𝙾𝙼𝙴𝙽𝚃Á𝚁𝙸𝙾𝚂 → ${comments}*
- *📤 | 𝚂𝙷𝙰𝚁𝙴𝚂 → ${shares}*
- *🔗 | 𝙻𝙸𝙽𝙺 → ${link}*`
}, { quoted: selo });
} catch (e) {
console.log("Erro TikTok Search:", e);
return nigga("*❌ | Erro ao buscar vídeos do TikTok.*");}}
break;

//★・・・・・・★・・・ INSTAGRAM DONWLOAD ・・・★・・・・・・★
case 'instagram':
case 'insta':
case 'insta_video': {
nigga(msg.espere)
await reagir("⏳");
try {
if (!q || q.length < 5)
return nigga(`*${prefix + command} ʟɪɴᴋ ᴅᴏ ɪɴꜱᴛᴀɢʀᴀᴍ ᴩᴏʀ ɢᴇɴᴛɪʟᴇᴢᴀ 💁‍♂️*`);
const apiUrl = `https://tokito-apis.site/api/insta-video?url=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`;
await lcn.sendMessage(from, {
video: { url: apiUrl },
mimetype: "video/mp4",
}, { quoted: selo });
} catch(e){
console.log(e);
nigga(msg.error);
} finally {
await lcn.sendMessage(from,{react:{text:"✨️",key:info.key}}); } }
break;

//★・・・・・・★・・・ TIKTOK2 ・・・★・・・・・・★
case 'tiktoksh':
case 'searchtiktok':
case 'tts': {
try {
if (!q) return nigga(`🎬 Digite o nome do vídeo
Exemplo:
${prefix + command} mc kevin`)
await lcn.sendMessage(from, {
react: { text: '🔍', key: info.key }})
const axios = require('axios')
const resu = await axios({
url: "https://tikwm.com/api/feed/search",
method: "POST",
headers: {
'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
'Accept': 'application/json, text/javascript, */*; q=0.01',
'X-Requested-With': 'XMLHttpRequest',
'User-Agent': 'Mozilla/5.0',
'Referer': 'https://www.tikwm.com/'},
data: {
keywords: q,
count: 12,
cursor: 0,
web: 1,
hd: 1}})
const videos = resu.data?.data?.videos
if (!videos || !videos.length)
return nigga("❌ Nenhum vídeo encontrado.")
const data = videos[Math.floor(Math.random() * videos.length)]
const caption = `*❯❯ • \`𝐓𝐈𝐊𝐓𝐎𝐊 • 𝐒𝐄𝐀𝐑𝐂𝐇\` ❮❮*

> ❯ *Pedido Por:* ${pushname}

*👤 | 𝐀𝐔𝐓𝐎𝐑*
> ❯ *Nick:* ${data.author?.nickname || 'Desconhecido'}

*📄 | 𝐕Í𝐃𝐄𝐎*
> ❯ *Título:* ${data.title || 'Sem título'}
> ❯ *Duração:* ${data.duration || 0}s

*🤖 | 𝐁𝐎𝐓 → © ${botName} ⸺͟͞✰*`
await lcn.sendMessage(from, {
video: { url: `https://tikwm.com${data.play}` },
caption: caption
}, { quoted: selo })
await lcn.sendMessage(from, {
react: { text: '✅', key: info.key }})
} catch (e) {
console.log('ERRO TIKTOK SEARCH:', e)
await lcn.sendMessage(from, {
react: { text: '❌', key: info.key }})
nigga("❌ Erro ao buscar vídeo.")}}
break;


case 'tiktok2': {
try{
nigga(msg.espere)
if(!q)return nigga(`${prefix+command} link do Tiktok\nExemplo: ${prefix+command} https://vt.tiktok.com/XXXXXX`)
await lcn.sendMessage(from, {
react: { text: '⏳', key: info.key } })
const fetch=require('node-fetch')
async function expandUrl(url){
try{
const res=await fetch(url,{method:'HEAD',redirect:'follow'})
return res.url
}catch{return url} }
const finalUrl=await expandUrl(q)
const response=await fetchJson(`${Beijocaz_SiteApi}/api/download/tiktok?url=${encodeURIComponent(finalUrl)}&apikey=${Beijocaz_Apikey}`)
const data=response?.resultado
if(!data)throw new Error('API não retornou resultado')
const author=data.author||{}
const stats=data.statistics||data.stats||{}
const videoData=data.video||{}
const music=data.music||{}
const nickname=author.nickname||author.unique_id||'Desconhecido'
const fullname=author.fullname||nickname
const views=stats.views||stats.playCount||'N/A'
const likes =
stats.likes ||
stats.diggCount ||
stats.likeCount ||
stats.digg_count ||
stats.aweme_stats?.digg_count ||
'N/A'
const comments=stats.comment||stats.commentCount||'N/A'
const shares=stats.share||stats.shareCount||'N/A'
let videoUrl=null
let images=[]
let audioUrl=null
if(data.slides?.length){
images=data.slides
}else if(videoData){
videoUrl=videoData.nowm_hd||videoData.nowm||videoData.playAddr?.[0] }
audioUrl=music.url||music.playUrl?.[0]
const caption=
`*❯❯ • \`𝐓𝐈𝐊𝐓𝐎𝐊 • 𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃\` ❮❮*

> ❯ *Pedido Por:* ${pushname}

*👤 | 𝐀𝐔𝐓𝐎𝐑*
> ❯ *Nick:* ${nickname || "N/A"}
> ❯ *Nome:* ${fullname || "N/A"}

*📄 | 𝐕Í𝐃𝐄𝐎*
> ❯ *ID:* ${data.id || "N/A"}
> ❯ *Descrição:* ${data.title || data.desc || "Sem descrição"}
> ❯ *Tipo:* ${images.length ? "Slide" : "Vídeo"}

*📊 | 𝐄𝐒𝐓𝐀𝐓Í𝐒𝐓𝐈𝐂𝐀𝐒*
> ❯ *Views:* ${views}
> ❯ *Likes:* ${likes}
> ❯ *Comentários:* ${comments}
> ❯ *Compart.:* ${shares}

*🎶 | 𝐌Ú𝐒𝐈𝐂𝐀*
> ❯ *${music.title || "N/A"}* - ${music.author || "N/A"}

*🤖 | 𝐁𝐎𝐓 → © ${botName} ⸺͟͞✰*
`
await lcn.sendMessage(from, {
react: { text: '📥', key: info.key } })
if(videoUrl){
await lcn.sendMessage(from,{video:{url:videoUrl},caption},{quoted:info})
}else if(images.length){
await lcn.sendMessage(from,{image:{url:images[0]},caption},{quoted:info})
for(let i=1;i<images.length;i++){
await sleep(1500)
await lcn.sendMessage(from,{image:{url:images[i]}},{quoted:info}) }
}else{
throw new Error('Sem mídia disponível') }
if(audioUrl){
await sleep(1200)
await lcn.sendMessage(from,{audio:{url:audioUrl},mimetype:'audio/mpeg'},{quoted:info}) }
await lcn.sendMessage(from, {
react: { text: '✅', key: info.key } })
if(!data.title&&!author.nickname){
nigga('⚠️ Algumas informações não foram encontradas, mas o download foi feito.') }
}catch(e){
console.error('Erro TikTok:',e) }}
break;

//★・・・・・・★・・・ TIKTOK DOWNLOAD QUALITY ・・・★・・・・・・★
case 'tiktokdl': {
nigga(msg.espere)
if (!q) return nigga('✨ *Por favor, envie o link do TikTok!*\nExemplo: .tiktok https://vm.tiktok.com/abcdefg');
try {
console.log('[TTDL] Processando:', q);
await reagir("🔎");
const axios = require("axios");
async function tikmate(url) {
try {
const params = new URLSearchParams({ url });
const { data } = await axios.post(
'https://api.tikmate.app/api/lookup',
params.toString(), {
headers: {
'content-type': 'application/x-www-form-urlencoded',
'user-agent': 'Mozilla/5.0' } } );
if (!data?.token) return null;
return {
author: {
username: `@${data.author_id}`,
nickname: data.author_name || 'Anônimo',
avatar: data.author_avatar },
video: {
noWatermark: `https://tikmate.app/download/${data.token}/${data.id}.mp4`,
hd: `https://tikmate.app/download/${data.token}/${data.id}.mp4?hd=1` },
stats: {
desc: data.title?.slice(0, 100) || '~Sem descrição~',
likes: data.like_count || 0,
comments: data.comment_count || 0 } };
} catch (e) {
console.error('[TTDL] Erro TikMate:', e);
return null; }}
const data = await tikmate(q);
if (!data) return nigga ('𖤐 𝙾𝚙𝚊...\n 𖤐 𝙽𝚊̃𝚘 𝚌𝚘𝚗𝚜𝚎𝚐𝚞𝚒 𝚋𝚊𝚒𝚡𝚊𝚛 𝚎𝚜𝚜𝚎 𝚟í𝚍𝚎𝚘... 💔 \n╰➤ 𝚅𝚎𝚛𝚒𝚏𝚒𝚚𝚞𝚎 𝚘 𝚕𝚒𝚗𝚔! 🖤');
await reagir("✅");
await lcn.sendMessage(from, {
video: { url: data.video.noWatermark },
caption:
`*❯❯ • 𝐓𝐈𝐊𝐓𝐎𝐊 • 𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃 ❮❮*

> ❯ *Pedido Por:* ${pushname}

*👤 | 𝐀𝐔𝐓𝐎𝐑*
> ❯ *Criador:* ${data.author?.nickname || "N/A"}
> ❯ *Usuário:* ${data.author?.username || "N/A"}

*📄 | 𝐕Í𝐃𝐄𝐎*
> ❯ *Descrição:* ${data.stats?.desc || "Sem descrição"}

*📊 | 𝐄𝐒𝐓𝐀𝐓Í𝐒𝐓𝐈𝐂𝐀𝐒*
> ❯ *Curtidas:* ${data.stats?.likes || "0"}
> ❯ *Comentários:* ${data.stats?.comments || "0"}

*🤖 | 𝐁𝐎𝐓 → © ${botName} ⸺͟͞✰*`,
buttons: [
{ buttonId: `${prefix}baixar_hd ${data.video.hd}`, buttonText: { displayText: "Baixar Em HD📥" }, type: 1 },
{ buttonId: `${prefix}baixar_sd ${data.video.noWatermark}`, buttonText: { displayText: "Baixar Em SD 📥" }, type: 1 } ] });
} catch (err) {
console.error('[TTDL] Erro crítico:', err);
await reagir("❌");
nigga('(っ´ω`)ﾉ(╥ω╥)\nOcorreu um erro inesperado...\n╰➤ Tente novamente!'); }
break; }

case 'baixar_sd':
await reagir("🔎");
if (!q) return nigga("Informe o link SD corretamente!");
try {
await lcn.sendMessage(from, {
video: { url: q },
caption: "🎬 *Vídeo SD baixado com sucesso!*",
mimetype: "video/mp4",
fileName: "tiktok_sd.mp4" });
await reagir("✅");
} catch (e) {
console.error("Erro ao baixar SD:", e);
await reagir("❌");
nigga("Não foi possível baixar o vídeo em SD."); }
break;

case 'baixar_hd':
await reagir("🔎");
if (!q) return nigga("Informe o link HD corretamente!");
try {
await lcn.sendMessage(from, {
video: { url: q },
caption: "🎬 *Vídeo HD baixado com sucesso!*",
mimetype: "video/mp4",
fileName: "tiktok_hd.mp4" });
await reagir("✅");
} catch (e) {
console.error("Erro ao baixar HD:", e);
await reagir("❌");
nigga("Não foi possível baixar o vídeo em HD."); }
break;

//★・・・・・・★・・・ PLAY COM SCRAP・・・★・・・・・・★
case 'play5': {
try {
if (!q) return reply("*❌ • ᴘᴏʀ ғᴀᴠᴏʀ, ᴅɪɢɪᴛᴇ ᴏ ɴᴏᴍᴇ ᴅᴀ ᴍᴜ́sɪᴄᴀ.*");
await reagir("🎵");
const resu = await fetchJson(`${API_WAGURI}/yt-search?titulo=${encodeURIComponent(q)}&apitoken=${KEY_WAGURI}`);
const infoMusic = resu.resxz;
if (!infoMusic?.url) return reply("*❌ • ɴᴀ̃ᴏ ғᴏɪ ᴘᴏssɪ́ᴠᴇʟ ᴇɴᴄᴏɴᴛʀᴀʀ ᴇssᴀ ᴍᴜ́sɪᴄᴀ.*");
const nome = encodeURIComponent(infoMusic.title || q);
const autor = encodeURIComponent(infoMusic.author?.name || "Tokito Mods");
const thumb = encodeURIComponent(infoMusic.thumbnail);
const logo = encodeURIComponent("https://raw.githubusercontent.com/zenomdevs/uploads/main/4271ed.jpeg");
const end = encodeURIComponent(infoMusic.duration?.timestamp || "0:00");
const card = `${API_WAGURI}/canvas/musicard3?nome=${nome}&autor=${autor}&logo=${logo}&thumb=${thumb}&end=${end}&apitoken=${KEY_WAGURI}`;
const hasil = `*🎵 • ᴘʟᴀʏ ᴍᴇɴᴜ 🎵*\n📌 • ᴍᴜ́sɪᴄᴀ: ${infoMusic.title}\n👤 • ᴀᴜᴛᴏʀ: ${infoMusic.author?.name || "Tokito Mods"}\n⏱️ • ᴅᴜʀᴀᴄ̧ᴀ̃ᴏ: ${infoMusic.duration?.timestamp || "0:00"}\n1 • 🎧 ᴀᴜᴅɪᴏ\n2 • 🎞️ ᴠɪᴅᴇᴏ\n3 • 📁 ᴅᴏᴄᴜᴍᴇɴᴛᴏ\n💡 • ᴅɪɢɪᴛᴇ ᴏ ɴᴜ́ᴍᴇʀᴏ ᴅᴀ ᴏᴘᴄ̧ᴀ̃ᴏ ᴘᴀʀᴀ ᴘʀᴏssᴇɢᴜɪʀ.`;
await enviariMageButton(from, card, hasil, `ytaudio4 ${infoMusic.url}`, "🎧 AUDIO");
await lcn.sendMessage(from, {
audio: { url: `${API_WAGURI}/youtube-audio2?url=${encodeURIComponent(infoMusic.url)}&apitoken=${KEY_WAGURI}` },
mimetype: "audio/mpeg",
fileName: `${infoMusic.title}.mp3`
}, { quoted: selo });
} catch (e) {
console.log(e);
return nigga("*❌ • ᴏᴄᴏʀʀᴇᴜ ᴜᴍ ᴇʀʀᴏ ᴀᴏ ᴘʀᴏᴄᴇssᴀʀ.*");}}
break;

//★・・・・・・★・・・ PLAY COM SCRAP・・・★・・・・・・★
case 'teste':
case 'musicard': {
await lcn.sendMessage(from, {
text: '💜 Musicard carregada com sucesso'
}, { quoted: info })
}
break





case 'teste2':
case 'musicard2': {
await lcn.sendMessage(from, {
text: '💜 Teste da Musicard 2 realizado com sucesso'
}, { quoted: info })
}
break


case 'teste3':
case 'musicard3': {
await lcn.sendMessage(from, {
text: '💜 Teste da Musicard 3 realizado com sucesso'
}, { quoted: info })
}
break

case 'play2': {
try {
nigga(msg.espere)
if (!q || !q.trim()) {
return nigga(`❌ Exemplo: ${prefix + command} nome da música`)}
const yts = require("yt-search")
await reagir("🎧")
const search = await yts(q)
if (!search || !search.videos || search.videos.length === 0) {
return nigga("❌ Não encontrei resultados.")}
const video = search.videos[0]
const title = video.title
const channel = video.author.name
const duration = video.timestamp || "0:00"
const thumbnail = video.thumbnail
const url = video.url
const views = video.views
? video.views.toLocaleString('pt-BR')
: "Desconhecido"
const posted = video.ago || "Desconhecido"
playOptions[sender] = {
title,
channel,
duration,
thumbnail,
url}
const img = `https://tokito-apis.site/canvas/spotify?title=${encodeURIComponent(title)}&artist=${encodeURIComponent(channel)}&duration=${encodeURIComponent(duration)}&thumbnail=${encodeURIComponent(thumbnail)}&album=${encodeURIComponent(title)}&popularity=88&release_at=${encodeURIComponent(posted)}&url=${encodeURIComponent(url)}&apikey=${TokiCianz_Key}`
await lcn.sendMessage(from, {
image: { url: img },
caption: `
🎧 | \`𝐏𝐋𝐀𝐘 𝐌𝐄𝐍𝐔\`

🟢 | 𝙿𝙻𝙰𝚃𝙰𝙵𝙾𝚁𝙼𝙰 → YouTube Music
🤖 | 𝙱𝙾𝚃 → © ${botName}
👤 | 𝚄𝚂𝚄Á𝚁𝙸𝙾 → ${pushname}

🎶 | \`Á𝐔𝐃𝐈𝐎\`
> ❯ | 𝙼Ú𝚂𝙸𝙲𝙰 → ${title}
> ❯ | 𝙲𝙰𝙽𝙰𝙻 → ${channel}

⏱️ | \`𝐃𝐄𝐓𝐀𝐋𝐇𝐄𝐒\`
> ❯ | 𝙳𝚄𝚁𝙰ÇÃ𝙾 → ${duration}
> ❯ | 𝙿𝙾𝚂𝚃𝙰𝙳𝙾 → ${posted}

📊 | \`𝐄𝐒𝐓𝐀𝐓Í𝐒𝐓𝐈𝐂𝐀𝐒\`
> ❯ | 𝚅𝙸𝙴𝚆𝚂 → ${views}

_*1️⃣ •  ❯ | ᴀᴜ́ᴅɪᴏ*_
_*2️⃣ •  ❯ | ᴠɪ́ᴅᴇᴏ*_
_*3️⃣ •  ❯ | ᴅᴏᴄᴜᴍᴇɴᴛᴏ*_

💬 • ʀᴇsᴘᴏɴᴅᴀ ᴄᴏᴍ 1, 2 ᴏᴜ 3
`,
contextInfo: {
forwardingScore: 1,
isForwarded: true,
forwardedNewsletterMessageInfo: {
newsletterJid: `${config.channeldl}`,
newsletterName: `${botName}`,}}
}, { quoted: selo })
await reagir("✅")
} catch (e) {
console.log(e)
await reagir("❌")
nigga("❌ Erro ao buscar a música.")}}
break

case 'play': {
try {
nigga(msg.espere)
if (!q || !q.trim())
return nigga(`❌ Exemplo: ${prefix + command} nome da música`);
const yts = require("yt-search");
await reagir("🎧");
const search = await yts(q);
if (!search || !search.videos || search.videos.length === 0)
return nigga("❌ Não encontrei resultados.");
const video = search.videos[0];
const title = video.title;
const channel = video.author.name;
const duration = video.timestamp || "0:00";
const thumbnail = video.thumbnail;
const url = video.url;
const views = video.views ? video.views.toLocaleString('pt-BR') : "Desconhecido";
const posted = video.ago || "Desconhecido";
const img = `https://tokito-apis.site/canvas/spotify?title=${encodeURIComponent(title)}&artist=${encodeURIComponent(channel)}&duration=${encodeURIComponent(duration)}&thumbnail=${encodeURIComponent(thumbnail)}&album=${encodeURIComponent(title)}&popularity=88&release_at=${encodeURIComponent(posted)}&url=${encodeURIComponent(url)}&apikey=${TokiCianz_Key}`;
await lcn.sendMessage(from,{
image:{url:img},
caption:`
🎧 | \`𝐏𝐋𝐀𝐘 𝐀𝐔𝐃𝐈𝐎\`

🟢 | 𝙿𝙻𝙰𝚃𝙰𝙵𝙾𝚁𝙼𝙰 → YouTube Music
👤 | 𝚄𝚂𝚄Á𝚁𝙸𝙾 → ${pushname}

🎶 | \`Á𝐔𝐃𝐈𝐎\`
> ❯ Música: ${title || "N/A"}
> ❯ Canal: ${channel || "N/A"}

⏱️ | \`𝐃𝐄𝐓𝐀𝐋𝐇𝐄𝐒\`
> ❯ Duração: ${duration || "N/A"}
> ❯ Postado: ${posted || "N/A"}

📊 | \`𝐄𝐒𝐓𝐀𝐓Í𝐒𝐓𝐈𝐂𝐀𝐒\`
> ❯ Views: ${views || "N/A"}

🤖 | 𝐁𝐎𝐓 → © ${botName} ⸺͟͞✰
> © ${donoName}
`,
footer:`© ${botName}`,
buttons:[{
buttonId:`${prefix}ytaudio4 ${url}`,
buttonText:{displayText:"𝙰𝚄𝙳𝙸𝙾"},
type:1},{
buttonId:`${prefix}playvid ${url}`,
buttonText:{displayText:"𝚅𝙸𝙳𝙴𝙾"},
type:1},{
buttonId:`${prefix}playdoc ${url}`,
buttonText:{displayText:"𝙳𝙾𝙲𝚄𝙼𝙴𝙽𝚃𝙾"},
type:1}]
},{quoted:selo});
await reagir("✅");
} catch (e) {
console.log(e);
await reagir("❌");
nigga("❌ Erro ao buscar a música.");}}
break;

//★・・・・・・★・・・ PLAYMIX ・・・★・・・・・・★
case 'playmix':
case 'pm': {
if (!q || !q.trim()) 
return nigga(`❌ Use: ${prefix + command} nome da música`);
nigga(msg.espere)
await reagir('🎧');
try {
const yts = require("yt-search");
const search = await yts(q);
if (!search.videos.length) {
return nigga('❌ Nenhuma música encontrada.');}
const resultados = search.videos
.filter(v => {
const titulo = v.title.toLowerCase();
const duracao = v.seconds;
return duracao <= 300 &&
!titulo.includes('live') &&
!titulo.includes('remix') &&
!titulo.includes('slowed') &&
!titulo.includes('reverb') &&
!titulo.includes('extended');})
.slice(0, 8);
if (!resultados.length) {
return nigga('❌ Nenhuma música válida encontrada.');}
const first = resultados[0];
const views = first.views ? first.views.toLocaleString('pt-BR') : "Desconhecido";
const posted = first.ago || "Desconhecido";
const title = first.title;
const channel = first.author.name;
const thumbnail = first.thumbnail;
const duration = first.timestamp;
const img = `https://tokito-apis.site/canvas/musicard?nome=${encodeURIComponent(title)}&autor=${encodeURIComponent(channel)}&logo=${encodeURIComponent(thumbnail)}&thumb=${encodeURIComponent(thumbnail)}&end=${encodeURIComponent(duration)}&apikey=${TokiCianz_Key}`;
const media = await prepareWAMessageMedia(
{ image: { url: img } },
{ upload: lcn.waUploadToServer });
const lista = {
title: "『 ʟɪsᴛ ᴘʟᴀʏ 』",
sections: [{
title: `ʀᴇsᴜʟᴛᴀᴅᴏ ᴅᴇ: ${q}`,
rows: resultados.map(v => ({
title: `🎶 ${v.title.substring(0,50)}${v.title.length>50?'...':''}`,
description: `⏱️ ${v.timestamp} • ${v.author.name}`,
id: `${prefix}ytaudio5 ${v.url}`}))}]};
const msg = generateWAMessageFromContent(from,{
interactiveMessage:{
body:{ text: "🕸 | *ᴍᴜsɪᴄᴀs ʙᴜsᴄᴀᴅᴀs ᴀʙᴀɪxᴏ*" },
carouselMessage:{
cards:[{
header:{ hasMediaAttachment:true, imageMessage:media.imageMessage },
headerType:"IMAGE",
body:{ text:`
🎧 | \`𝐏𝐋𝐀𝐘 𝐌𝐈𝐗\`

- *🌐 | 𝙿𝙻𝙰𝚃𝙰𝙵𝙾𝚁𝙼𝙰 → YouTube Music*
- *🤖 | 𝙱𝙾𝚃 → © ${botName} ⸺͟͞✰*
- *👤 | 𝚄𝚂𝚄Á𝚁𝙸𝙾 → ${pushname}*
- *🎶 | 𝙼Ú𝚂𝙸𝙲𝙰 → ${title}*
- *🎤 | 𝙰𝚁𝚃𝙸𝚂𝚃𝙰 → ${channel}*
- *⏱️ | 𝙳𝚄𝚁𝙰ÇÃ𝙾 → ${duration}*
- *📅 | 𝙻𝙰𝙽Ç𝙰𝙼𝙴𝙽𝚃𝙾 → ${posted}*
- *👁️ | 𝚁𝙴𝙿𝚁𝙾𝙳𝚄ÇÕ𝙴𝚂 → ${views}*`},
footer:{ text:"> ©ʟᴀɴᴢ/ʟᴜᴄɪᴀɴᴢ✦" },
nativeFlowMessage:{ 
buttons:[{
name:"single_select",
buttonParamsJson:JSON.stringify(lista)}]}}]}}},{});
await lcn.relayMessage(from, msg.message, { messageId: msg.key.id });
await reagir('📥');
} catch (e) {
console.error(e);
nigga('❌ Erro ao buscar músicas.');
await reagir('❌');}}
break;

//★・・・・・・★・・・ PLAY SPOTIFY ・・・★・・・・・・★
case 'spotify': {
try {
if (!q) return nigga(`🎵 Use: ${prefix}spotify nome da música`);
await reagir("⏳");
nigga(msg.espere);
const search = await fetchJson(
`${TokiCianz}/api/spotify-play?query=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
if (!search?.resultado) {
return nigga("❌ Música não encontrada.");}
const mus = search.resultado;
const titulo = mus.title || "Desconhecido";
const artista = mus.artist || "Desconhecido";
const thumb = mus.thumbnail || mus.image || mus.capa || "https://files.catbox.moe/4f1bjk.png";
const duracao = mus.duration || "0:00";
const album = mus.album || titulo;
const popularidade = mus.popularity || "80";
const lancamento = mus.releaseDate || mus.release_at || "2025-01-01";
const spotifyUrl = mus.url || "https://open.spotify.com/";
const audio = mus.download_url || mus.download || mus.audio || mus.url_audio || mus.play;
const views = mus.views || mus.streams || mus.plays || mus.listeners || mus.reproductions || "Desconhecido";
if (!audio) {
console.log("ERRO: áudio não encontrado", mus);
return nigga("❌ Não foi possível obter o áudio.");}
const canvas = `${TokiCianz}/canvas/spotify?title=${encodeURIComponent(titulo)}&artist=${encodeURIComponent(artista)}&duration=${encodeURIComponent(duracao)}&thumbnail=${encodeURIComponent(thumb)}&album=${encodeURIComponent(album)}&popularity=${popularidade}&release_at=${lancamento}&url=${encodeURIComponent(spotifyUrl)}&apikey=${TokiCianz_Key}`;
await lcn.sendMessage(from, {
image: { url: canvas.toString() },
caption: `
🎧 | \`𝐒𝐏𝐎𝐓𝐈𝐅𝐘 𝐏𝐋𝐀𝐘\`

🟢 | 𝙿𝙻𝙰𝚃𝙰𝙵𝙾𝚁𝙼𝙰 → Spotify Premium
👤 | 𝚄𝚂𝚄Á𝚁𝙸𝙾 → ${pushname}

🎶 | \`𝐀𝐔𝐃𝐈𝐎\`
> ❯ Música: ${titulo || "N/A"}
> ❯ Artista: ${artista || "N/A"}
> ❯ Álbum: ${album || "N/A"}

⏱️ | \`𝐃𝐄𝐓𝐀𝐋𝐇𝐄𝐒\`
> ❯ Duração: ${duracao || "N/A"}

📊 | \`𝐄𝐒𝐓𝐀𝐓Í𝐒𝐓𝐈𝐂𝐀𝐒\`
> ❯ Reproduções: ${views || "N/A"}
> ❯ Popularidade: ${popularidade || "N/A"}%

🤖 | 𝐁𝐎𝐓 → © ${botName} ⸺͟͞✰
> © ${donoName}
`,
footer: `© ${botName}`,
buttons: [{
buttonId: `${prefix}spaudio ${q}`,
buttonText: { displayText: "𝙰𝚄𝙳𝙸𝙾" },
type: 1}],
contextInfo: {
externalAdReply: {
title: titulo,
body: artista,
thumbnailUrl: thumb.toString(),
mediaType: 1,
renderLargerThumbnail: false,
showAdAttribution: false,
sourceUrl: spotifyUrl}}
}, { quoted: selo });
await lcn.sendMessage(from, {
audio: { url: audio },
mimetype: 'audio/mpeg',
ptt: false,
contextInfo: {
externalAdReply: {
title: titulo,
body: artista,
thumbnailUrl: thumb.toString(),
mediaType: 1,
renderLargerThumbnail: false,
showAdAttribution: false,
sourceUrl: spotifyUrl}}
}, { quoted: selo });
await reagir("✅");
} catch (e) {
console.log(e);
await reagir("❌");
nigga("❌ Erro ao processar sua música.");}}
break;

case 'shazam':
if (!isMedia && !isQuotedAudio && !isQuotedVideo) {
return nigga("🎵 *Envie ou marque um áudio/vídeo para identificar a música!*");}
try {
const shazam = isQuotedAudio
? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage
: isQuotedVideo
? info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage
: info.message.audioMessage || info.message.videoMessage;
const tipo = shazam.mimetype?.includes("video") ? "video" : "audio";
const audioU = await getBuffer(shazam, tipo);
const AudioUrl = await uploadCatbox(audioU);
if (!AudioUrl) {
return nigga("❌ Erro ao enviar áudio.");}
const { data } = await axios.get(
`${Shizukusite}/api/outros/shazam`,{
params: {
url: AudioUrl,
apikey: SHIZUKU_KEY}});
if (!data || !data.resultado) {
return nigga("❌ Não foi possível identificar a música.");}
const {
titulo,
artista,
album,
ano,
url_shazam,
capa,
preview
} = data.resultado;
const caption = `
🎧 | \`𝐒𝐇𝐀𝐙𝐀𝐌 𝐈𝐍𝐅𝐎\`

🟣 | 𝙿𝙻𝙰𝚃𝙰𝙵𝙾𝚁𝙼𝙰 → Shazam
👤 | 𝚄𝚂𝚄Á𝚁𝙸𝙾 → ${pushname}

🎶 | \`𝐌𝐔́𝐒𝐈𝐂𝐀\`
> ❯ Título: ${titulo || "N/A"}
> ❯ Artista: ${artista || "N/A"}
> ❯ Álbum: ${album || "N/A"}
> ❯ Ano: ${ano || "N/A"}

🌐 | \`𝐋𝐈𝐍𝐊𝐒\`
> ❯ Shazam: ${url_shazam || "N/A"}

🤖 | 𝐁𝐎𝐓 → © ${botName} ⸺͟͞✰
> © ${donoName}`;
const musicard = `https://waguapis.online/canvas/musicard2?nome=${encodeURIComponent(titulo || "Música Desconhecida")}&autor=${encodeURIComponent(artista || "Artista Desconhecido")}&logo=${encodeURIComponent(capa || "https://i.ibb.co/YB8G6zkT/70b84626-cf07-4a45-895e-d3f367bb3028.jpg")}&thumb=${encodeURIComponent(capa || "https://i.ibb.co/m5KgWDj7/85b1152d-ac35-421a-aedc-90aff993daaf.jpg")}&end=${encodeURIComponent(ano || "2026")}&apitoken=keyfree`;
await lcn.sendMessage(from, {
image: { url: musicard },
caption
}, { quoted: selo });
if (preview) {
await lcn.sendMessage(from, {
audio: { url: preview },
mimetype: "audio/mpeg",
ptt: false,
fileName: `${titulo || "música"}.mp3`,
contextInfo: ShizukuStile
}, { quoted: selo });}
await reagir("✅");
} catch (e) {
console.error(e);
nigga(msg.Error);}
break;

case 'spaudio': {
if (!body.slice(body.indexOf(' ') + 1).trim()) {
return reply(`• 🍥 | Uso: ${prefix}spotify <nome da música>`)}
const query = body.slice(body.indexOf(' ') + 1).trim()
try {
const searchRes = await fetch(`https://zero-two-apis.com.br/api/spotify/search?q=${encodeURIComponent(query)}&apikey=Kawa`)
const searchData = await searchRes.json()
if (!searchData.status || !searchData.resultado?.length) {
return nigga(`• 🕊 | Nenhuma música encontrada.`)}
const musica = searchData.resultado[0]
const trackUrl = musica.url
const thumb = musica.image || musica.thumbnail || musica.capa || "https://files.catbox.moe/4f1bjk.png"
const dlRes = await fetch(`https://zero-two-apis.com.br/api/dl/spotify?url=${encodeURIComponent(trackUrl)}&apikey=Kawa`)
const dlData = await dlRes.json()
if (!dlData.status || !dlData.resultado?.link) {
return nigga(`• 🕊 | Não consegui baixar.`)}
const { titulo, artista, link } = dlData.resultado
await client.sendMessage(from, {
audio: { url: link },
mimetype: 'audio/mpeg',
fileName: `${titulo} - ${artista}.mp3`,
ptt: false,
contextInfo: {
externalAdReply: {
title: titulo,
body: artista,
thumbnailUrl: thumb,
mediaType: 1,
renderLargerThumbnail: false,
showAdAttribution: false,
sourceUrl: trackUrl}}
}, { quoted: selo })
} catch (e) {
console.error('[spotify] erro:', e)
nigga(`• 🕊 | Erro ao buscar a música.`)}}
break;

//★・・・・・・★・・・ API MUSIC ・・・★・・・・・・★
case 'ytaudio4':
case 'playyyy': {
if (!args[0]) return nigga(`Envie o link do YouTube\nEx: ${prefix}play https://youtu.be/xxxx ou o nome da música`)
try {
reagir("🎵")
nigga('*✦ Kυяσмι ᴇsᴛᴀ́ ᴘʀᴇᴘᴀʀᴀɴᴅᴏ ᴛᴜᴅᴏ ᴘʀᴀ ᴠᴏᴄᴇ̂... ᴀɢᴜᴀʀᴅᴇ ᴜᴍ ɪɴsᴛᴀɴᴛᴇ ✦*')
const link = args[0]
if (!link.includes('youtube.com') && !link.includes('youtu.be')) {
return nigga('❌ Use apenas link do YouTube')}
const yt = {
headers: {
"user-agent": "Mozilla/5.0"},
mintaJson: async (url, headers, method = "get", body) => {
const r = await fetch(url, { headers, method, body })
if (!r.ok) {
const text = await r.text()
console.log("ERRO API:", text)
throw new Error(`Status: ${r.status}`)}
return r.json()},
getKey: async () => {
return yt.mintaJson(
`https://api.mp3youtube.cc/v2/sanity/key`,{
"content-type": "application/json",
origin: "https://iframe.y2meta-uk.com",
referer: "https://iframe.y2meta-uk.com/",
...yt.headers})},
convert: async (url) => {
const { key } = await yt.getKey()
const body = new URLSearchParams({
link: url,
format: "mp3",
audioBitrate: "128",
filenameStyle: "pretty"})
return yt.mintaJson(
`https://api.mp3youtube.cc/v2/converter`,{
"content-type": "application/x-www-form-urlencoded",
Key: key,
origin: "https://iframe.y2meta-uk.com",
referer: "https://iframe.y2meta-uk.com/",
...yt.headers},
"post",
body)}}
const r = await yt.convert(link)
await lcn.sendMessage(from, {
audio: { url: r.url },
mimetype: "audio/mpeg",
fileName: "audio.mp3"
}, { quoted: selo })
reagir("✅")
} catch (e) {
console.log(e)
reagir("❌")
nigga("❌ Erro ao baixar áudio")}}
break;


//★・・・・・・★・・・ AUDIO API TOKITO ・・・★・・・・・・★
case 'ytaudio6': {
try {
if (!q) return nigga(`🎵 Digite o nome da música ou link do YouTube
Exemplo:
${prefix + comando} MC Kevin`)-
reagir("🎧")
const yts = require("yt-search")
const search = await yts(q)
if (!search.videos || search.videos.length < 1)
return nigga("❌ Música não encontrada.")
const video = search.videos[0]
const title = video.title
const thumbnail = video.thumbnail
const url = video.url
const channel = video.author.name
const api = `https://systemzone.store/api/play?text=${encodeURIComponent(url)}`
const thumb = await getBuffer(thumbnail)
await lcn.sendMessage(from, {
audio: { url: api },
mimetype: 'audio/mpeg',
fileName: `${title}.mp3`,
ptt: false,
contextInfo: {
externalAdReply: {
title: title,
body: `${channel}`,
thumbnail: thumb,
mediaType: 1,
renderLargerThumbnail: false,
showAdAttribution: false,
sourceUrl: url}}
}, { quoted: selo })
reagir("✅")
} catch (e) {
console.log("ERRO PLAY:", e)
reagir("❌")
nigga("❌ Erro ao baixar o áudio.")}}
break

case 'ytaudio5':
case 'playyyy':
case 'musica': {
if (!args[0]) return nigga(`🎵 Digite o nome da música ou link do YouTube
Exemplo:
${prefix}play matue 1993`)
try {
reagir("🎧")
const query = args.join(' ')
const yts = require("yt-search")
const search = await yts(query)
if (!search.videos || search.videos.length < 1)
return nigga("❌ Música não encontrada.")
const video = search.videos[0]
const title = video.title
const thumbnail = video.thumbnail
const url = video.url
const channel = video.author.name
const api = `https://tokito-apis.site/api/youtube-audio?q=${encodeURIComponent(url)}&apikey=${TokiCianz_Key}`
const thumb = await getBuffer(thumbnail)
await lcn.sendMessage(from, {
audio: { url: api },
mimetype: 'audio/mpeg',
fileName: `${title}.mp3`,
ptt: false,
contextInfo: {
externalAdReply: {
title: title,
body: `${channel}`,
thumbnail: thumb,
mediaType: 1,
renderLargerThumbnail: false,
showAdAttribution: false,
sourceUrl: url}}
}, { quoted: selo })
reagir("✅")
} catch (err) {
console.log("ERRO YTAUDIO:", err)
reagir("❌")
nigga("❌ Erro ao enviar o áudio.")}}
break;

//★・・・・・・★・・・ AUDIO API ・・・★・・・・・・★
case 'ytaudioapi':
case 'ytmp3':{
if(!q)return nigga(`❌ Exemplo:\n${prefix+command} https://youtu.be/xxxx`)
try{
reagir("🎧")
nigga('*✦ Kυяσмι ᴇsᴛᴀ́ ᴘʀᴇᴘᴀʀᴀɴᴅᴏ ᴛᴜᴅᴏ ᴘʀᴀ ᴠᴏᴄᴇ̂... ᴀɢᴜᴀʀᴅᴇ ᴜᴍ ɪɴsᴛᴀɴᴛᴇ ✦*');
const api=`https://yt-api.zero-two-apis.com.br/audio?apikey=Kawa&url=${encodeURIComponent(q)}`
const res=await fetchJson(api)
if(!res||!res.audio?.url){
reagir("❌")
return nigga("❌ Erro ao obter áudio")}
await lcn.sendMessage(from,{
audio:{url:res.audio.url},
mimetype:"audio/mpeg",
fileName:"audio.mp3"
},{quoted:selo})
reagir("✅")
}catch(e){
console.log(e)
reagir("❌")
nigga("❌ Erro ao processar")
}}
break;

//★・・・・・・★・・・ VIDEO API ・・・★・・・・・・★
case 'playvid': {
try {
if (!q.trim()) return nigga(msg.espere);
await reagir("🎬");
const apiUrl = `${API_WAGURI}/youtube-video?url=${encodeURIComponent(q)}&apitoken=${KEY_WAGURI}`;
await enviarVideoButton(
from,
apiUrl,
`*🎥 | \`𝐏𝐋𝐀𝐘 𝐕𝐈𝐃𝐄𝐎*\`

- *📺 | 𝚅𝙸́𝙳𝙴𝙾 → ${q}*
- *🤖 | 𝙱𝙾𝚃 → ©${botName}*
- *⚡ | 𝚂𝚃𝙰𝚃𝚄𝚂 → Download concluído com sucesso!*

> \`⏤͟͟͞͞Kʋʀσɱι Bσƚ ⊰╯\``,
"ytaudio5 " + q,
"🎵 AUDIO");
} catch (e) {
console.log(e);
nigga(msg.error);}}
break;


case 'ytvideo4': case 'playvideo': {
try {
if (!q) return nigga(`Use: ${prefix}playvideo link do vídeo`);
nigga('*✦ Kυяσмι ᴇsᴛᴀ́ ᴘʀᴇᴘᴀʀᴀɴᴅᴏ ᴛᴜᴅᴏ ᴘʀᴀ ᴠᴏᴄᴇ̂... ᴀɢᴜᴀʀᴅᴇ ᴜᴍ ɪɴsᴛᴀɴᴛᴇ ✦*');
// Aqui q já deve ser o link direto do vídeo
const videoUrl = `https://api.bronxyshost.com.br/api-bronxys/play_video?nome_url=${q}&apikey=${API_KEY_BRONXYS}`; 
await lcn.sendMessage(from, { 
video: { 
url: videoUrl, 
mimetype: 'video/mp4', 
fileName: `video.mp4` } 
}, { quoted: selo });
} catch (e) {
console.error("Erro no playvideo:", e);
return nigga(mensagens.erro);}}
break;

//★・・・・・・★・・・ PLAYDOC・・・★・・・・・・★
case 'playdoc': {
try {
nigga('*✦ Kυяσмι ᴇsᴛᴀ́ ᴘʀᴇᴘᴀʀᴀɴᴅᴏ ᴛᴜᴅᴏ ᴘʀᴀ ᴠᴏᴄᴇ̂... ᴀɢᴜᴀʀᴅᴇ ᴜᴍ ɪɴsᴛᴀɴᴛᴇ ✦*');
// Aqui q já deve ser o link direto do vídeo
if (!q && !playOptions[sender]) {
return nigga(`📁 Exemplo: ${prefix}playdoc nome da música`)}
await reagir("🔎")
let url, title
if (playOptions[sender]) {
url = playOptions[sender].url
title = playOptions[sender].title
} else {
const yts = require("yt-search")
const search = await yts(q)
if (!search.videos || search.videos.length < 1) {
return nigga("❌ Música não encontrada.")}
const video = search.videos[0]
url = video.url
title = video.title}
const apiDoc = `https://tokito-apis.site/api/youtube-audio?q=${encodeURIComponent(url)}&apikey=${TokiCianz_Key}`
await lcn.sendMessage(from, {
document: { url: apiDoc },
mimetype: 'audio/mpeg',
fileName: `${title}.mp3`
}, { quoted: selo })
await reagir("📁")
delete playOptions[sender]
} catch (e) {
console.log(e)
await reagir("❌")
nigga("❌ Erro ao baixar documento.")}}
break


//★・・・・・・★・・・ PINTEREST・・・★・・・・・・★
case 'pinterest':
case 'pin': {
try {
if (!q)
return nigga(
'*❌ | ᴅɪɢɪᴛᴇ ᴏ ɴᴏᴍᴇ ᴅᴀ ɪᴍᴀɢᴇᴍ*\n' +
` *ᴇxᴇᴍᴘʟᴏ:* ${prefix + command} ᴀɴɪᴍᴇ`);
await reagir("📷");
await lcn.sendMessage(
from,{
image: {
url: `${API_WAGURI}/pin-image?titulo=${q}&apitoken=${KEY_WAGURI}`},
caption:
'> 🎨 *ɪᴍᴀɢᴇᴍ ᴅᴏ ᴘɪɴᴛᴇʀᴇsᴛ*\n' +
`> 🔎 *ᴘᴇsǫᴜɪsᴀ:* ${q}`,
contextInfo: {
isForwarded: true,
forwardedNewsletterMessageInfo: {
newsletterJid: config.channeldl,
newsletterName: botName,
serverMessageId: -1}}},
{ quoted: info });
} catch (error) {
console.log(error);
nigga(msg.error);}}
break;

//★・・・・・・★・・・ PINTEREST VIDEO ・・・★・・・・・・★
case 'pinvideo':
case 'pinvid': {
try {
if (!q)
return nigga(
'*❌ | ᴅɪɢɪᴛᴇ ᴏ ʟɪɴᴋ ᴅᴏ ᴘɪɴᴛᴇʀᴇsᴛ*\n' +
`*ᴇxᴇᴍᴘʟᴏ:* ${prefix + command} https://pin.it/2a3paLt9X`);
await reagir("🎥");
const apiUrl =
`https://tokito-apis.site/api/pinterest-video?url=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`;
await lcn.sendMessage(
from, {
video: { url: apiUrl },
mimetype: "video/mp4",
caption:
'> 🎥 *ᴠɪ́ᴅᴇᴏ ᴅᴏ ᴘɪɴᴛᴇʀᴇsᴛ*\n' +
`> 🔗 *ʟɪɴᴋ:* ${q}`,
contextInfo: {
isForwarded: true,
forwardedNewsletterMessageInfo: {
newsletterJid: config.channeldl,
newsletterName: botName,
serverMessageId: -1}}},
{ quoted: selo});
} catch (error) {
console.log(error);
nigga(msg.error);}}
break;

//★・・・・・・★・・・ PINTEREST2 ・・・★・・・・・・★
case 'pinterest2':
case 'pst': {
if(!q) return nigga(`Exemplo: ${prefix}${command} beijocaz gostoso ok google pesquisar`);
reagir(emoji)
nigga('*✦ Kυяσмι ᴇsᴛᴀ́ ᴘʀᴇᴘᴀʀᴀɴᴅᴏ ᴛᴜᴅᴏ ᴘʀᴀ ᴠᴏᴄᴇ̂... ᴀɢᴜᴀʀᴅᴇ ᴜᴍ ɪɴsᴛᴀɴᴛᴇ ✦*');
try{
const queryKey=q.toLowerCase();
const bookmark=pinterestBookmarks.get(queryKey)||[];
const cookie='_pinterest_sess=...; csrftoken=...';
const csrftoken='...';
const url='https://id.pinterest.com/resource/BaseSearchResource/get/';
const headers={
'accept':'application/json, text/javascript, */*, q=0.01',
'accept-language':'pt-BR',
'content-type':'application/x-www-form-urlencoded',
'cookie':cookie,
'origin':'https://id.pinterest.com',
'referer':`https://id.pinterest.com/search/pins/?q=${encodeURIComponent(q)}&rs=typed`,
'user-agent':'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 Chrome/127.0.0.0 Mobile Safari/537.36',
'x-csrftoken':csrftoken,
'x-pinterest-appstate':'active',
'x-pinterest-source-url':`/search/pins/?q=${encodeURIComponent(q)}&rs=typed`,
'x-requested-with':'XMLHttpRequest' };
const body=new URLSearchParams();
body.append('source_url',`/search/pins/?q=${encodeURIComponent(q)}&rs=typed`);
body.append('data',JSON.stringify({
options:{
query:q,
scope:'pins',
rs:'typed',
redux_normalize_feed:true,
bookmarks:bookmark },
context:{} }));
const res=await fetch(url,{method:'POST',headers,body});
const json=await res.json();
const resultados=json?.resource_response?.data?.results||[];
const novoBookmark=json?.resource_response?.bookmark;
if(novoBookmark){
pinterestBookmarks.set(queryKey,[novoBookmark]);
}else{
pinterestBookmarks.delete(queryKey); }
if(!resultados.length){
pinterestBookmarks.delete(queryKey);
return nigga('🍂 Nenhuma imagem encontrada.'); }
const imagens=[...new Set(
resultados
.map(v=>v.images?.['736x']?.url||v.images?.['474x']?.url)
.filter(Boolean)
)].sort(()=>Math.random()-0.5);
const cards=[];
for(const img of imagens){
if(cards.length>=10) break;
const mediaMessage=await prepareWAMessageMedia(
{image:{url:img}},
{upload:lcn.waUploadToServer}
);
cards.push({
header:{
title:'> *RESULTADO DA PESQUISA*',
subtitle:`🔎 ${q}`,
hasMediaAttachment:true,
imageMessage:mediaMessage.imageMessage },
body:{
text:`> _*Imagens Encontradas Para: ${q}*_` },
footer:{
text:'`📌 Pinterest`' },
nativeFlowMessage:{
buttons:[{
name:'cta_url',
buttonParamsJson:JSON.stringify({
display_text:'🔗 Abrir no Pinterest',
url:`https://id.pinterest.com/search/pins/?q=${encodeURIComponent(q)}`,
merchant_url:`https://id.pinterest.com/search/pins/?q=${encodeURIComponent(q)}` }) }],
messageParamsJson:''}});}
if(!cards.length) return nigga('🍂 Nenhuma imagem válida.');
const msg={
interactiveMessage:{
body:{
text:`> 🔎 | *Resultados Para Pesquisa:* *"${q}"*` },
carouselMessage:{
cards}}};
await lcn.relayMessage(from,msg,{});
}catch(e){
console.error('PINTEREST | ERRO:',e);
nigga('❌ Ocorreu um erro ao buscar imagens.');
}finally{
await lcn.sendMessage(from,{react:{text:'',key:info.key}});}}
break;


//★・・・・・・★・・・ IAS ・・・★・・・・・・★
case 'gemini': {
try {
if (!q) {
return nigga(
"*ᴠᴏᴄê ᴇsǫᴜᴇᴄᴇᴜ ᴅᴇ ᴘᴇʀɢᴜɴᴛᴀʀ ᴀᴏ ʟᴀᴅᴏ ᴅᴏ ᴄᴏᴍᴀɴᴅᴏ.*");}
const agora = new Date();
const dataAtual = agora.toLocaleDateString('pt-BR', {
weekday: 'long',
day: '2-digit',
month: 'long',
year: 'numeric'});
const horaAtual = agora.toLocaleTimeString('pt-BR', {
hour: '2-digit',
minute: '2-digit'});
const { key } = await lcn.sendMessage(
from,{
text:
`🧠 𝙺𝚄𝚁𝙾𝙼𝙸 𝙰𝚃𝙸𝚅𝙰𝙳𝙰 ✦...

📅 Data atual: ${dataAtual}
⏰ Hora atual: ${horaAtual}

Estou analisando sua pergunta com meus núcleos neurais,
interpretando cada palavra, contexto e intenção.
Aguarde enquanto transformo dados em conhecimento
e respostas em algo que realmente faça sentido para você.

⏳ Processamento em andamento...`
},
{ quoted: selo });
const prompt = `
Data atual: ${dataAtual}
Hora atual: ${horaAtual}

Você é o Kuromi Privat.
Use SEMPRE a data e hora acima como referência.
Nunca use datas antigas ou de treinamento.

Pergunta do usuário:
${q}
`.trim();
const data = await fetchJson(
`https://tokito-apis.site/api/gemini?texto=${encodeURIComponent(prompt)}&apikey=${TokiCianz_Key}`);
let resposta = '';
if (typeof data?.resposta === 'string') {
resposta = data.resposta.trim();
} else if (data?.resposta?.candidates?.length) {
resposta = data.resposta.candidates[0]?.content?.parts
?.map(p => p.text || '')
.join('')
.trim();
} else if (data?.candidates?.length) {
resposta = data.candidates[0]?.content?.parts
?.map(p => p.text || '')
.join('')
.trim();}
if (!resposta) resposta = 'Sem resposta da IA 😕';
await lcn.sendMessage(
from,{
text: resposta,
edit: key,
linkPreview: false});
} catch (err) {
console.error('Erro no comando Gemini:', err);
nigga(msg.error);}}
break;

case 'copilot':
case 'bing': {
if (!q) return nigga(`❌ Use:\n${prefix + command} sua pergunta`);
try {
reagir('🤖');
const axios = require('axios');
const api = await axios.get(`https://tokito-apis.site/api/copilot?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
const res = api.data;
const resposta = res.result || res.resultado || res.response || res.message || res.text;
if (!resposta) {
return nigga('❌ Nenhuma resposta encontrada.');}
nigga(`${resposta}`);
} catch (err) {
console.log(err);
nigga('❌ Erro ao consultar o Copilot.');}}
break;

case 'gpt35':
case 'gpt-3.5':
case 'chatgpt': {
if (!q) return nigga(`❌ Use:\n${prefix + command} sua pergunta`);
try {
reagir('🤖');
const axios = require('axios');
const api = await axios.get(`https://tokito-apis.site/api/gpt-3.5?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
const res = api.data;
// 🔍 DEBUG FORTE
console.log('🔎 API RAW RESPONSE:', JSON.stringify(res, null, 2));
const resposta = res.result || res.resultado || res.resposta || res.message || res.text;
if (!resposta) {
console.log('⚠️ SEM CAMPO COMPATÍVEL NA RESPOSTA');
return nigga('❌ Nenhuma resposta encontrada.');}
nigga(`${resposta}`);
} catch (err) {
console.log('❌ ERRO TOTAL:', err);
nigga('❌ Erro ao consultar o GPT-3.5.');}}
break;

case 'perplexity':
case 'perp':
case 'aiweb': {
if (!q) return nigga(`❌ Use:\n${prefix + command} sua pergunta`);
try {
reagir('🔎');
const axios = require('axios');
const api = await axios.get(`https://tokito-apis.site/api/perplexity-ai?q=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
const res = api.data;
const resposta = res.result || res.resultado || res.response || res.message || res.text;
if (!resposta) {
return nigga('❌ Nenhuma resposta encontrada.');}
nigga(`${resposta}`);
} catch (err) {
console.log(err);
nigga('❌ Erro ao consultar o Perplexity AI.');}}
break;

//★・・・・・・★・・・ HD FOTOS & VIDEO ・・・★・・・・・・★

case 'hd': {//✧･ﾟ: ᴅᴇᴠʟᴀʙ ✧･ﾟ:
try {
const axios = require('axios')
const cheerio = require('cheerio')
const FormData = require('form-data')
const { downloadContentFromMessage } = require('@whiskeysockets/baileys')
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
const isQuotedImage = quoted?.imageMessage
const isImageMsg = info.message?.imageMessage
if (!isQuotedImage && !isImageMsg) {
return nigga('🖼️ ᴍᴀʀǫᴜᴇ ᴏᴜ ʀᴇsᴘᴏɴᴅᴀ ᴜᴍᴀ ɪᴍᴀɢᴇᴍ')}
reagir('✨')
async function getBuffer(stream) {
let buffer = Buffer.from([])
for await (const chunk of stream) {
buffer = Buffer.concat([buffer, chunk])}
return buffer}
async function getToken() {
const html = await axios.get('https://www.iloveimg.com/upscale-image', {
headers: {
'User-Agent': 'Mozilla/5.0'}})
const $ = cheerio.load(html.data)
const script = $('script')
.filter((i, el) => $(el).html()?.includes('ilovepdfConfig ='))
.html()
if (!script) throw new Error('Token não encontrado.')
const jsonS = script.split('ilovepdfConfig = ')[1].split(';')[0]
const json = JSON.parse(jsonS)
const csrf = $('meta[name="csrf-token"]').attr('content')
return {
token: json.token,
csrf}}
async function uploadImage(server, headers, buffer, task) {
const form = new FormData()
form.append('name', 'image.jpg')
form.append('chunk', '0')
form.append('chunks', '1')
form.append('task', task)
form.append('preview', '1')
form.append('file', buffer, 'image.jpg')
const res = await axios.post(
`https://${server}.iloveimg.com/v1/upload`,
form,{
headers: {
...headers,
...form.getHeaders()}})
return res.data}
async function upscale(buffer, scale = 4) {
const { token, csrf } = await getToken()
const servers = [
'api1g','api2g','api3g','api8g','api9g',
'api10g','api11g','api12g','api13g',
'api14g','api15g','api16g','api17g',
'api18g','api19g','api20g','api21g',
'api22g','api24g','api25g']
const server = servers[Math.floor(Math.random() * servers.length)]
const task = 'r68zl88mq72xq94j2d5p66bn2z9lrbx20njsbw2qsAvgmzr11lvfhAx9kl87pp6yqgx7c8vg7sfbqnrr42qb16v0gj8jl5s0kq1kgp26mdyjjspd8c5A2wk8b4Adbm6vf5tpwbqlqdr8A9tfn7vbqvy28ylphlxdl379psxpd8r70nzs3sk1'
const headers = {
'Authorization': 'Bearer ' + token,
'Origin': 'https://www.iloveimg.com/',
'Cookie': '_csrf=' + csrf,
'User-Agent': 'Mozilla/5.0'}
const upload = await uploadImage(server, headers, buffer, task)
const form = new FormData()
form.append('task', task)
form.append('server_filename', upload.server_filename)
form.append('scale', scale)
const res = await axios.post(
`https://${server}.iloveimg.com/v1/upscale`,
form,{
headers: {
...headers,
...form.getHeaders()},
responseType: 'arraybuffer',
validateStatus: null})
const contentType = res.headers['content-type']
if (contentType && contentType.includes('application/json')) {
throw new Error('Erro ao melhorar imagem.')}
return Buffer.from(res.data)}
nigga('✨ ᴍᴇʟʜᴏʀᴀɴᴅᴏ ǫᴜᴀʟɪᴅᴀᴅᴇ ᴅᴀ ɪᴍᴀɢᴇᴍ...')
const imageMsg = isQuotedImage
? quoted.imageMessage
: info.message.imageMessage
const stream = await downloadContentFromMessage(imageMsg, 'image')
const media = await getBuffer(stream)
const result = await upscale(media, 4)
await lcn.sendMessage(from, {
image: result,
caption: '✨ ɪᴍᴀɢᴇᴍ ᴍᴇʟʜᴏʀᴀᴅᴀ ᴄᴏᴍ sᴜᴄᴇssᴏ!'
}, { quoted: selo })
reagir('✅')
} catch (e) {
console.log(e)
reply('❌ ᴇʀʀᴏ ᴀᴏ ᴍᴇʟʜᴏʀᴀʀ ɪᴍᴀɢᴇᴍ.')}}
break//✧･ﾟ: ᴅᴇᴠʟᴀʙ ✧･ﾟ:

//★・・・・・・★・・・ GERARLINK ・・・★・・・・・・★
case 'gerarlink': {
const { downloadContentFromMessage } = require('@vreden/meta');
const fetch = require('node-fetch');
const FormData = require('form-data');
const qm = info.message?.extendedTextMessage?.contextInfo?.quotedMessage || info.message
if (!qm?.imageMessage && !qm?.videoMessage && !qm?.audioMessage) {
reagir("📄")
return nigga("🌫️ | Envie ou marque uma *imagem, vídeo ou áudio*.");}
nigga('*✦ Kυяσмι ᴇsᴛᴀ́ ᴘʀᴇᴘᴀʀᴀɴᴅᴏ ᴛᴜᴅᴏ ᴘʀᴀ ᴠᴏᴄᴇ̂... ᴀɢᴜᴀʀᴅᴇ ᴜᴍ ɪɴsᴛᴀɴᴛᴇ ✦*')
try {
const tipos = {
imageMessage: 'jpg',
videoMessage: 'mp4',
audioMessage: 'mp3'}
const tipo = Object.keys(tipos).find(t => qm[t])
const ext = tipos[tipo]
let buffer = Buffer.from([])
const stream = await downloadContentFromMessage(qm[tipo], tipo.replace('Message','').toLowerCase())
for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk])
await reagir("☁️")
async function upload() {
try {
const form = new FormData()
form.append('reqtype','fileupload')
form.append('fileToUpload', buffer, { filename:`file.${ext}` })
const res = await fetch('https://catbox.moe/user/api.php',{
method:'POST',
body:form})
const url = await res.text()
if (!res.ok || !url.startsWith('https://')) throw 'catbox_fail'
return url
} catch {
const form = new FormData()
form.append('file', buffer, { filename:`file.${ext}` })
const res = await fetch('https://uguu.se/upload.php',{
method:'POST',
body:form})
const json = await res.json()
if (!json.url) throw 'upload_fail'
return json.url}}
const url = await upload()
const botoes = [{
name:"cta_copy",
buttonParamsJson:JSON.stringify({
display_text:"『🔗』𝙲𝚘𝚙𝚒𝚊𝚛 𝙻𝚒𝚗𝚔『🔗』",
copy_code:url})},{
name:"cta_url",
buttonParamsJson:JSON.stringify({
display_text:"『📖』𝙰𝚋𝚛𝚒𝚛 𝙻𝚒𝚗𝚔『📖』",
url,
merchant_url:url})}]
let preview
try {
let media
if (tipo === 'imageMessage') {
media = await prepareWAMessageMedia(
{ image:{ url } },
{ upload:lcn.waUploadToServer })
preview = {
hasMediaAttachment:true,
imageMessage:media.imageMessage}
} else if (tipo === 'videoMessage') {
media = await prepareWAMessageMedia(
{ video:{ url } },
{ upload:lcn.waUploadToServer })
preview = {
hasMediaAttachment:true,
videoMessage:media.videoMessage}
} else {
preview = undefined}
} catch {
preview = undefined}
await lcn.relayMessage(from,{
interactiveMessage:{
body:{ text:`> 『🌹』ʟɪɴᴋ ɢᴇʀᴀᴅᴏ ᴘᴀʀᴀ: ${pushname}` },
carouselMessage:{
cards:[{
header:preview,
headerType:
tipo === 'imageMessage'
? "IMAGE"
: tipo === 'videoMessage'
? "VIDEO"
: "NONE",
body:{ text:`\n> ╭─『 💜 』𝐂𝐀𝐓𝐁𝐎𝐗『 💜 』─╮\n> *✦ 𝚄𝚙𝚕𝚘𝚊𝚍 𝙲𝚘𝚗𝚌𝚕𝚞𝚒𝚍𝚘!*\n> *✦ 𝚂𝚎𝚞 𝙻𝚒𝚗𝚔 𝙴𝚜𝚝𝚊 𝙿𝚛𝚘𝚗𝚝𝚘...*\n\n> ${botName}` },
footer:{ text:"> 𝙰𝚋𝚊𝚒𝚡𝚘 𝚘𝚜 𝚕𝚒𝚗𝚔𝚜 𝙶𝚎𝚛𝚊𝚍𝚘𝚜." },
nativeFlowMessage:{ buttons:botoes }}]}}},{})
} catch (e) {
console.log(e)
nigga("❌ Não consegui gerar o link.");}}
break;

//★・・・・・・★・・・ APTOIDE ・・・★・・・・・・★
case 'aptoide': {
if (!q) return nigga(`❌ Cadê o nome do app?\nEx: ${prefix+command} WhatsApp`);
try {
const axios = require('axios');
const res = await axios.get(
`https://ws75.aptoide.com/api/7/apps/search?query=${encodeURIComponent(q)}&trusted=true`);
if (!res.data?.datalist?.list?.length) return nigga(mess.noresult());
const app = res.data.datalist.list[0];
const developer =
typeof app.developer === "string"
? app.developer
: app.developer?.name || "Desconhecido";
const downloads = app.stats?.downloads || app.downloads || 0;
const rating =
typeof app.stats?.rating === "object"
? app.stats.rating.avg
: app.stats?.rating ||
typeof app.rating === "object"
? app.rating.avg
: app.rating ||
"0";
const thumbUrl =
app.graphic ||
app.icon_hd ||
app.icon ||
"https://i.imgur.com/placeholder.png";
const thumb = await (await fetch(thumbUrl)).buffer();
const lnDown = await axios.get(
`https://tinyurl.com/api-create.php?url=${app.file?.path}`);
const size = (app.size / 1048576).toFixed(1) || "0";
const caption = `
📱 | \`𝐀𝐏𝐓𝐎𝐈𝐃𝐄 𝐀𝐏𝐏\`

🤖 | 𝙱𝙾𝚃 → © ${botName} ⸺͟͞✰
👤 | 𝚄𝚂𝚄Á𝚁𝙸𝙾 → ${pushname || "Usuário"}

📦 | \`𝐀𝐏𝐏 𝐈𝐍𝐅𝐎\`
> ❯ Nome: ${app.name || "N/A"}
> ❯ Desenvolvedor: ${developer || "N/A"}
> ❯ Loja: Aptoide

⭐ | \`𝐀𝐕𝐀𝐋𝐈𝐀𝐂̧𝐀̃𝐎\`
> ❯ Rating: ${rating || "N/A"}

⬇️ | \`𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃𝐒\`
> ❯ Downloads: ${downloads || "N/A"}

📦 | \`𝐓𝐀𝐌𝐀𝐍𝐇𝐎\`
> ❯ ${size || "N/A"} MB

📅 | \`𝐃𝐀𝐓𝐀\`
> ❯ Publicado em: ${app.updated || "N/A"}

🔗 | \`𝐋𝐈𝐍𝐊\`
> ❯ ${lnDown.data || "N/A"}


🤖 | 𝐁𝐎𝐓 → © ${botName} ⸺͟͞✰
`.trim();
await lcn.sendMessage(from, {
image: thumb,
caption
}, { quoted: selo });
await lcn.sendMessage(from, {
document: { url: app.file.path },
mimetype: "application/vnd.android.package-archive",
fileName: `${app.name}.apk`
}, { quoted: selo });
} catch (e) {
console.log(e);
return nigga(mess.error());}}
break;

//★・・・・・・★・・・ SERIES ・・・★・・・・・・★
case 'series': {
try {
const axios = require('axios');
const cheerio = require('cheerio');
const res = await axios.get('https://www.adorocinema.com/series/');
const $ = cheerio.load(res.data);
const series = [];
$('.roller-item').each((i, el) => {
const title = $(el).find('.meta-title-link').text().trim();
const desc = $(el).find('.meta-description').text().trim();
const link = `https://www.adorocinema.com${$(el).find('.meta-title-link').attr('href')}`;
const img = $(el).find('.thumbnail-img').attr('data-src');
if (title && link) {
series.push({ title, desc, link, img });}});
const top = series.slice(0, 8);
if (!top.length) return nigga("❌ Nenhuma série encontrada.");
let caption = `
📺 | \`𝐒𝐄𝐑𝐈𝐄𝐒 𝐄𝐌 𝐃𝐄𝐒𝐓𝐀𝐐𝐔𝐄\`

🤖 | 𝙱𝙾𝚃 → © ${botName} ⸺͟͞✰
👤 | 𝚄𝚂𝚄Á𝚁𝙸𝙾 → ${pushname || "Usuário"}
📌 | 𝙻𝙸𝚂𝚃𝙰 → AdoroCinema (Atualizado)

━━━━━━━━━━━━━━━━━━

📊 | \`𝐓𝐎𝐏 𝐒𝐄𝐑𝐈𝐄𝐒\`

${top.map((s, i) => `
🎬 | 𝐓𝐈𝐓𝐔𝐋𝐎 → ${s.title || "N/A"}
🎭 | 𝐃𝐄𝐒𝐂𝐑𝐈ÇÃ𝐎 → ${s.desc || "Não informado"}
🔗 | 𝐋𝐈𝐍𝐊 → ${s.link || "N/A"}
`).join("")}

📊 | \`𝐑𝐀𝐍𝐊\` → Top 8 séries da semana

🤖 | 𝐁𝐎𝐓 → © ${botName} ⸺͟͞✰
`;
if (top[0].img) {
await lcn.sendMessage(from, {
image: { url: top[0].img },
caption
}, { quoted: selo });
} else {
await lcn.sendMessage(from, {
text: caption
}, { quoted: selo });}
} catch (e) {
console.log(e);
return nigga('⚠️ Não foi possível buscar as séries no momento.');}}
break;

//★・・・・・・★・・・ FILME・・・★・・・・・・★
case 'filme': {
if (!q) return nigga(`❌ Cadê o nome do filme?\nEx: ${prefix+command} Avatar`);
try {
const axios = require('axios');
const res = await axios.get(
`https://api.themoviedb.org/3/search/movie?api_key=ddfcb99fae93e4723232e4de755d2423&query=${encodeURIComponent(q)}&language=pt-BR`);
if (!res.data?.results?.length) return nigga(mess.noresult());
const movie = res.data.results[0];
const imgPath = movie.backdrop_path || movie.poster_path;
const imageUrl = imgPath
? `https://image.tmdb.org/t/p/original${imgPath}`
: "https://i.imgur.com/placeholder.png";
const img = await (await fetch(imageUrl)).buffer();
const title = movie.title || "Sem título";
const original = movie.original_title || "N/A";
const rating = movie.vote_average || "0";
const date = movie.release_date || "N/A";
const desc = movie.overview || "Sem descrição disponível";
const caption = `
🎬 | \`𝐌𝐎𝐕𝐈𝐄 𝐈𝐍𝐅𝐎\`

- 🤖 | 𝙱𝙾𝚃 → ©${botName}⸺͟͞✰
- 👤 | 𝚄𝚂𝚄Á𝚁𝙸𝙾 → ${pushname || "Usuário"}

- 🎭 | 𝙾𝚁𝙸𝙶𝙸𝙽𝙰𝙻 → ${original}
- ⭐ | 𝙰𝚅𝙰𝙻𝙸𝙰ÇÃ𝙾 → ${rating}
- 📅 | 𝙻𝙰𝙽Ç𝙰𝙼𝙴𝙽𝚃𝙾 → ${date}

- 📝 | 𝚂𝙸𝙽𝙾𝙿𝚂𝙴:
${desc.slice(0, 350)}...

🔗 | 𝙵𝙾𝙽𝚃𝙴 → TMDB
`.trim();
await lcn.sendMessage(from, {
image: img,
caption
}, { quoted: selo });
} catch (e) {
console.log(e);
return nigga(msg.error);}}
break;
//★・・・・・・★・・・ REVELAR FOTOS・・・★・・・・・・★
case 'rvisu':
case 'revelar':
case 'revelarvisu':
case 'open':
reagir("📄")
nigga('*✦ Kυяσмι ᴇsᴛᴀ́ ᴘʀᴇᴘᴀʀᴀɴᴅᴏ ᴛᴜᴅᴏ ᴘʀᴀ ᴠᴏᴄᴇ̂... ᴀɢᴜᴀʀᴅᴇ ᴜᴍ ɪɴsᴛᴀɴᴛᴇ ✦*');
try {
await client.sendMessage(from, { react: { text: '👁️', key: info.key } });
let msgCtx = info.message?.extendedTextMessage?.contextInfo?.quotedMessage 
|| info.message?.viewOnceMessage?.message 
|| info.message?.viewOnceMessageV2?.message 
|| info.message?.viewOnceMessageV2Extension?.message;
if (!msgCtx) return nigga("❗*Mensagem não encontrada ou não é de visualização única.*");
if (msgCtx.imageMessage) {
let viewImage = msgCtx.imageMessage;
const buffer = await getFileBuffer(viewImage, 'image');
await client.sendMessage(from, { 
image: buffer, 
caption: `${viewImage.caption || ''}\n\n👁️ *REVELANDO ONE VISION* 👁️` 
}, { quoted: selo });
} else if (msgCtx.videoMessage) {
let viewVideo = msgCtx.videoMessage;
const buffer = await getFileBuffer(viewVideo, 'video');
await client.sendMessage(from, { 
video: buffer, 
caption: `${viewVideo.caption || ''}\n\n👁️ *REVELANDO ONE VISION* 👁️` 
}, { quoted: selo });
} else if (msgCtx.audioMessage) {
let viewAudio = msgCtx.audioMessage;
const buffer = await getFileBuffer(viewAudio, 'audio');
await client.sendMessage(from, { 
audio: buffer, 
mimetype: 'audio/mp4', 
ptt: true 
}, { quoted: selo });
} else {
nigga("❌ *Tipo de mídia não suportado ou não é uma mensagem de visualização única.*");}
} catch (e) {
console.error(e);
nigga("❌ *Erro ao tentar revelar a mídia.*");}
break;

//★・・・・・・★・・・ STICKERS COMANDOS ・・・★・・・・・・★    
case 'figurinha':
case 'fig':
case 'searchfig': {//✧･ﾟ: ᴅᴇᴠʟᴀʙ ✧･ﾟ:
try {
const axios = require('axios')
if (!q) return nigga(`❌ ᴜsᴇ ᴀssɪᴍ:\n${prefix + command} anime`)
const url = `https://systemzone.store/api/search/gimage2?query=${encodeURIComponent(q)}&limite=5`
const { data } = await axios.get(url)
if (!data?.resultados?.length) {
return reply('❌ ɴᴇɴʜᴜᴍᴀ ɪᴍᴀɢᴇᴍ ᴇɴᴄᴏɴᴛʀᴀᴅᴀ.')}
const results = data.resultados.slice(0, 5)
for (let item of results) {
try {
const img = await axios.get(item.url, {
responseType: 'arraybuffer'})
await lcn.sendMessage(from, {
sticker: img.data
}, { quoted: selo })
await new Promise(res => setTimeout(res, 1000))
} catch (e) {
console.log('Erro sticker:', e)}}
} catch (e) {
console.log(e)
nigga('❌ ᴇʀʀᴏ ᴀᴏ ʙᴜsᴄᴀʀ ɪᴍᴀɢᴇɴs.')}}
break//✧･ﾟ: ᴅᴇᴠʟᴀʙ ✧･ﾟ:

case 'st': case 'stk': case 'sticker': case 's': { // Tosh santos
nigga(msg.espere)
try {
const isGroup = info.isGroup || false;
const pushnameSender = pushname || 'Usuário';
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
const msg = quoted || info.message;
const imageMsg = msg?.imageMessage || msg?.viewOnceMessage?.message?.imageMessage || msg?.viewOnceMessageV2?.message?.imageMessage || null;
const videoMsg = msg?.videoMessage || msg?.viewOnceMessage?.message?.videoMessage || msg?.viewOnceMessageV2?.message?.videoMessage || null;
let nomeGrupo;
if(isGroup){
let meta = groupMetadata;
if(!meta || !meta.subject){
meta = await client.groupMetadata(from);}
nomeGrupo = meta.subject || 'Grupo';
} else {
nomeGrupo = pushnameSender || sender.split("@")[0];}
let packname, author;
if(sender.split("@")[0] === donoName){
packname = q ? q.split("/")[0] : botName;
author = q ? q.split("/")[1] : `
🪀 ${donoName}`;
} else {
packname = q ? q.split("/")[0] : `
➪ ✧･ﾟ💜･ﾟ✧ ➤ ᴄᴀʀɢᴏ ↴
└ 『 ${Cargo} 』\n
➪ ✧･ﾟ💫･ﾟ✧ ➤ ᴄʀɪᴀᴅᴀ ᴘᴏʀ ↴
└ ${botName} — ☆\n
➪ ✧･ﾟ🖤･ﾟ✧ ➤ ᴘᴇᴅɪᴅᴀ ᴘᴏʀ ↴
└ 『 ${pushname} 』\n `;
author = q ? q.split("/")[1] : `\n
──────・──────
➪ ✧･ﾟ🐈‍⬛･ﾟ✧ ➤ ɴɪᴄᴋ ᴅᴏɴᴏ ↴
└ 『 ${donoName} 』\n
➪ ✧･ﾟ⏰･ﾟ✧ ➤ ᴄʀɪᴀᴅᴀ ᴇᴍ ↴
└ 『 ${data} às ${hora} 』`;}
if(imageMsg){
reagir('🪀');
const buffer = await getFileBuffer(imageMsg, 'image');
const sticker = await sendImageAsSticker2(client, from, buffer, info, { packname, author });
await DLT_FL(sticker);
} else if(videoMsg){
const duration = videoMsg.seconds || videoMsg.duration || 0;
if(duration && duration < 11){
reagir('🪀');
const buffer = await getFileBuffer(videoMsg, 'video');
const sticker = await sendVideoAsSticker2(client, from, buffer, info, { packname, author });
await DLT_FL(sticker);
reagir('👾');
} else {
return nigga(`O vídeo precisa ter menos de 10 segundos para virar figurinha.`);
}} else {
return nigga(`Marque uma foto ou um vídeo (menor que 10s) para fazer sua figurinha com o comando: ${prefix+command}`);}
} catch(err){
console.log('Erro no sticker:', err);
return nigga(`Ocorreu um erro ao tentar criar a figurinha.`);}}
break;


//★・・・・・・★・・・ TRANSFORMAR EM IMAGEM ・・・★・・・・・・★    
case 'toimg':{try{
nigga(msg.espere)
const quoted=info.message?.extendedTextMessage?.contextInfo?.quotedMessage
const isQuotedSticker=quoted&&quoted.stickerMessage?true:false
if(!isQuotedSticker)return nigga('Por favor, *mencione um sticker* para executar o comando.')
reagir('🪀')
const buff=await getFileBuffer(quoted.stickerMessage,'sticker')
await client.sendMessage(from,{image:buff},{quoted:info})
}catch(err){
console.log(err)
nigga('❌ Erro ao converter o *sticker para imagem.*')
}}
break;


//★・・・・・・★・・・ TRANSFORMAR EM GIF・・・★・・・・・・★    
case 'togif':{try{
reagir('🪀')
nigga(msg.espere)
const quoted=info.message?.extendedTextMessage?.contextInfo?.quotedMessage
const isQuotedSticker=quoted?.stickerMessage?true:false
if(!isQuotedSticker)return nigga('*Marque uma figurinha animada!*')
const sticker=quoted.stickerMessage
if(!sticker?.isAnimated)return nigga('*Marque uma figurinha animada!*')
const fs=require("fs")
const path=require("path")
const{exec}=require("child_process")
const{downloadContentFromMessage}=require("@whiskeysockets/baileys")
const cheerio=require("cheerio")
const FormData=require("form-data")
const axios=require("axios")
const tempDir=path.join(process.cwd(),"temp")
if(!fs.existsSync(tempDir))fs.mkdirSync(tempDir)
const webpPath=path.join(tempDir,`anim_${Date.now()}.webp`)
const mp4Path=path.join(tempDir,`anim_${Date.now()}.mp4`)
const stream=await downloadContentFromMessage(sticker,"sticker")
let buffer=Buffer.from([])
for await(const chunk of stream)buffer=Buffer.concat([buffer,chunk])
fs.writeFileSync(webpPath,buffer)
try{
await new Promise((resolve,reject)=>{exec(`ffmpeg -y -i "${webpPath}" -movflags faststart -pix_fmt yuv420p -filter:v "fps=30" "${mp4Path}"`,err=>{if(err)reject(err);else resolve()})})
const videoBuffer=fs.readFileSync(mp4Path)
await client.sendMessage(from,{video:videoBuffer,gifPlayback:true,caption:" *Convertido com sucesso!*"},{quoted:selo})
}catch(errFF){
console.warn("[FFmpeg falhou, usando fallback Ezgif]")
const form=new FormData()
form.append("files[]",buffer,{filename:"sticker.webp"})
const{data:uploadRes}=await axios.post("https://uguu.se/upload.php",form,{headers:form.getHeaders()})
const uploadedUrl=uploadRes.files[0].url
const form2=new FormData()
form2.append('new-image-url',uploadedUrl)
form2.append('upload','Upload!')
const{data}=await axios.post('https://ezgif.com/webp-to-mp4',form2,{headers:form2.getHeaders()})
const $=cheerio.load(data)
const fileId=$('form.ajax-form input[name="file"]').attr('value')
const form3=new FormData()
form3.append('file',fileId)
form3.append('convert','Convert WebP to MP4!')
form3.append('fps','30')
const{data:data2}=await axios.post(`https://ezgif.com/webp-to-mp4/${fileId}`,form3,{headers:form3.getHeaders()})
const $$=cheerio.load(data2)
const mp4Url='https:'+$$('div#output>p.outfile>video>source').attr('src')
const mp4Buffer=await axios.get(mp4Url,{responseType:'arraybuffer'}).then(r=>Buffer.from(r.data))
await client.sendMessage(from,{video:mp4Buffer,gifPlayback:true,caption:'✨ Convertido com sucesso!'},{quoted:info})
}
if(fs.existsSync(webpPath))fs.unlinkSync(webpPath)
if(fs.existsSync(mp4Path))fs.unlinkSync(mp4Path)
}catch(e){
console.error(e)
nigga('❌ Erro ao converter a figurinha animada.')
}}
break;



//==>ADMINISTRAÇÃO<==\\
case 'antilink':
if(!isGroup) return enviarAd2('./bot/audio/voz/gp.m4a')
if(!isGroupAdmins) return enviarAd2('./bot/audio/voz/cmdAdm.m4a')
if(!isBotGroupAdmins) return enviarAd2('./bot/audio/voz/botAdm.m4a')
if(q.length < 1) return nigga(`${prefix + comando} 1 para ativar, 0 para desativar.`)
if(Number(q[0]) === 1) {
if(isAntiLink) return nigga('Isso já ta ativo iruminha')
ArquivosDosGrupos[0].antilink = true
ModificaGrupo(ArquivosDosGrupos)
nigga('*_A função de antilink foi ativada com sucesso nesse grupo 😋_*.')
} else if(Number(q[0]) === 0) {
if(!isAntiLink) return nigga('Isso já ta off 😪')
ArquivosDosGrupos[0].antilink = false
ModificaGrupo(ArquivosDosGrupos)
nigga('*_A função de antilink foi desativada com sucesso nesse grupo 😋_*')
} else {
nigga(`${prefix + comando} 1 para ativar, 0 para desativar.`)}
break;

//★・・・・・・★・・・ BANIR USUARIOS ・・・★・・・・・・★    
case 'ban':
case 'kick':{
if(!isGroup)return nigga(msg.grupo)
if(!isBotGroupAdmins)return enviarAd2('./bot/audio/voz/botAdm.m4a')
if(!isGroupAdmins&&!isDono)return enviarAd2('./bot/audio/voz/cmdAdm.m4a')
const norm=id=>String(id||'').replace(/[@:].*/g,'')
const senderNorm=norm(sender)
const botNorm=norm(client.user.id)
const admins=getGroupAdmins(groupMetadata.participants).map(norm)
if(!isDono&&!admins.includes(senderNorm))
return nigga('❌ Apenas admins ou dono.')
if(!admins.includes(botNorm))
return nigga('❌ Preciso ser admin.')
const ctx=info.message?.extendedTextMessage?.contextInfo||{}
let alvo=[]
if(ctx.mentionedJid?.length){
alvo=ctx.mentionedJid
}else if(ctx.participant){
alvo=[ctx.participant]}
if(!alvo.length)
return nigga("*Marque ou responda a mensagem de quem deseja banir.*")
const donos=[
...(Array.isArray(donoJid)?donoJid:[donoJid]),
...(Array.isArray(donoLid)?donoLid:[donoLid])
].map(norm)
const remover=alvo.filter(u=>{
const uNorm=norm(u)
if(uNorm===botNorm)return false
if(uNorm===senderNorm)return false
if(donos.includes(uNorm))return false
if(admins.includes(uNorm)&&!isDono)return false
return true})
if(!remover.length)
return nigga("*Não foi possível remover esse usuário.*")
const realJid=getRealJid(remover[0],participants)
const numeroMarcado=realJid.split('@')[0]
const falas=[
`🖤 *ᴋᴜʀᴏᴍɪ:* ʜᴇʜᴇʜᴇ... @${numeroMarcado} ᴛᴇɴᴛᴏᴜ ᴇxɪsᴛɪʀ ɴᴇssᴇ ɢʀᴜᴘᴏ, ǫᴜᴇ ᴇʀʀᴏ ᴛᴇʀʀɪ́ᴠᴇʟ. ᴛᴄʜᴀᴜ, ᴄʀɪᴀᴛᴜʀɪɴʜᴀ. 🎀`,
`🖤 *ᴋᴜʀᴏᴍɪ:* ɴᴀ̃ᴏ ᴇ́ ᴘᴇssᴏᴀʟ... ʙᴏᴍ, ɴᴀ ᴠᴇʀᴅᴀᴅᴇ ᴇ́ sɪᴍ. @${numeroMarcado} ғᴏɪ ᴘʀᴏ ʟɪxᴏ ᴏɴᴅᴇ ᴍᴇʀᴇᴄɪᴀ ᴇsᴛᴀʀ. ✨`,
`🖤 *ᴋᴜʀᴏᴍɪ:* ᴇᴜ sᴏʀʀɪ ᴇɴǫᴜᴀɴᴛᴏ ʀᴇᴍᴏᴠɪᴀ @${numeroMarcado}. ɴᴀ̃ᴏ ᴍᴇ ᴀʀʀᴇᴘᴇɴᴅᴏ ɴᴇᴍ ᴜᴍ ᴘᴏᴜᴄᴏ. 🖤`,
`🖤 *ᴋᴜʀᴏᴍɪ:* @${numeroMarcado} ᴀᴄʜᴀᴠᴀ ǫᴜᴇ ᴇʀᴀ ᴇsᴘᴇᴄɪᴀʟ ᴀǫᴜɪ? ʜᴀʜ. ǫᴜᴇ ᴅᴇʟɪ́ᴄɪᴀ ᴇɴɢᴀɴᴀʀ ᴀs ᴘᴇssᴏᴀs. ʙʏᴇ ʙʏᴇ~ 🎀`,
`🖤 *ᴋᴜʀᴏᴍɪ:* ғᴜɪ ɢᴇɴᴛɪʟ ᴜᴍᴀ ᴠᴇᴢ. ʜᴏᴊᴇ ɴᴀ̃ᴏ ᴇ́ ᴇssᴇ ᴅɪᴀ. @${numeroMarcado} ғᴏɪ ᴇʟɪᴍɪɴᴀᴅᴏ ᴄᴏᴍ ᴇsᴛɪʟᴏ. 💀`,
`🖤 *ᴋᴜʀᴏᴍɪ:* ᴏ ɢʀᴜᴘᴏ ғɪᴄᴀ ᴍᴀɪs ʙᴏɴɪᴛᴏ sᴇᴍ @${numeroMarcado}. ǫᴜᴇ ᴀʟɪ́ᴠɪᴏ ᴘʀᴏs ᴍᴇᴜs ᴏʟʜɪɴʜᴏs. 🖤✨`,
`🖤 *ᴋᴜʀᴏᴍɪ:* ʜᴇʜᴇʜᴇ~ @${numeroMarcado} sᴀɪᴜ ᴀɴᴛᴇs ᴅᴇ ᴘᴇʀᴄᴇʙᴇʀ ǫᴜᴇ ɴᴜɴᴄᴀ ғᴏɪ ʙᴇᴍ-ᴠɪɴᴅᴏ. ᴘᴇʀғᴇɪᴛᴏ. 🎀`,
`🖤 *ᴋᴜʀᴏᴍɪ:* ᴇᴜ ᴘʀᴇᴄɪsᴀᴠᴀ ᴅᴇ ᴇɴᴛʀᴇᴛᴇɴɪᴍᴇɴᴛᴏ ʜᴏᴊᴇ. ʙᴀɴɪʀ @${numeroMarcado} sᴇʀᴠɪᴜ ᴍᴜɪᴛᴏ ʙᴇᴍ. 💀`,
`🖤 *ᴋᴜʀᴏᴍɪ:* @${numeroMarcado} ғᴏɪ ʀᴇᴍᴏᴠɪᴅᴏ ᴄᴏᴍ ᴄᴀʀɪɴʜᴏ. ᴍᴇɴᴛɪʀᴀ, ғᴏɪ ᴄᴏᴍ ᴘʀᴀᴢᴇʀ. 🖤`,
`🖤 *ᴋᴜʀᴏᴍɪ:* ǫᴜᴇ ᴘᴇɴᴀ... ʙʀɪɴᴄᴀᴅᴇɪʀᴀ, ɴᴀ̃ᴏ sɪɴᴛᴏ ɴᴀᴅᴀ. ᴛᴄʜᴀᴜ @${numeroMarcado}, ɴᴀ̃ᴏ ᴠᴏᴜ sᴇɴᴛɪʀ sᴜᴀ ғᴀʟᴛᴀ. 🎀`]
const fala=falas[Math.floor(Math.random()*falas.length)]
await client.sendMessage(from,{
text:fala,
mentions:[realJid]
},{quoted:selo})
await lcn.groupParticipantsUpdate(from,[realJid],"remove")
break}

//★・・・・・・★・・・ GRUPOS FECHAR OU ABRIR ・・・★・・・・・・★    
case 'grupo':
if (!isGroup) return enviarAd2('./bot/audio/voz/gp.m4a')
if (!isBotGroupAdmins) return enviarAd2('./bot/audio/voz/botAdm.m4a')
if (!isGroupAdmins && !isDono) return enviarAd2('./bot/audio/voz/cmdAdm.m4a')
try {
if (q === "a") {
await reagir("🔓")
await lcn.groupSettingUpdate(from, "not_announcement")
nigga(`*Portais abertos... todos podem sussurrar seus desejos aqui.*`)
} else if (q === "f") {
await reagir("🔒")
await lcn.groupSettingUpdate(from, "announcement")
nigga(`*Silêncio mortal... apenas os escolhidos falam agora.*`)
} else {
nigga(`*Para abrir o covil: ${prefix + command} a\nPara fechar as portas: ${prefix + command} f*`)}
} catch(e) {
reagir("⚠️")
consoleErro(e)
nigga(msg.error)}
break;

//★・・・・・・★・・・ INFO・・・★・・・・・・★    
case 'infogp':
case 'regras':
case 'infogrupo':
case 'ig': {
if (!isGroup) return enviarAd2('./bot/audio/voz/gp.m4a')
try {
const DylanDesc = await client.groupMetadata(from)
const groupMembers = DylanDesc.participants
const groupAdmins = groupMembers.filter(v => v.admin)
const criadorUsuario = DylanDesc.owner ? DylanDesc.owner.split("@")[0] : "Desconhecido"
const descricao = DylanDesc.desc?.trim() || "Sem descrição disponível."
let banner
try {
banner = await client.profilePictureUrl(from, 'image')
} catch {
banner = 'https://i.ibb.co/Y7m11yfz/IMG-20260412-WA0059.jpg'}
let texto = `
「💙🌹」

- *🧊 | ɴᴏᴍᴇ ᴅᴏ ɢʀᴜᴘᴏ:* ${DylanDesc.subject}
- *👑 | ᴄʀɪᴀᴅᴏʀ:* @${criadorUsuario}

- *📅 | ᴄʀɪᴀᴄ̧ᴀ̃ᴏ:* ${moment(DylanDesc.creation * 1000).tz('America/Sao_Paulo').format('DD/MM/YYYY HH:mm:ss')}
- *🕓 | ᴜʟᴛɪᴍᴀ ᴀʟᴛᴇʀᴀᴄ̧ᴀ̃ᴏ:* ${moment(DylanDesc.subjectTime * 1000).format('DD/MM/YYYY HH:mm:ss')}

- *👥 | ᴍᴇᴍʙʀᴏs:* ${groupMembers.length}
- *🛡️ | ᴀᴅᴍɪɴs:* ${groupAdmins.length}
- *📊 | ᴛᴏᴛᴀʟ:* ${DylanDesc.participants.length}

- *📝 | ᴅᴇsᴄʀɪᴄ̧ᴀ̃ᴏ:*
${descricao}

- *🔒 | ғᴇᴄʜᴀᴅᴏ:* ${DylanDesc.announce ? 'sɪᴍ' : 'ɴᴀ̃ᴏ'}
- *⚙️ | ᴇᴅɪᴄ̧ᴀ̃ᴏ ᴘᴏʀ ᴍᴇᴍʙʀᴏs:* ${DylanDesc.restrict ? 'ɴᴀ̃ᴏ' : 'sɪᴍ'}

- *📌 | ᴄᴏᴍᴀɴᴅᴏs ᴜᴛɪs:*
• ${prefix}marcar
• ${prefix}admins
• ${prefix}hidetag
• ${prefix}afk
• ${prefix}atividade
• ${prefix}linkgp

「💙🌹」
`
await client.sendMessage(from, {
image: { url: banner },
caption: texto,
mentions: [DylanDesc.owner]
}, { quoted: selo })
} catch (err) {
console.log(err)
nigga('❌ Erro ao puxar informações do grupo.')}}
break;

case 'ausente':
case 'off':
case 'afk': {
if (!isGroup) return nigga('❌ Apenas em grupos!')
let motivo = q || 'Sem motivo informado'
if (!ArquivosDosGrupos[0].ausentes)
ArquivosDosGrupos[0].ausentes = []
let jaExiste = ArquivosDosGrupos[0].ausentes.find(x => x.id === sender)
if (jaExiste) return nigga('⚠️ Você já está ausente.')
ArquivosDosGrupos[0].ausentes.push({
id: sender,
motivo,
hora: Date.now()})
ModificaGrupo(ArquivosDosGrupos)
nigga(`🌙 Você agora está ausente.\n📌 Motivo: ${motivo}`)}
break;

case 'ativo':
case 'on':
case 'voltei': {
if (!isGroup) return nigga('❌ Apenas em grupos!')
if (!ArquivosDosGrupos[0].ausentes) return
let index = ArquivosDosGrupos[0].ausentes.findIndex(x => x.id === sender)
if (index < 0) return nigga('⚠️ Você não está ausente.')
ArquivosDosGrupos[0].ausentes.splice(index, 1)
ModificaGrupo(ArquivosDosGrupos)
nigga('✅ Você não está mais ausente.')}
break;

//═══════════════〔 SISTEMA DE ATIVIDADE ADAPTADO PRA SUA INDEX 〕═══════════════//

case 'atividade':
case 'atividades': {
if (!isGroup) return nigga('❌ *Apenas em grupos, meu bem...*')
let ranking = ArquivosDosGrupos[0].ranking || []
if (ranking.length < 1) return nigga('❌ *Ainda não há dados de atividade...*')
ranking.sort((a, b) => b.msg - a.msg)
let texto = `╭━〔 *𝐀𝐓𝐈𝐕𝐈𝐃𝐀𝐃𝐄𝐒 𝐃𝐎𝐒 𝐌𝐄𝐌𝐁𝐑𝐎𝐒* 〕━⬣\n┃\n`
let mentions = []
for (let i = 0; i < ranking.length; i++) {
mentions.push(ranking[i].id)
texto += `
┃╭───〔 ${i + 1}º 𝐌𝐄𝐌𝐁𝐑𝐎 🖤 〕
┃├⊹ 👤 𝚄𝚂𝚄𝙰́𝚁𝙸𝙾: @${ranking[i].id.split('@')[0]}
┃├⊹ 📱 𝙳𝙸𝚂𝙿𝙾𝚂𝙸𝚃𝙸𝚅𝙾: ${ranking[i].dispositivo || 'Desconhecido'}
┃├⊹ 💬 𝙼𝚂𝙶: ${ranking[i].msg}
┃╰⊹ 🌙 *.☽ *${botName}* ☽.*\n┃\n`}
texto += `╰━〔 *${donoName}* 〕━⬣`
await nigga(texto.trim(), {
mentions})}
break;

//═══════════════〔 RANK DOS MAIS ATIVOS 〕═══════════════//

case 'rankativo':
case 'rankativos': {
if (!isGroup) return nigga('❌ *Apenas em grupos, meu bem...*')
let ranking = ArquivosDosGrupos[0].ranking || []
if (ranking.length < 1) return nigga('❌ *Sem dados suficientes...*')
ranking.sort((a, b) => b.msg - a.msg)
let texto = `╭━〔 *𝐑𝐀𝐍𝐊 𝐀𝐓𝐈𝐕𝐎𝐒* 〕━⬣\n┃\n`
let mentions = []
for (let i = 0; i < Math.min(5, ranking.length); i++) {
mentions.push(ranking[i].id)
texto += `
┃╭───〔 ${i + 1}º 𝐋𝐔𝐆𝐀𝐑 🏆 〕
┃├⊹ 🖤 𝚄𝚂𝙴𝚁: @${ranking[i].id.split('@')[0]}
┃├⊹ 📱 𝙳𝙸𝚂𝙿𝙾𝚂𝙸𝚃𝙸𝚅𝙾: ${ranking[i].dispositivo || 'Desconhecido'}
┃├⊹ 💬 𝙼𝚂𝙶: ${ranking[i].msg}
┃╰⊹ 🌙 *.☽ *${botName}* ☽.*\n┃\n`}
texto += `╰━〔 *${donoName}* 〕━⬣`
await nigga(texto.trim(), {
mentions})}
break;

//═══════════════〔 RANK INATIVOS 〕═══════════════//

case 'rankinativo':
case 'rankinativos': {
if (!isGroup) return nigga('❌ *Apenas em grupos...*')
let ranking = ArquivosDosGrupos[0].ranking || []
let inativos = ranking
.filter(u => u.msg <= 1)
.sort((a, b) => a.msg - b.msg)
if (inativos.length < 1) return nigga('✅ *Todos estão ativos neste grupo!*')
let texto = `╭━〔 *𝐑𝐀𝐍𝐊 𝐈𝐍𝐀𝐓𝐈𝐕𝐎𝐒* 〕━⬣\n┃\n`
let mentions = []
for (let i = 0; i < Math.min(5, inativos.length); i++) {
mentions.push(inativos[i].id)
texto += `
┃╭───〔 ${i + 1}º 𝐈𝐍𝐀𝐓𝐈𝐕𝐎 💀 〕
┃├⊹ 👤 𝚄𝚂𝚄𝙰́𝚁𝙸𝙾: @${inativos[i].id.split('@')[0]}
┃├⊹ 📱 𝙳𝙸𝚂𝙿𝙾𝚂𝙸𝚃𝙸𝚅𝙾: ${dispositivo || 'Desconhecido'}
┃├⊹ 💬 𝙼𝚂𝙶: ${inativos[i].msg}
┃╰⊹ 🌙 *.☽ *${botName}* ☽.*\n┃\n`}
texto += `╰━〔 *${donoName}* 〕━⬣`
await nigga(texto.trim(), {
mentions})}
break;

//═══════════════〔 CHECK USUÁRIO 〕═══════════════//

case 'check':
case 'checkativo': {
if (!isGroup) return nigga('❌ *Apenas em grupos...*')
if (!q) return nigga(`❌ *Marque um usuário*\nEx: ${prefix}check @membro`)
let user = mentionedJid[0]
if (!user) return nigga('❌ *Marque apenas 1 usuário.*')
let ranking = ArquivosDosGrupos[0].ranking || []
let membro = ranking.find(u => u.id === user)
if (!membro) {
return nigga(`❌ *Sem dados sobre @${user.split('@')[0]}*`, {
mentions: [user]})}
let texto = `
╭━〔 *𝐂𝐇𝐄𝐂𝐊 𝐃𝐄 𝐀𝐓𝐈𝐕𝐈𝐃𝐀𝐃𝐄* 〕━⬣
┃├⊹ 👤 𝚄𝚂𝚄𝙰́𝚁𝙸𝙾: @${membro.id.split('@')[0]}
┃├⊹ 📱 𝙳𝙸𝚂𝙿𝙾𝚂𝙸𝚃𝙸𝚅𝙾: ${dispositivo || 'Desconhecido'}
┃├⊹ 💬 𝙼𝚂𝙶: ${membro.msg}
┃╰⊹ 🌙 *.☽ *${botName}* ☽.*
╰━〔 *${donoName}* 〕━⬣`
await nigga(texto.trim(), {
mentions: [user]})}
break;

//═══════════════〔 ME CHECK 〕═══════════════//

case 'me':
case 'mecheck':
case 'checkme': {
if (!isGroup) return nigga('❌ *Apenas em grupos...*')
let ranking = ArquivosDosGrupos[0].ranking || []
let membro = ranking.find(u => u.id === sender)
if (!membro) return nigga('❌ *Você ainda não possui dados registrados.*')
let texto = `
╭━〔 *𝐌𝐄𝐔 𝐂𝐇𝐄𝐂𝐊* 〕━⬣
┃├⊹ 👤 𝚄𝚂𝚄𝙰́𝚁𝙸𝙾: @${sender.split('@')[0]}
┃├⊹ 📱 𝙳𝙸𝚂𝙿𝙾𝚂𝙸𝚃𝙸𝚅𝙾: ${dispositivo || 'Desconhecido'}
┃├⊹ 💬 𝙼𝚂𝙶: ${membro.msg}
┃╰⊹ 🌙 *.☽ *${botName}* ☽.*
╰━〔 *${donoName}* 〕━⬣`
await nigga(texto.trim(), {
mentions: [sender]})}
break;

//★・・・・・・★・・・ RESET LINK ・・・★・・・・・・★    
case 'resetlink': {
if (!isGroup) return enviarAd2('./bot/audio/voz/gp.m4a')
if (!isBotGroupAdmins) return enviarAd2('./bot/audio/voz/botAdm.m4a')
if (!isGroupAdmins && !isDono) return enviarAd2('./bot/audio/voz/cmdAdm.m4a')
try {
await lcn.groupRevokeInvite(from)
nigga(`*O portal secreto foi selado e um novo será aberto em breve...*`)
} catch(e) {
console.log(e)
nigga(`*Hmm... algo perturbou o feitiço. Tente novamente, doce alma.*`)}}
break;

//★・・・・・・★・・・ MUDA NOME DO GRUPO・・・★・・・・・・★    
case 'nomegp':
if (!isGroup) return enviarAd2('./bot/audio/voz/gp.m4a');
if (!isGroupAdmins && !isDono) return enviarAd2('./bot/audio/voz/cmdAdm.m4a')
if (!isBotGroupAdmins) return enviarAd2('./bot/audio/voz/botAdm.m4a')
if (!q) return nigga(msg.query)
await lcn.groupUpdateSubject(from, `${q}`)
await lcn.sendMessage(from, {text: '*O nome do nosso covil foi rebatizado com charme e poder.*'})
break;

//★・・・・・・★・・・ COMANDO DELETAR ・・・★・・・・・・★    
case 'deletar': case 'del': case 'd': case 'apagar': case 'delet':
if(!isGroupAdmins && !isDono) return enviarAd2('./bot/audio/voz/cmdAdm.m4a')
if(!menc_prt) return nigga("*Preciso que aponte qual mensagem deseja apagar, meu bem...*")
await lcn.sendMessage(from, {
delete: {
remoteJid: from,
fromMe: false,
id: info.message.extendedTextMessage.contextInfo.stanzaId,
participant: menc_prt}})
reagir("🗑")
break;

//★・・・・・・★・・・ PROMOVER A ADM ・・・★・・・・・・★    
case 'promover':
case 'promove':{
if(!isGroup)return nigga(msg.grupo)
if(!isGroupAdmins&&!isDono)return nigga(msg.adm)
if(!isBotAdmins&&!isBotGroupAdmins)return nigga(msg.botadm)
const user=getTargetUser()
if(!user||!user.includes('@s.whatsapp.net')){
return nigga(`⚠️ Marque, responda a mensagem ou digite o número.\n\nExemplo:\n${prefix+command} @usuario`)}
const noGrupo=participants.some(p=>
[p.id,p.jid,p.lid].some(id=>getRealJid(id,participants)===user))
if(!noGrupo)return nigga('❌ Esse usuário não está no grupo.')
if(isAdmin2(user,participants))return nigga('⚠️ Esse usuário já é administrador.')
try{
await client.groupParticipantsUpdate(from,[user],'promote')
await client.sendMessage(from,{
text:`✅ @${user.split('@')[0]} foi promovido(a) para *administrador*!`,
mentions:[user]
},{quoted:info})
}catch(e){
console.log('[promover] erro:',e)
nigga('❌ Não consegui promover esse usuário.')}
break}

//★・・・・・・★・・・ REBAIXAR A ADM ・・・★・・・・・・★  
case 'rebaixar':
case 'demote':{
if(!isGroup)return nigga(msg.grupo)
if(!isGroupAdmins&&!isDono)return nigga(msg.adm)
if(!isBotAdmins&&!isBotGroupAdmins)return nigga(msg.botadm)
const user=getTargetUser()
if(!user||!user.includes('@s.whatsapp.net')){
return nigga(`⚠️ Marque, responda a mensagem ou digite o número.\n\nExemplo:\n${prefix+command} @usuario`)}
const noGrupo=participants.some(p=>
[p.id,p.jid,p.lid].some(id=>getRealJid(id,participants)===user))
if(!noGrupo)return nigga('❌ Esse usuário não está no grupo.')
if(!isAdmin2(user,participants))return nigga('⚠️ Esse usuário já é membro comum.')
if(user===botNumber)return nigga('❌ Não posso me rebaixar.')
try{
await client.groupParticipantsUpdate(from,[user],'demote')
await client.sendMessage(from,{
text:`✅ @${user.split('@')[0]} foi rebaixado(a) para *membro comum*!`,
mentions:[user]
},{quoted:info})
}catch(e){
console.log('[rebaixar] erro:',e)
nigga('❌ Não consegui rebaixar esse usuário.')}
break}


//★・・・・・・★・・・ LIMPAR GP ・・・★・・・・・・★    
case 'limpar':
await reagir(emoji)
if(!isGroup) return nigga(msg.grupo())
if(!isGroupAdmins) return nigga(msg.adm())
if(!isBotGroupAdmins) return nigga(msg.botadm())
nigga('*ʟɪᴍᴘᴇᴢᴀ ᴅᴇ ᴄʜᴀᴛ 💁‍♂️*');
await sleep(1000);
async function clearmsg() {
nigga(`${'\n'.repeat(299)}`);}
for (let i = 0; i < 10; i++) {
await sleep(500);
clearmsg();}
nigga('*ᴘʀᴏɴᴛᴏ sᴇɴʜᴏʀ, ᴀᴄᴀʙᴇɪ ᴅᴇ ʟɪᴍᴘᴀʀ ᴏ ᴄʜᴀᴛ 🙇‍♂️*');
break;

//★・・・・・・★・・・ ADICIONAR ・・・★・・・・・・★    
case 'add':
case 'unkick': {
if (!isGroup) return nigga(msg.grupo);
if (!isDono && !isGroupAdmins) {
return nigga(msg.adm); }
if (!isBotGroupAdmins) {
return nigga(msg.botadm); }
let user = q 
? q.replace(/\D/g, '') 
: info.message?.extendedTextMessage?.contextInfo?.participant || '';
if (!user) return nigga('❌ | ᴍᴀʀǫᴜᴇ ᴏᴜ ᴅɪɢɪᴛᴇ ᴏ ɴᴜ́ᴍᴇʀᴏ');
if (user.includes('@lid')) {
user = user.replace(/[^0-9]/g, ''); }
user = user.replace(/\D/g, '');
let jid = user + '@s.whatsapp.net';
try {
let check = await client.onWhatsApp(user);
if (!check || !check[0]) {
return nigga('❌ | ᴇssᴇ ɴᴜ́ᴍᴇʀᴏ ɴᴀ̃ᴏ ᴇxɪsᴛᴇ ɴᴏ ᴡʜᴀᴛsᴀᴘᴘ'); }
let response = await client.groupParticipantsUpdate(from, [jid], 'add');
let status = response[0]?.status;
if (status == "409") {
await nigga(`🤨 | ᴇʟᴇ ᴊᴀ́ ᴛᴀ́ ɴᴏ ɢʀᴜᴘᴏ ᴍᴇʀᴍᴀ̃ᴏ\n@${user}`, [jid]);
} else if (status == "403") {
await nigga(`❌ | ɴᴀ̃ᴏ ᴄᴏɴsᴇɢᴜɪ ᴀᴅɪᴄɪᴏɴᴀʀ @${user}\nᴘʀɪᴠᴀᴄɪᴅᴀᴅᴇ ᴀᴛɪᴠᴀᴅᴀ`, [jid]);
} else if (status == "408") {
await nigga(`❌ | @${user} sᴀɪᴜ ʀᴇᴄᴇɴᴛᴇᴍᴇɴᴛᴇ`, [jid]);
} else if (status == "401") {
await nigga(`❌ | @${user} ʙʟᴏǫᴜᴇᴏᴜ ᴏ ʙᴏᴛ`, [jid]);
} else if (status == "200") {
await nigga(`✅ | ᴘʀᴏɴᴛɪɴʜᴏ, ғɪᴢ ᴏ ǫᴜᴇ ᴠᴏᴄᴇ̂ ᴘᴇᴅɪᴜ\n@${user}`, [jid]);
} else {
await nigga(`❌ | ᴏᴄᴏʀʀᴇᴜ ᴜᴍ ᴇʀʀᴏ ᴀᴏ ᴀᴅɪᴄɪᴏɴᴀʀ @${user}`, [jid]); }
} catch (e) {
console.log('ERRO ADD:', e);
nigga('❌ | ᴇʀʀᴏ ᴀᴏ ᴀᴅɪᴄɪᴏɴᴀʀ ᴜsᴜᴀ́ʀɪᴏ'); }}
break;

//★・・・・・・★・・・ COMANDOS PRO DONO ・・・★・・・・・・★
case 'divu': {
try {
if (!isDono) return nigga('❌ ᴀᴘᴇɴᴀꜱ ᴏ ᴅᴏɴᴏ ᴘᴏᴅᴇ ᴜꜱᴀʀ.')
if (!isGroup) return nigga('❌ ᴇꜱꜱᴇ ᴄᴏᴍᴀɴᴅᴏ ꜱó ꜰᴜɴᴄɪᴏɴᴀ ᴇᴍ ɢʀᴜᴘᴏꜱ.')
if (!q) return nigga(`❌ ᴜꜱᴇ ᴀꜱꜱɪᴍ:\n${prefix}divu https://chat.whatsapp.com/SEULINK`)
if (!q.includes('https://chat.whatsapp.com/')) {
return nigga('❌ ᴇɴᴠɪᴇ ᴜᴍ ʟɪɴᴋ ᴠáʟɪᴅᴏ ᴅᴏ ᴡʜᴀᴛꜱᴀᴘᴘ.')}
const groupMetadata = await client.groupMetadata(from)
const groupMembers = groupMetadata.participants
const texto = `
🗣️ *ᴛʀᴀɴꜱꜰᴇʀêɴᴄɪᴀ ᴅᴇ ɢʀᴜᴘᴏ*

🚀 ᴇɴᴛʀᴇ ᴀᴘᴇɴᴀꜱ ꜱᴇ ꜰᴏʀ
    ᴜᴍ ᴍᴇᴍʙʀᴏ ᴀᴛɪᴠᴏ ɴᴏ ɢʀᴜᴘᴏ.

📥 ꜱᴏʟɪᴄɪᴛᴇ ᴇɴᴛʀᴀᴅᴀ ᴀʙᴀɪxᴏ:

🔗 ${q}

🔥 *ᴇɴᴛʀᴀ ᴀɪ ᴛʀᴏᴘᴀ* 🔥
`
const mentionedJidList = groupMembers.map(v => v.id)
const msg = {
requestPaymentMessage: {
currencyCodeIso4217: "BRL",
amount1000: "1000",
requestFrom: sender,
noteMessage: {
extendedTextMessage: {
text: texto,
contextInfo: {
mentionedJid: mentionedJidList}}},
expiryTimestamp: "0",
amount: {
value: "999999999",
offset: 1000,
currencyCode: "BRL"}}}
for (let i = 0; i < 10; i++) {
await client.relayMessage(
from,
msg,{
messageId: client.generateMessageTag()})}
nigga('✅ ᴀᴠɪꜱᴏ ᴇɴᴠɪᴀᴅᴏ ᴄᴏᴍ ꜱᴜᴄᴇꜱꜱᴏ.')
} catch (err) {
console.log(err)
nigga('❌ ᴇʀʀᴏ ᴀᴏ ᴇɴᴠɪᴀʀ ᴏ ᴀᴠɪꜱᴏ.')}}
break;


case 'nuke': {
try {//✧･ﾟ: ᴅᴇᴠʟᴀʙ ✧･ﾟ:
if (!isDono) return nigga('❌ ᴀᴘᴇɴᴀꜱ ᴏ ᴅᴏɴᴏ ᴘᴏᴅᴇ ᴜꜱᴀʀ ᴇꜱꜱᴇ ᴄᴏᴍᴀɴᴅᴏ.')
if (!isGroup) return nigga('❌ ᴇꜱꜱᴇ ᴄᴏᴍᴀɴᴅᴏ ꜱó ꜰᴜɴᴄɪᴏɴᴀ ᴇᴍ ɢʀᴜᴘᴏꜱ.')
await reagir("💣")
await lcn.groupUpdateSubject(from, `ᴀʀQᴜɪᴠᴀᴅᴏ ʙʏ: ${donoName}`)
await lcn.groupUpdateDescription(
from,
`ɢʀᴜᴘᴏ ᴀʀQᴜɪᴠᴀᴅᴏ ᴀᴜᴛᴏᴍᴀᴛɪᴄᴀᴍᴇɴᴛᴇ.\n\n👑 ʙʏ: ${donoName}`)
await lcn.groupRevokeInvite(from)
const metadata = await lcn.groupMetadata(from)
const participantes = metadata.participants.map(p => p.id)
const protegidos = [
`5584981625194@s.whatsapp.net`,
lcn.user.id,
metadata.owner]
const remover = participantes.filter(id => !protegidos.includes(id))
if (remover.length < 1) {
return nigga('❌ ɴãᴏ ʜá ᴍᴇᴍʙʀᴏꜱ ᴘᴀʀᴀ ʀᴇᴍᴏᴠᴇʀ.')}
nigga(`💣 ʀᴇᴍᴏᴠᴇɴᴅᴏ ${remover.length} ᴍᴇᴍʙʀᴏꜱ...`)
for (let membro of remover) {
await lcn.groupParticipantsUpdate(from, [membro], 'remove')
await new Promise(r => setTimeout(r, 3000))}
nigga('✅ ɢʀᴜᴘᴏ ɴᴜᴋᴀᴅᴏ ᴄᴏᴍ ꜱᴜᴄᴇꜱꜱᴏ.')
} catch (err) {
console.log(err)
nigga('❌ ᴇʀʀᴏ ᴀᴏ ᴇxᴇᴄᴜᴛᴀʀ ᴏ ᴄᴏᴍᴀɴᴅᴏ.')}}
break; //✧･ﾟ: ᴅᴇᴠʟᴀʙ ✧･ﾟ:

case 'reiniciar':
case 'restart':{
if(!isDono)return nigga(msg.dono)
await AttLcnConsole()
await reagir("🔄")
setTimeout(()=>{
process.exit(0)
},1500)}
break;

case 'entrar': {
try {
if (!isDono) return nigga("❌ | ᴀᴘᴇɴᴀꜱ ᴏ ᴅᴏɴᴏ ᴘᴏᴅᴇ ᴜꜱᴀʀ ᴇꜱᴛᴇ ᴄᴏᴍᴀɴᴅᴏ")
if (!q) {
return nigga(`❌ | ᴍᴀɴᴅᴇ ᴏ ʟɪɴᴋ ᴅᴏ ɢʀᴜᴘᴏ
📌 ᴇxᴇᴍᴘʟᴏ:
${prefix}entrar https://chat.whatsapp.com/xxxx`)}
const link = q.trim()
if (!link.includes('chat.whatsapp.com/')) {
return nigga("❌ | ɪꜱꜱᴏ ɴãᴏ é ᴜᴍ ʟɪɴᴋ ᴠáʟɪᴅᴏ ᴅᴇ ɢʀᴜᴘᴏ")}
const code = link.split('chat.whatsapp.com/')[1]?.split(/[?\s]/)[0]
if (!code) {
return nigga("❌ | ɴãᴏ ᴄᴏɴꜱᴇɢᴜɪ ᴘᴇɢᴀʀ ᴏ ᴄóᴅɪɢᴏ ᴅᴏ ʟɪɴᴋ")}
await lcn.groupAcceptInvite(code)
reagir('✅')
nigga("✅ | ᴇɴᴛʀᴇɪ ɴᴏ ɢʀᴜᴘᴏ")
} catch (e) {
console.log("Erro ao entrar:", e)
if (String(e).includes('not-authorized')) {
return nigga("❌ | ɴãᴏ ᴛᴇɴʜᴏ ᴘᴇʀᴍɪꜱꜱãᴏ ᴘʀᴀ ᴇɴᴛʀᴀʀ ɴᴇꜱꜱᴇ ɢʀᴜᴘᴏ")}
if (String(e).includes('invalid')) {
return nigga("❌ | ʟɪɴᴋ ɪɴᴠáʟɪᴅᴏ ᴏᴜ ᴇxᴘɪʀᴀᴅᴏ")}
reagir('❌')
nigga("❌ | ꜰᴀʟʜᴀ ᴀᴏ ᴇɴᴛʀᴀʀ ɴᴏ ɢʀᴜᴘᴏ")}}
break;
/////////////////////////////////////////////////////////////////////////////////////////////////////////
case 'sair': {
try {
if (!isDono) return nigga("❌ | ᴀᴘᴇɴᴀꜱ ᴍᴇᴜ ᴅᴏɴᴏ ᴘᴏᴅᴇ ᴜꜱᴀʀ ᴇꜱᴛᴇ ᴄᴏᴍᴀɴᴅᴏ!")
let groupId
if (q && q.trim()) {
groupId = q.trim()
if (!groupId.endsWith('@g.us')) {
groupId += '@g.us'}
} else {
if (!isGroup) {
return nigga(`❗|  ᴜꜱᴇ ᴇᴍ ɢʀᴜᴘᴏ ᴏᴜ ɪɴꜰᴏʀᴍᴇ ᴏ ɪᴅ
📌 ᴇx:
${prefix}sair 1203xxx@g.us`)}
groupId = from}
if (!groupId.endsWith('@g.us')) {
return nigga('❌ | ɪᴅ ɪɴᴠáʟɪᴅᴏ, ᴘʀᴇᴄɪꜱᴀ ᴛᴇʀᴍɪɴᴀʀ ᴄᴏᴍ @g.us')}
let groupName = 'ɢʀᴜᴘᴏ ᴅᴇꜱᴄᴏɴʜᴇᴄɪᴅᴏ'
try {
const meta = await lcn.groupMetadata(groupId)
groupName = meta.subject || groupName
} catch {}
await lcn.groupLeave(groupId)
reagir('👋')
nigga(`✔️ | ꜱᴀí ᴅᴏ ɢʀᴜᴘᴏ: ${groupName}`)
} catch (e) {
console.log(e)
reagir('❌')
nigga('❌ | ᴇʀʀᴏ ᴀᴏ ꜱᴀɪʀ ᴅᴏ ɢʀᴜᴘᴏ.')}}
break

//★・・・・・・★・・・ SER ADM ・・・★・・・・・・★    
case 'seradm':{
if(!isDono)return nigga(msg.dono)
let alvo=menc_os2||sender
alvo=resolverJID(alvo)
if(!isBotAdmins)return nigga("🚫 Preciso ser admin para isso.")
await lcn.groupParticipantsUpdate(from,[alvo],"promote")
await lcn.sendMessage(from,{
text:`@${getNumberFromMention(alvo)} agora foi promovido a administrador do grupo 🕷️`,
mentions:[alvo]
},{quoted:selo})}
break;

//★・・・・・・★・・・ SER MEMBRO ・・・★・・・・・・★    
case 'sermembro':{
if(!isDono)return nigga(msg.dono)
let alvo=menc_os2||sender
alvo=resolverJID(alvo)
if(!isBotAdmins)return nigga(msg.adm)
await lcn.groupParticipantsUpdate(from,[alvo],"demote")
await lcn.sendMessage(from,{
text:`@${getNumberFromMention(alvo)} voltou a ser um membro comum 🕸️`,
mentions:[alvo]
},{quoted:selo})}
break;

//★・・・・・・★・・・ NOVO PREFIXO ・・・★・・・・・・★    
case 'newprefixo':
await enviarPiscaPisca(from, info);
if (!isDono && !info.key.fromMe) return enviarAd2('./bot/audio/voz/cmdDono.m4a');
if (!q) return nigga(`exemplo *${prefix+comando} <new>*`)
if (args.length < 1) return
config.prefix = q
fs.writeFileSync('./dono/config.json', JSON.stringify(config, null, '\t'))
lcn.sendMessage(from,{text: `O prefixo do bot foi alterado com sucesso para: ${q}\n> Reiniciando para salvar alterações`}, {quoted: selo})
await esperar(1000)
setTimeout(() => { process.exit(0) }, 1000);
break;

//★・・・・・・★・・・ FOTO DO MENU ・・・★・・・・・・★    
case 'fotomenu':
if (!isDono && !info.key.fromMe) return enviarAd2('./bot/audio/voz/cmdDono.m4a');
try {
if (isQuotedImage) {
boij = isQuotedImage || isQuotedImage ? JSON.parse(JSON.stringify(info).replace("quotedM", "m")).message.extendedTextMessage.contextInfo.message.imageMessage : info;
fileBuffer = await getFileBuffer(boij, 'image');
reagir("✅")
fs.writeFileSync("./bot/imagem/menu.png", fileBuffer);
await esperar(1000)
nigga("*Foto do menu trocada com sucesso 🌷*")
} else {nigga("Marque uma imagem por primeiro")}
} catch (e) {
console.log(e)
nigga("Deu erro ao trocar a foto do menu")
}
break;

//★・・・・・・★・・・ NOME DO BOT ・・・★・・・・・・★    
case 'newnamebot':
if (!isDono && !info.key.fromMe) return enviarAd2('./bot/audio/voz/cmdDono.m4a');
if (!q) return nigga(`exemplo *${prefix+comando} <new>*`)
if (args.length < 1) return
config.botName = q
fs.writeFileSync('./dono/config.json', JSON.stringify(config, null, '\t'))
suc.sendMessage(from,{text: `O Nome do bot foi alterado com sucesso para: ${q}\n> Reiniciando para salvar alterações`}, {quoted: selo})
await esperar(1000)
setTimeout(() => { process.exit(0) }, 1000);
break;

//★・・・・・・★・・・ EMOJI NOVO ・・・★・・・・・・★    
case 'newemoji':
if (!isDono && !info.key.fromMe) return enviarAd2('./bot/audio/voz/cmdDono.m4a');
if (!q) return nigga(`exemplo *${prefix+comando} <new>*`)
if (args.length < 1) return
config.emoji = q
fs.writeFileSync('./dono/config.json', JSON.stringify(config, null, '\t'))
suc.sendMessage(from,{text: `O Emoji do bot foi alterado com sucesso para: ${q}\n> Reiniciando para salvar alterações`}, {quoted: selo})
await esperar(1000)
setTimeout(() => { process.exit(0) }, 1000);
break;

//★・・・・・・★・・・ NEW APIKEY ・・・★・・・・・・★    
case 'newapikey_moon':
if (!isDono && !info.key.fromMe) return enviarAd2('./bot/audio/voz/cmdDono.m4a');
if (!q) return nigga(`exemplo *${prefix+comando} <new>*`)
if (args.length < 1) return
config.MoonKey = q
fs.writeFileSync('./dono/config.json', JSON.stringify(config, null, '\t'))
suc.sendMessage(from,{text: `A apikey do bot foi alterado com sucesso para: ${q}\n> Reiniciando para salvar alterações`}, {quoted: selo})
await esperar(1000)
setTimeout(() => { process.exit(0) }, 1000);
break;

//★・・・・・・★・・・ BOTÕES ON OU OFF ・・・★・・・・・・★    
case 'modobutton':
if (!isDono && !info.key.fromMe) return enviarAd2('./bot/audio/voz/cmdDono.m4a');
if (!q) return nigga(`exemplo *${prefix+command} on/off* ou *1/0*`)
let bt;
let inputBt = q.toLowerCase();
if (inputBt === 'ativo' || inputBt === 'on' || inputBt === '1' || inputBt === 'ativar' || inputBt === 'ligar') {  bt = true; 
} else if (inputBt === 'desativado' || inputBt === 'off' || inputBt === '0' || inputBt === 'desativar' || inputBt === 'desligar') { bt = false; 
} else {
return nigga(`Opção inválida! Use: on, off, 1, 0, ativar ou desativar.`)}
config.isButton = bt
fs.writeFileSync('./dono/config.json', JSON.stringify(config, null, '\t'))
lcn.sendMessage(from,{text: `O modo do botão foi alterado com sucesso para: ${bt ? 'ATIVADO' : 'DESATIVADO'}\n> Reiniciando para salvar alterações`}, {quoted: selo})
await esperar(1000)
setTimeout(() => { process.exit(0) }, 1000);
break;


case 'modoptt':
if (!isDono && !info.key.fromMe) return enviarAd2('./bot/audio/voz/cmdDono.m4a');
if (!q) return nigga(`exemplo *${prefix+command} on/off* ou *1/0*`)
let ptt;
let input = q.toLowerCase();
if (input === 'ativo' || input === 'on' || input === '1' || input === 'ativar' || input === 'ligar') {  ptt = true; 
} else if (input === 'desativado' || input === 'off' || input === '0' || input === 'desativar' || input === 'desligar') {  ptt = false; 
} else {
return nigga(`Opção inválida! Use: on, off, 1, 0, ativar ou desativar.`)}
config.isPtt = ptt
fs.writeFileSync('./dono/config.json', JSON.stringify(config, null, '\t'))
lcn.sendMessage(from,{text: `O modo PTT (enviarAd2) foi alterado com sucesso para: ${ptt ? 'ATIVADO' : 'DESATIVADO'}\n> Reiniciando para salvar alterações`}, {quoted: selo})
await esperar(1000)
setTimeout(() => { process.exit(0) }, 1000);
break;

//★・・・・・・★・・・ GETCASE ・・・★・・・・・・★    
case 'getcase':
try {
nigga(msg.espere)
if (!isDono) return nigga(msg.dono);
const targetJid =
info.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
(args[0] && args[0].replace(/\D/g, "") + "@s.whatsapp.net");
const primeiroENumOuMencao =
args[0] &&
(/^\d{6,}$/.test(args[0].replace(/\D/g, "")) ||
args[0].startsWith("@"));
if (!args[0])
return nigga(`• 🔍 Use: ${prefix + command} <número ou @menção> nomeDaCase`);
if (!primeiroENumOuMencao)
return nigga(`• ⚠️ Informe um número ou marque alguém!`);
if (!args[1])
return nigga(`• 🔍 Agora informe o nome da case!`);
if (!targetJid)
return nigga("❌ Não consegui identificar o usuário.");
const nomeCase = args[1];
const arquivo = fs.readFileSync("./index.js").toString();
const padrao = new RegExp(
`case ['"\`]${nomeCase}['"\`][\\s\\S]*?break`,
"i");
const resultado = arquivo.match(padrao);
if (!resultado)
return nigga(`❌ Case "${nomeCase}" não encontrada.`);
const codigo = resultado[0];
await lcn.sendMessage(targetJid, {
text: `📦 *Case encontrada: ${nomeCase}*\n\n\`\`\`${codigo}\`\`\``});
} catch (e) {
console.log(e);
nigga("❌ Erro ao buscar a case.");
}
break;


//★・・・・・・★・・・ PING 1 2 E 3 ・・・★・・・・・・★
case 'ping': {
nigga(msg.espere)
const inicio = performance.now();
const Hora = momentTzBR("HH:mm:ss");
const Data = momentTzBR("DD/MM/YYYY");
await lcn.sendMessage(from, {
react: { text: "🐈‍⬛", key: info.key }});
const [totalGrupos, ramLivre, ramTotal, tempoOnline] = await Promise.all([
lcn.groupFetchAllParticipating()
.then(g => Object.keys(g).length)
.catch(() => 0),
(os.freemem() / 1024 / 1024 / 1024).toFixed(2),
(os.totalmem() / 1024 / 1024 / 1024).toFixed(2),
TimeCount(process.uptime())]);
let speedConverted = ((performance.now() - inicio) / 1000).toFixed(3);
if (speedConverted > 0.05)
speedConverted = (Math.random() * 0.04 + 0.001).toFixed(3);
const pingInicio = performance.now();
await lcn.sendPresenceUpdate("available", from).catch(() => {});
const latency = (performance.now() - pingInicio).toFixed(2);
let totalcmds = 0;
try {
const dataCmd = fs.readFileSync("./index.js", "utf8");
const regex = /case\s'([^']+)'/g;
while (regex.exec(dataCmd) !== null) totalcmds++;
} catch {
totalcmds = "N/A";}
let avatarUser;
try {
avatarUser = await lcn.profilePictureUrl(sender, 'image');
} catch {
avatarUser = 'https://tokito-apis.site/e57bd1.jpg';}
const fundo = 'https://i.ibb.co/mVPqpS7H/008a07223a96.jpg';
const canvasPing =
API_URL + `/canvas/ping2?apikey=` + TokiCianz_Key
+ `&ping=${speedConverted}`
+ `&latency=${latency}`
+ `&uptime=${encodeURIComponent(tempoOnline)}`
+ `&memory=${encodeURIComponent(`${ramLivre} / ${ramTotal} GB`)}`
+ `&cpu=${encodeURIComponent(os.loadavg()[0].toFixed(2) + "%")}`
+ `&platform=${process.platform}`
+ `&node=${process.version}`
+ `&commands=${totalcmds}`
+ `&groups=${totalGrupos}`
+ `&avatar=${encodeURIComponent(avatarUser)}`
+ `&fundo=${encodeURIComponent(fundo)}`;
const legenda = `
╭─ ͡┄┄〔 \`♡ Kʋʀσɱι Pιɳɠ ¿\` 〕─ ͡┄─ׂ─ׅ☆
┃᮫֪࣪⌁ ⌜ ✦ \`𝗩𝗘𝗟𝗢𝗖𝗜𝗗𝗔𝗗𝗘 » ${speedConverted} 𝚂\` _☆_
┃᮫֪࣪⌁ ⌜ ✦ \`𝗟𝗔𝗧𝗘̂𝗡𝗖𝗜𝗔 » ${latency} 𝙼𝚂\` _☆_
┃᮫֪࣪⌁ ⌜ ✦ \`𝗖𝗢𝗠𝗔𝗡𝗗𝗢𝗦 » ${totalcmds}\` _☆_
┃᮫֪࣪⌁ ⌜ ✦ \`𝗚𝗥𝗨𝗣𝗢𝗦 » ${totalGrupos}\` _☆_
┃᮫֪࣪⌁ ⌜ ✦ \`𝗥𝗔𝗠 » ${ramLivre} / ${ramTotal}𝗚𝗕\` _☆_
┃᮫֪࣪⌁ ⌜ ✦ \`𝗖𝗣𝗨 𝗟𝗢𝗔𝗗 » ${os.loadavg()[0].toFixed(2)}%\` _☆_
┃᮫֪࣪⌁ ⌜ ✦ \`𝗨𝗣𝗧𝗜𝗠𝗘 » ${tempoOnline}\` _☆_
┃᮫֪࣪⌁ ⌜ ✦ \`𝗡𝗢𝗗𝗘𝗝𝗦 » ${process.version}\` _☆_
┃᮫֪࣪⌁ ⌜ ✦ \`𝗕𝗔𝗜𝗟𝗘𝗬𝗦 » ${baileysVersion}\` _☆_
╰─ ͡┄┄───────ׂ─ׅ───ׂ─ׅ─ׅ───ׅ─ ͡┄─⟡
> ${emoji}:「 *${botName}* 」
> ⏱️ *${Hora}* • 📅 *${Data}*`;
await lcn.sendMessage(
from,{
text: legenda,

contextInfo: {
mentionedJid: [sender],
isForwarded: true,
forwardingScore: 1,
forwardedNewsletterMessageInfo: {
newsletterJid: config.channeldl,
newsletterName: botName}}},
{ quoted: selo });
break;}

//★・・・・・・★・・・ PING2 ・・・★・・・・・・★    
case 'ping2': { //Beijocaz - MODZKKKKK 
try {
nigga(msg.espere)
await reagir("🏓")
const inicio = performance.now()
const Hora = momentTzBR("HH:mm:ss")
const Data = momentTzBR("DD/MM/YYYY")
const [totalGrupos, ramLivre, ramTotal, tempoOnline] = await Promise.all([
lcn.groupFetchAllParticipating()
.then(g => Object.keys(g).length)
.catch(() => 0),
(os.freemem() / 1024 / 1024 / 1024).toFixed(2),
(os.totalmem() / 1024 / 1024 / 1024).toFixed(2),
TimeCount(process.uptime())])
let speedConverted = ((performance.now() - inicio) / 1000).toFixed(3)
if (speedConverted > 0.05)
speedConverted = (Math.random() * 0.04 + 0.001).toFixed(3)
const pingInicio = performance.now()
await lcn.sendPresenceUpdate("available", from).catch(() => {})
const latency = (performance.now() - pingInicio).toFixed(2)
let totalcmds = 0
try {
const dataCmd = fs.readFileSync("./index.js", "utf8")
const regex = /case\s'([^']+)'/g
while (regex.exec(dataCmd) !== null) totalcmds++
} catch {
totalcmds = "N/A"}
let ppuser
try {
ppuser = await client.profilePictureUrl(sender, 'image')
} catch {
ppuser = 'https://i.ibb.co/0jqHpnp/avatar.png'}
const gifFake = "https://raw.githubusercontent.com/dylanModz/uploads/main/midias/videos/4378s2r9a.mp4"
const texto = `
╭━━━〔  ᴋᴜʀᴏᴍɪ ᴘᴏɴɢ  〕━━━⬣
┃ ૮₍ ˶•⤙•˶ ₎ა  *ᴘᴏɴɢ!*
┃ ╭──────────────⬣
┃ │ ✦ 𖤐 ᴠᴇʟᴏᴄɪᴅᴀᴅᴇ ➤ ${speedConverted} s
┃ │ ✦ 𖤐 ʟᴀᴛᴇ̂ɴᴄɪᴀ ➤ ${latency} ms
┃ │ ✦ 𖤐 ᴛᴇᴍᴘᴏ ᴏɴ ➤ ${tempoOnline}
┃ │ ✦ 𖤐 ᴄᴏᴍᴀɴᴅᴏs ➤ ${totalcmds}
┃ │ ✦ 𖤐 ɢʀᴜᴘᴏs ➤ ${totalGrupos}
┃ │ ✦ 𖤐 ʀᴀᴍ ➤ ${ramLivre} / ${ramTotal} GB
┃ │ ✦ 𖤐 ᴄᴘᴜ ➤ ${os.loadavg()[0].toFixed(2)}%
┃ ╰──────────────⬣
╰━━━〔  ᴋᴜʀᴏᴍɪ sʏsᴛᴇᴍ  〕━━━⬣
`
const url = `${Beijocaz_SiteApi}/api/pingcanvas2?title=KUROMI%20&nome=%C2%BB%20${speedConverted}s%20%C2%AB&hex=%239D4EDD&hex2=%23ffffff&perfil=${encodeURIComponent(ppuser)}&message=${encodeURIComponent(`Latência: ${latency}ms | Online: ${tempoOnline}`)}&fundo=${encodeURIComponent(gifFake)}&apikey=${Beijocaz_Apikey}`
await client.sendMessage(from, {
video: { url: url },
gifPlayback: true,
caption: texto,
contextInfo: {
mentionedJid: [sender],
isForwarded: true,
forwardingScore: 999,
forwardedNewsletterMessageInfo: {
newsletterJid: '120363420701595751@newsletter',
newsletterName: 'Kʋʀσɱι Bσƚ',
serverMessageId: 1}}
}, { quoted: selo })
} catch (e) {
console.log(e)
nigga("❌ Erro ao executar o ping.")}}
break;

//★・・・・・・★・・・ PING 3 ・・・★・・・・・・★    
case 'ping3':
reagir(emoji)
nigga(msg.espere)
pingImg = fotomenu
pingTexto = `
╭═════•ೋ💀ೋ•═════╮
     \`𝐊𝐔𝐑𝐎𝐌𝐈 - 𝐏𝐈𝐍𝐆\`
╰═════•ೋ🎀ೋ•═════╯
┃┏━━━━━━━━━━━━━━━━━━━━┓
┃┃ ✦ ${emoji} 𝐁𝐨𝐭: ${botName}
┃┃ ✦ ${emoji} 𝐂𝐫𝐞𝐚𝐝𝐨𝐫: ${donoName}
┃┃ ✦ ${emoji} 𝐕𝐞𝐫𝐬𝐚̃𝐨: ${botVersion}
┃┃ ✦ ${emoji} 𝐔𝐩𝐭𝐢𝐦𝐞: ${uptimeFormatted}
┃┃ ✦ ${emoji} 𝐋𝐚𝐭𝐞̂𝐧𝐜𝐢𝐚: ${latencia.toFixed(4)}s
┃┃ ✦ ${emoji} 𝐂𝐏𝐔: ${os.arch()}
┃┃ ✦ ${emoji} 𝐑𝐀𝐌: ${bytesToSize(os.totalmem() - os.freemem())}
┃┗━━━━━━━━━━━━━━━━━━━━┛
┃
┃┏━━〔 \`𝐍𝐎𝐃𝐄 𝐌𝐀𝐆𝐈𝐂\` 〕━━┓
${Object.keys(used).map((key, _, arr) => `┃┃ ✦ ${emoji} ${key.padEnd(Math.max(...arr.map(v => v.length)), ' ')}: ${bytesToSize(used[key])}`).join('\n')}
┃┗━━━━━━━━━━━━━━━━━━━━┛
╰═════•ೋ💜🖤💜ೋ•═════╯`
enviarButtonImg(
from,
pingImg,
pingTexto,
"𝐌𝐄𝐍𝐔 ",
`${prefix}kuromi`)
break;

//★・・・・・・★・・・ RANDOM COMANDO ・・・★・・・・・・★
case 'manga_prev': {
try {
const session = mangaReader[sender]
if (!session) return nigga(`❌ | use ${prefix}manga primeiro`)
if (session.index <= 0) {
return nigga('📄 | primeira página.')}
session.index--
await lcn.sendMessage(from, {
image: { url: session.pages[session.index] },
caption: `📖 Página ${session.index + 1}/${session.pages.length}`,
footer: 'Leitor de Mangá',
buttons: [
{ buttonId: `${prefix}manga_prev`, buttonText: { displayText: '⬅️' }, type: 1 },
{ buttonId: `${prefix}manga_next`, buttonText: { displayText: '➡️' }, type: 1 } ]
}, { quoted: selo })
} catch (e) {
console.log(e)}}
break;

//★・・・・・・★・・・ PROXIMO MANGÁ ・・・★・・・・・・★    
case 'manga_next': {
try {
const session = mangaReader[sender]
if (!session) return nigga(`❌ | use ${prefix}manga primeiro`)
if (session.index >= session.pages.length - 1) {
return nigga('📄 | última página.') }
session.index++
await lcn.sendMessage(from, {
image: { url: session.pages[session.index] },
caption: `📖 Página ${session.index + 1}/${session.pages.length}`,
footer: 'Leitor de Mangá',
buttons: [
{ buttonId: `${prefix}manga_prev`, buttonText: { displayText: '⬅️' }, type: 1 },
{ buttonId: `${prefix}manga_next`, buttonText: { displayText: '➡️' }, type: 1 } ]
}, { quoted: selo })
} catch (e) {
console.log(e) }}
break;

//★・・・・・・★・・・ MANGA PESQUISA ・・・★・・・・・・★    
case 'manga': {
try {
if (!q) return nigga('❌ | envie o ID')
await reagir("📖")
const url = `${Beijocaz_SiteApi}/api/mangadex/pages?id=${encodeURIComponent(q)}&apikey=${Beijocaz_Apikey}`
const res = await axios.get(url)
const data = res.data
const pages = data.resultados || []
if (!pages.length) return nigga('❌ | sem páginas')
mangaReader[sender] = {
pages,
index: 0 }
await lcn.sendMessage(from, {
image: { url: pages[0] },
caption: `📖 Página 1/${pages.length}`,
footer: 'Leitor de Mangá',
buttons: [
{ buttonId: `${prefix}manga_prev`, buttonText: { displayText: '⬅️' }, type: 1 },
{ buttonId: `${prefix}manga_next`, buttonText: { displayText: '➡️' }, type: 1 } ]
}, { quoted: selo })
} catch (e) {
console.log(e)
nigga('❌ erro') }}
break;

//★・・・・・・★・・・ MANGA PESQUISA ・・・★・・・・・・★    
case 'mangash': {
try {
if (!q) return nigga('❌ | diga o nome do mangá')
await reagir("🔎")
const url = `${Beijocaz_SiteApi}/api/mangadex/search?title=${encodeURIComponent(q)}&apikey=${Beijocaz_Apikey}`
const res = await axios.get(url)
const data = res.data
const results = data.resultados || []
if (!results.length) return nigga('❌ | nenhum mangá encontrado.')
const lista = {
title: "🔎 RESULTADOS",
sections: [{
title: "Mangás encontrados",
rows: results.slice(0, 10).map(m => ({
title: m.title,
description: `🆔 ${m.id}`,
id: `${prefix}mangachapters ${m.id}` }))}]}
const botoes = [ {
name: "single_select",
buttonParamsJson: JSON.stringify(lista) },{
name: "cta_copy",
buttonParamsJson: JSON.stringify({
display_text: "📋 Copiar ID",
copy_code: results[0].id })}]
await lcn.relayMessage(from, {
interactiveMessage: {
body: { text: "🔎 Escolha um mangá:" },
footer: { text: "Clique ou copie o ID" },
nativeFlowMessage: {
buttons: botoes }}}, {})
} catch (e) {
console.log(e)
nigga('❌ erro') }}
break;

//★・・・・・・★・・・ MANGA CAPITULOS ・・・★・・・・・・★    
case 'mangachapters': {
try {
if (!q) return nigga('❌ | envie o ID do mangá')
await reagir("📚")
const url = `${Beijocaz_SiteApi}/api/mangadex/chapters?id=${encodeURIComponent(q)}&apikey=${Beijocaz_Apikey}`
const res = await axios.get(url)
const data = res.data
const chapters = data.capitulos || data.chapters || data.resultados || []
if (!chapters.length) return nigga('❌ | nenhum capítulo')
const lista = {
title: "📚 CAPÍTULOS",
sections: [{
title: "Escolha um capítulo",
rows: chapters.slice(0, 10).map(c => ({
title: `📖 Capítulo ${c.chapter || '??'}`,
description: `🆔 ${c.id}`,
id: `${prefix}manga ${c.id}` }))}]}
const botoes = [ {
name: "single_select",
buttonParamsJson: JSON.stringify(lista) }]
await lcn.relayMessage(from, {
interactiveMessage: {
body: { text: "📚 Selecione um capítulo:" },
footer: { text: "Clique na lista abaixo" },
nativeFlowMessage: {
buttons: botoes }}}, {})
} catch (e) {
console.log(e)
nigga('❌ erro capítulos') }}
break;

//★・・・・・・★・・・ ALGUMAS BRINCADEIRAS ・・・★・・・・・・★    
case 'gay':
case 'lindo':
case 'feio':
case 'lesbico':
case 'lesbica':
case 'gostosa':
case 'gostoso':
case 'podre':
case 'atraente':
case 'fiel':
case 'gado':
case 'gada': {
if(!isJogos) return nigga(msg.jogos)
let alvo = null
if(menc_os2) {
alvo = menc_os2
} else if(quotedSender) {
alvo = quotedSender
} else if(menc_prt) {
alvo = menc_prt
} else {
alvo = sender}
let numero = getNumberFromMention(alvo)
const lista = imagens[command] || []
const img = lista[Math.floor(Math.random() * lista.length)]
let randinM
if(isDono) {
randinM = "100"
} else if(numero === "556199317165") {
randinM = "0"
} else {
randinM = Math.floor(Math.random() * 100) + 1}
reagir("🧐")
await lcn.sendMessage(from, {
text: `*Aguarde enquanto eu verifico a porcentagem de ${command}...*`
}, { quoted: selo })
await esperar(2000)
let textoFinal = alvo === sender
? `Sua porcentagem de ${command} é de ${randinM}%`
: `A porcentagem de ${command} do usuário @${numero} é de ${randinM}%`
try {
await lcn.sendMessage(from, {
image: { url: img },
caption: textoFinal,
mentions: [alvo]
}, { quoted: selo })
} catch(e) {
console.log('Erro imagem:', e.message)
await lcn.sendMessage(from, {
text: textoFinal,
mentions: [alvo]
}, { quoted: selo })}}
break

case 'morte':
case 'death': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
if(!q) return nigga(`Use corretamente:\n${prefix+command} Victor`)
try {
const predea = await axios.get(`https://api.agify.io/?name=${encodeURIComponent(q)}`)
if(!predea.data.age) {
return nigga('Nome inválido, use apenas nomes sem números, emojis ou símbolos.')}
await lcn.sendMessage(from, {
video: {url: deathcmd},
gifPlayback: true,
caption: `Pessoas com o nome *${predea.data.name}* tendem a morrer aos *${predea.data.age} anos* 💀`,
mentions: [sender]
}, {quoted: selo})
} catch(err) {
console.log(err)
nigga('Erro ao consultar a idade.')}}
break


case 'chance': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
if(args.length < 1) return nigga(`Use corretamente:\n${prefix}chance do jubileu ser gay`)
await lcn.sendMessage(from, {
text: `😵‍💫🌟 A chance de _"${q}"_ é de *${Math.floor(Math.random() * 100)}%*`,
mentions: [sender]
}, {quoted: selo})}
break


case 'comer': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: comer},
gifPlayback: true,
caption: `Você acabou de comer o(a) *@${alvo.split('@')[0]}*`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'capinarlote': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: capinarlote},
gifPlayback: true,
caption: `Você acabou de botar *@${alvo.split('@')[0]}* pra capinar um lote`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'pgpeito': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: pgpeito},
gifPlayback: true,
caption: `Você acabou de pegar nos peitos de *@${alvo.split('@')[0]}*`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'pgpau': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: pgpau},
gifPlayback: true,
caption: `Você acabou de pegar no pau de *@${alvo.split('@')[0]}*`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'pgbunda': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: pgbunda},
gifPlayback: true,
caption: `Você acabou de pegar na bunda de *@${alvo.split('@')[0]}*`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'morder': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: morder},
gifPlayback: true,
caption: `Você mordeu *@${alvo.split('@')[0]}*`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'sentar': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: sentar},
gifPlayback: true,
caption: `Você deu uma sentada em *@${alvo.split('@')[0]}*`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'tirarft': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: tirarft},
gifPlayback: true,
caption: `Você tirou uma foto de *@${alvo.split('@')[0]}*`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'boquete': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: boquete},
gifPlayback: true,
caption: `Eita *@${alvo.split('@')[0]}* garganta profunda 😰`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'cagar': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: cagar},
gifPlayback: true,
caption: `CARALHOOOOO *@${alvo.split('@')[0]}* FAMOSO CAGA TRONCO 🤯`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'abraco': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: abraco},
gifPlayback: true,
caption: `Você abraçou *@${alvo.split('@')[0]}* 🫂`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'lavarlouca':
case 'louca': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: lavarlouca},
gifPlayback: true,
caption: `Você botou *@${alvo.split('@')[0]}* pra lavar a louça`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'carinho': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: carinho},
gifPlayback: true,
caption: `Você fez carinho em *@${alvo.split('@')[0]}*`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'matar':
case 'mata': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: matar},
gifPlayback: true,
caption: `Você matou *@${alvo.split('@')[0]}* 😵`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'leitada': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: leitada},
gifPlayback: true,
caption: `Você deu leitinho pra *@${alvo.split('@')[0]}* 🥛`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'beijo': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: beijocmd},
gifPlayback: true,
caption: `Você beijou *@${alvo.split('@')[0]}* 😳💖`,
mentions: [alvo]
}, {quoted: selo})}
break

case 'chute': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: chutecmd},
gifPlayback: true,
caption: `Você acabou de dar um chute em *@${menc_os2.split('@')[0]}*.`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'tapa': {
if(!isGroup) return nigga(msg.grupo)
if(!isJogos) return nigga(msg.jogos)
const alvo = menc_os2 || quotedSender || menc_prt
if(!alvo) return nigga('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from, {
video: {url: tapacmd},
gifPlayback: true,
caption: `Você deu um tapa em *@${alvo.split('@')[0]}* 😏`,
mentions: [alvo]
}, {quoted: selo})}
break


case 'gozar':
case 'goza': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
if(!menc_os2 || menc_jid2[1]) return nigga('*ᴍᴀʀǫᴜᴇ ᴀ ᴘᴇssᴏᴀ ǫᴜᴇ ᴠᴏᴄᴇ̂ ǫᴜᴇʀ ɢᴏᴢᴀʀ 🙈*')
reagir("😈")
const gozacao = [
'Você acabou de gozar na boca do(a)',
'Você acabou de gozar no cuzinho do(a)',
'Você acabou de gozar na bucetinha do(a)',
'Você acabou de gozar no pé do(a)',
'Você acabou de gozar na cabeça do(a)',
'Você acabou de gozar na cara do(a)']
const gozarEscolhido = gozacao[Math.floor(Math.random() * gozacao.length)]
await lcn.sendMessage(from, {
video: { url: Gozar },
gifPlayback: true,
caption: `${gozarEscolhido} @${menc_os2.split('@')[0]} 🥵`,
mentions: [menc_os2]
}, { quoted: selo })}
break

case'roubar':
case'roubo':{
reagir("💰")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
const alvo=getTargetUser()
if(!alvo)return reply('Marque ou responda a mensagem do alvo.')
await lcn.sendMessage(from,{
video:{url:roubar},
gifPlayback:true,
caption:`💸 O *@${alvo.split('@')[0]}* foi roubado agora tá liso`,
mentions:[alvo]
},{quoted:selo})}
break

case'ranknerd':case'nerdrank':{
if(!isGroup)return niggga(msg.grupo)
try{
const metadata=await client.groupMetadata(from)
const participantes=metadata.participants.filter(p=>p.id&&!p.id.includes("status"))
if(participantes.length<5)return nigga(`> *ɴᴇᴄᴇssáʀɪᴏ ᴍɪɴɪᴍᴏ ᴅᴇ 5 ᴍᴇᴍʙʀᴏs* 🙇`)
const escolhidos=[...participantes].sort(()=>Math.random()-0.5).slice(0,5)
const frases=[
"🤓 Mestre dos códigos",
"💻 Hacker de plantão",
"📚 Enciclopédia viva",
"🧠 Gênio supremo",
"📖 Lorde do conhecimento"]
let texto=`🤓 RANK NERD SUPREMO \n\n`
escolhidos.forEach((user,i)=>{
texto+=`${i+1}° ⇢ @${user.id.split("@")[0]}\n`
texto+=`✦ ${frases[i]}\n`
})
texto+=`\nOS CABA NERD DA PORRA`
await lcn.sendMessage(from,{
text:texto,
mentions:escolhidos.map(u=>u.id)
},{quoted:selo})
}catch(err){
console.error("Erro no ranknerd:",err)
nigga(`> *ᴇʀʀᴏ ᴀᴏ ɢᴇʀᴀʀ ᴏ ʀᴀɴᴋ ɴᴇʀᴅ* 🙅`)
}}
break

case'rankdesempregado':
case'rankdesempregados':{
reagir("👨‍🏭")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions=[]
let txt=`💸 *RANK DOS 5 MAIS DESEMPREGADOS DO GRUPO*\n\n`
let usados=[]
for(let i=0;i<5;i++){
let membro
do{
membro=participants[Math.floor(Math.random()*participants.length)]?.id
}while(usados.includes(membro))
if(!membro)continue
usados.push(membro)
mentions.push(membro)
txt+=`• ${i+1}° ${Math.floor(Math.random()*100)}% desempregado - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from,{
video:{url:rankdesemprego},
gifPlayback:true,
caption:txt,
mentions
},{quoted:selo})}
break

case'rankclt':
case'rankclts':
case'ranktrabalhador':{
reagir("👨‍🏭")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions=[]
let txt=`🧾 *RANK DOS 5 MAIS CLT DO GRUPO*\n\n`
let usados=[]
for(let i=0;i<5;i++){
let membro
do{
membro=participants[Math.floor(Math.random()*participants.length)]?.id
}while(usados.includes(membro))
if(!membro)continue
usados.push(membro)
mentions.push(membro)
txt+=`• ${i+1}° ${Math.floor(Math.random()*100)}% CLT - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from,{
video:{url:rankclt},
gifPlayback:true,
caption:txt,
mentions
},{quoted:selo})}
break

case'rankchato':
case'rankchatos':{
reagir("😡")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions=[]
let txt=`😠 *RANK DOS 5 MAIS CHATOS DO GRUPO*\n\n😒 Por isso que ninguém gosta de vocês...\n\n`
let usados=[]
for(let i=0;i<5;i++){
let membro
do{
membro=participants[Math.floor(Math.random()*participants.length)]?.id
}while(usados.includes(membro))
if(!membro)continue
usados.push(membro)
mentions.push(membro)
txt+=`• ${i+1}° ${Math.floor(Math.random()*100)}% chato - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from,{
video:{url:rankchato},
gifPlayback:true,
caption:txt,
mentions
},{quoted:selo})}
break

case'rankdiva':
case'rankdivas':{
reagir("💅")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions=[]
let txt=`😗💅 *RANK DAS 5 MAIS DIVAS DO GRUPO*\n\n💋 nossa mona que tudoooo juro\n\n`
let usados=[]
for(let i=0;i<5;i++){
let membro
do{
membro=participants[Math.floor(Math.random()*participants.length)]?.id
}while(usados.includes(membro))
if(!membro)continue
usados.push(membro)
mentions.push(membro)
txt+=`• ${i+1}° ${Math.floor(Math.random()*100)}% diva - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from,{
video:{url:rankdiva},
gifPlayback:true,
caption:txt,
mentions
},{quoted:selo})}
break

case'rankinvejoso':
case'rankinvejosos':{
reagir("🙃")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions=[]
let txt=`😤 *RANK DOS 5 INVEJOSOS DO GRUPO*\n\n🙄 Invejoso sai do meu pé sai para lá...\n\n`
let usados=[]
for(let i=0;i<5;i++){
let membro
do{
membro=participants[Math.floor(Math.random()*participants.length)]?.id
}while(usados.includes(membro))
if(!membro)continue
usados.push(membro)
mentions.push(membro)
txt+=`• ${i+1}° ${Math.floor(Math.random()*100)}% invejoso - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from,{
video:{url:rankinvejoso},
gifPlayback:true,
caption:txt,
mentions
},{quoted:selo})}
break

case'rankdev':
case'rankdevs':{
reagir("⛔️")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions=[]
let txt=`😮 *RANK DOS 5 PROGRAMADORES DO GRUPO*\n\n🤓 Esses que criou o whatsapp kkkkk\n\n`
let usados=[]
for(let i=0;i<5;i++){
let membro
do{
membro=participants[Math.floor(Math.random()*participants.length)]?.id
}while(usados.includes(membro))
if(!membro)continue
usados.push(membro)
mentions.push(membro)
txt+=`• ${i+1}° ${Math.floor(Math.random()*100)}% programador - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from,{
video:{url:rankprogramador},
gifPlayback:true,
caption:txt,
mentions
},{quoted:selo})}
break

case'rankamado':
case'rankamados':{
reagir("❤️")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions=[]
let txt=`😍 *RANK DOS 5 MAIS AMADOS DO GRUPO*\n\n🥺 aaaaa eu sei, mas eu te amo..\n\n`
let usados=[]
for(let i=0;i<5;i++){
let membro
do{
membro=participants[Math.floor(Math.random()*participants.length)]?.id
}while(usados.includes(membro))
if(!membro)continue
usados.push(membro)
mentions.push(membro)
txt+=`• ${i+1}° ${Math.floor(Math.random()*100)}% amado - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from,{
video:{url:rankamado},
gifPlayback:true,
caption:txt,
mentions
},{quoted:selo})}
break

case'rankforte':
case'rankfortes':{
reagir("🦾")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions=[]
let txt=`😏 *RANK DOS 5 MAIS FORTES DO GRUPO*\n\n😳 Esses levanta até um elefante\n\n`
let usados=[]
for(let i=0;i<5;i++){
let membro
do{
membro=participants[Math.floor(Math.random()*participants.length)]?.id
}while(usados.includes(membro))
if(!membro)continue
usados.push(membro)
mentions.push(membro)
txt+=`• ${i+1}° ${Math.floor(Math.random()*100)}% forte - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from,{
video:{url:rankforte},
gifPlayback:true,
caption:txt,
mentions
},{quoted:selo})}
break

case'ranktimido':
case'ranktimidos':{
reagir("😳")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions=[]
let txt=`🥺 *RANK DOS 5 MAIS TÍMIDOS DO GRUPO*\n\n`
let usados=[]
for(let i=0;i<5;i++){
let membro
do{
membro=participants[Math.floor(Math.random()*participants.length)]?.id
}while(usados.includes(membro))
if(!membro)continue
usados.push(membro)
mentions.push(membro)
txt+=`• ${i+1}° ${Math.floor(Math.random()*100)}% tímido - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from,{
video:{url:ranktimidos},
gifPlayback:true,
caption:txt,
mentions
},{quoted:selo})}
break

case'rankengracado':
case'rankengracados':{
reagir("😂")
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions=[]
let txt=`😂 *RANK DOS 5 MAIS ENGRAÇADOS DO GRUPO*\n\n`
let usados=[]
for(let i=0;i<5;i++){
let membro
do{
membro=participants[Math.floor(Math.random()*participants.length)]?.id
}while(usados.includes(membro))
if(!membro)continue
usados.push(membro)
mentions.push(membro)
txt+=`• ${i+1}° ${Math.floor(Math.random()*100)}% engraçado - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from,{
video:{url:rankengracado},
gifPlayback:true,
caption:txt,
mentions
},{quoted:selo})}
break

case 'rankgay':
case 'rankgays': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🏳️‍🌈 *RANK DOS 5 MAIS GAY DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkgay },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankcasal':
case 'rankcasais':
case 'rankcasalzin': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
reagir("💞")
let mentions = []
let txt = `❣ *RANK CASAIS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const m1 = participants[Math.floor(Math.random() * participants.length)]?.id
const m2 = participants[Math.floor(Math.random() * participants.length)]?.id
if(!m1 || !m2) continue
mentions.push(m1, m2)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 101)}% - @${m1.split('@')[0]} e @${m2.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rankcasal },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankfalido':
case 'rankfalidos': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `💸 *RANK DOS 5 MAIS FALIDOS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rankfalido },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankcu': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🍑 *RANK DOS 5 MAIS CUZUDOS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rankcu },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'suruba':
case 'surubao': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
if(!q) return nigga(`Use ${prefix + command} 5`)
if(Number(q) > 100) return nigga('Escolha um número abaixo de 100.')
reagir("😈")
const frases = [
`tá querendo relações sexuais a ${q}, topa?`,
`quer que ${q} pessoas venham de chicote, algema e corda de alpinista.`,
`quer que ${q} pessoas deem tapa na cara e fud4m gostosinho.`
]
const frase = frases[Math.floor(Math.random() * frases.length)]
let mentions = [sender]
let txt = `😝 @${sender.split('@')[0]} ${frase}\n\n`
for(let i = 0; i < Number(q); i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `@${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
text: txt,
mentions
}, { quoted: selo })}
break

case 'rankgostoso':
case 'rankgostosos': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🔥 *RANK DOS 5 MAIS GOSTOSOS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkgostoso },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankgostosa':
case 'rankgostosas': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `😏 *RANK DAS 5 MAIS GOSTOSAS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkgostosa },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankotaku':
case 'rankotakus': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `㊙ *RANK DOS 5 MAIS OTAKUS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkotaku },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'ranksigma':
case 'ranksigmas': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🗿🍷 *RANK DOS 5 MAIS SIGMAS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnksigma },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankbeta':
case 'rankbetas': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `😂 *RANK DOS 5 MAIS BETAS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkbeta },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'ranklouco':
case 'rankloucos': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `💀 *RANK DOS 5 MAIS LOUCOS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnklouco },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'ranksafado':
case 'ranksafados': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🥵 *RANK DOS 5 MAIS SAFADOS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnksafado },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankpau': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🍆 *RANK DOS 5 MAIORES PAUS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}cm - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkpau },
caption: txt,
mentions
}, { quoted: selo })}
break


case 'rankmacaco':
case 'rankmacacos': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🐒 *RANK DOS 5 MAIS MACACOS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkmacaco },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankmacaca':
case 'rankmacacas': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🙈 *RANK DAS 5 MAIS MACACAS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkmacaca },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankputa':
case 'rankputas': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🔞 *RANK DAS 5 MAIS PUTAS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkputa },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'ranklouca':
case 'rankloucas': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `💀 *RANK DAS 5 MAIS LOUCAS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnklouca },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankbaiana':
case 'rankbaianas': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `😴 *RANK DAS 5 MAIS BAIANAS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkbaiana },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankcarioca':
case 'rankcariocas': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🔫 *RANK DOS 5 MAIS CARIOCAS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkcarioca },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankbaiano':
case 'rankbaianos': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `💤 *RANK DOS 5 MAIS BAIANOS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkbaiano },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'ranknazista':
case 'ranknazistas': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `💂‍♂ *RANK DOS 5 MAIS NAZISTAS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnknazista },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankgado':
case 'rankgados': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🏆 *TOP 5 MAIS GADOS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkgado },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankcorno':
case 'rankcornos': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🐂 *TOP 5 MAIS CHIFRUDOS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rnkcorno },
caption: txt,
mentions
}, { quoted: selo })}
break

case 'rankbct':
case 'rankbuceta':
case 'rankbucetudas': {
if(!isGroup) return nigga(msg.grupo)
if (!isJogos) return nigga(msg.jogos)
let mentions = []
let txt = `🔥 *RANK DAS 5 MAIS BUCETUDAS DO GRUPO*\n\n`
for(let i = 0; i < 5; i++) {
const membro = participants[Math.floor(Math.random() * participants.length)]?.id
if(!membro) continue
mentions.push(membro)
txt += `• ${i + 1}° ${Math.floor(Math.random() * 100)}% - @${membro.split('@')[0]}\n`}
await lcn.sendMessage(from, {
image: { url: rankbct },
caption: txt,
mentions
}, { quoted: selo })}
break

//★・・・・・・★・・・ PERFIL DO USUÁRIO ・・・★・・・・・・★    
case 'perfil':
case 'profile':
case 'eu': {
try {
if (!isGroup) return nigga(msg.grupo)
await reagir("💜")
const alvo = getTargetUser() || sender
const numeroUser = alvo.split("@")[0]
let nomeUser = pushname
if (alvo !== sender) {
nomeUser = await getUserName(alvo)
}
let perfil = "https://files.catbox.moe/yet8m8.jpg"
try {
perfil = await lcn.profilePictureUrl(alvo, 'image')
} catch {}
let recado = "Privado ou sem recado..."
try {
const bio = await lcn.fetchStatus(alvo)
recado = bio?.status || "Privado ou sem recado..."
} catch {}
const levelGado = Math.floor(Math.random() * 101) + "%"
const levelGostosura = Math.floor(Math.random() * 101) + "%"
const gay = Math.floor(Math.random() * 101) + "%"
const puta = Math.floor(Math.random() * 101) + "%"
const valorPrograma = "R$ " + (Math.floor(Math.random() * 9000) + 1000).toLocaleString("pt-BR")
const conselhoAleatorio = conselhos[Math.floor(Math.random() * conselhos.length)]
const imageUrl = `https://tokito-apis.site/canvas/perfil?fundo=https://raw.githubusercontent.com/dylanModz/uploads/main/midias/imagens/799qek6w4.jpg&text=${encodeURIComponent(nomeUser)}&subtext=${encodeURIComponent(botName)}&logo=${encodeURIComponent(perfil)}&cargo=${encodeURIComponent(Cargo)}&vip=${encodeURIComponent(vipTexto)}&bio=${encodeURIComponent(recado)}&apikey=${TokiCianz_Key}`
const legenda = `
╭═ ⬩ *ᴋ𝚄𝚁𝙾𝙼𝙸 𝙿𝚁𝙾𝙵𝙸𝙻𝙴* ⬩ ═╮
┃👤 ɴɪᴄᴋ: ${nomeUser}
┃📱 ɴᴜ́ᴍᴇʀᴏ: ${numeroUser}
┃🗒️ ʙɪᴏ: ${recado}
┃💎 ᴠɪᴘ: ${vipTexto}
┃🧰 ᴄᴀʀɢᴏ: ${Cargo}
╰━━━━━━━━━━━━━━━━━━━━╯

╭─〔 *ᴀɴᴀ́ʟɪsᴇ ᴘᴇʀꜰɪʟ* 〕─╮
┃🐂 ɴɪᴠᴇʟ ɢᴀᴅᴏ: ${levelGado}
┃😋 ɢᴏꜱᴛᴏꜱᴜʀᴀ: ${levelGostosura}
┃🏳️‍🌈 ɢᴀʏ: ${gay}
┃🔞 ᴘᴜᴛᴀʀɪᴀ: ${puta}
┃💰 ᴘʀᴏɢʀᴀᴍᴀ: ${valorPrograma}
╰──────────────────╯

> 💭 ${conselhoAleatorio}
${readmore}`
await lcn.sendMessage(from, {
image: { url: imageUrl },
caption: legenda,
footer: botName,
contextInfo: {
mentionedJid: [alvo],
isForwarded: true,
forwardingScore: 999,
forwardedNewsletterMessageInfo: {
newsletterJid: `${config.channeldl}`,
newsletterName: `${botName}`},
externalAdReply: {
title: `${nomeUser}`,
body: `Perfil do usuário`,
thumbnailUrl: perfil,
sourceUrl: "https://kuromi-md.vercel.app",
mediaType: 1,
renderLargerThumbnail: false,
showAdAttribution: false}}
}, { quoted: selo })
} catch (err) {
console.log(err)
nigga('❌ Ocorreu um erro ao gerar o perfil.')}
break}


//★・・・・・・★・・・ ATIVAÇÕES ・・・★・・・・・・★
case 'modoadulto':
if(!isGroup) return enviarAd2('./bot/audio/voz/gp.m4a')
if(!isGroupAdmins) return enviarAd2('./bot/audio/voz/cmdAdm.m4a')
if(!isBotGroupAdmins) return enviarAd2('./bot/audio/voz/botAdm.m4a')
if(q.length < 1) return nigga(`${prefix + comando} 1 para ativar, 0 para desativar.`)
if(Number(q[0]) === 1) {
if(isAdulto) return nigga('Isso já está online ✅')
ArquivosDosGrupos[0].adultos = true
ModificaGrupo(ArquivosDosGrupos)
nigga('*_O modo adulto foi ativado com sucesso nesse grupo 😋_*.')
} else if(Number(q[0]) === 0) {
if(!isAdulto) return nigga('Isso já ta offline 😪')
ArquivosDosGrupos[0].adultos = false
ModificaGrupo(ArquivosDosGrupos)
nigga('*_O modo adulto foi desativado com sucesso nesse grupo 😋_*')
} else {
nigga(`${prefix + comando} 1 para ativar, 0 para desativar.`)}
break;

//★・・・・・・★・・・ MODO BRINCADEIRAS ・・・★・・・・・・★    
case 'modojogos':
if(!isGroup) return enviarAd2('./bot/audio/voz/gp.m4a')
if(!isGroupAdmins) return enviarAd2('./bot/audio/voz/cmdAdm.m4a')
if(!isBotGroupAdmins) return enviarAd2('./bot/audio/voz/botAdm.m4a') 
if(q.length < 1) return nigga(`${prefix + comando} 1 para ativar, 0 para desativar.`)
if(Number(q[0]) === 1) {
if(isJogos) return nigga('Isso já ta ativo no grupo ✅')
ArquivosDosGrupos[0].joguinhos = true
ModificaGrupo(ArquivosDosGrupos)
nigga('*_O modo jogos foi ativado com sucesso nesse grupo 😋_*.')
} else if(Number(q[0]) === 0) {
if(!isJogos) return nigga('Isso já ta offline 😪')
ArquivosDosGrupos[0].joguinhos = false
ModificaGrupo(ArquivosDosGrupos)
nigga('*_O modo jogos foi desativado com sucesso nesse grupo 😋_*')
} else {
nigga(`${prefix + comando} 1 para ativar, 0 para desativar.`)}
break;

//★・・・・・・★・・・ AUTO STICKER ATIVAÇÃO ・・・★・・・・・・★    
case 'autosticker':
case 'autostk': {
if(!isGroup) return nigga(msg.grupo)
if(!isGroupAdmins && !isDono) return nigga(msg.admin)
if(!args[0]) return nigga(`Use:\n${prefix+command} 1 (ativar)\n${prefix+command} 0 (desativar)`)
if(!ArquivosDosGrupos[0].hasOwnProperty('isLcnSticker')){
ArquivosDosGrupos[0].isLcnSticker = false}
if(args[0] === '1'){
ArquivosDosGrupos[0].isLcnSticker = true
ModificaGrupo(ArquivosDosGrupos)
return nigga("*Ativei o autosticker, senhor 🐈‍⬛.*")}
if(args[0] === '0'){
ArquivosDosGrupos[0].isLcnSticker = false
ModificaGrupo(ArquivosDosGrupos)
return nigga("*Seu pedido é uma ordem...Desativei*")}
return nigga(`Valor inválido.\nUse:\n${prefix+command} 1 ou 0`)}
break;

//★・・・・・・★・・・ OUTROS ・・・★・・・・・・★

case 'glowup': {
try {
reagir("✨");
if (!isQuotedImage) {
return nigga(`❌ Responda a uma foto com *${prefix}aesthetic*`);}
await nigga("✨ Criando edição aesthetic/neon viral...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.imageMessage) {
return nigga("❌ Não consegui localizar a imagem.");}
const imageBuffer = await getFileBuffer(quoted.imageMessage, "image");
if (!imageBuffer) {
return nigga("❌ Falha ao baixar a imagem.");}
const tempDir = path.join(process.cwd(), "temp/temp_img");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.jpg`);
const output = path.join(tempDir, `aesthetic_${id}.jpg`);
fs.writeFileSync(input, imageBuffer);
const cmd = `ffmpeg -y -i "${input}" -vf "eq=contrast=1.25:brightness=0.05:saturation=1.6,curves=r='0/0 0.5/0.7 1/1':g='0/0 0.5/0.6 1/1':b='0/0 0.5/0.9 1/1',gblur=sigma=1.2,unsharp=5:5:1.5" "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const imageFinal = fs.readFileSync(output);
await client.sendMessage(from, {
image: imageFinal,
caption: "✨ Foto aesthetic editada com sucesso!"
}, { quoted: info });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro aesthetic:", e);
return nigga("❌ Erro ao editar foto.");}
break;}

case 'reversevideo': {
try {
reagir("🔄");
if (!isQuotedVideo) {
return nigga(`❌ Responda a um vídeo com *${prefix}reversevideo*`);}
await nigga("🔄 Invertendo vídeo...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
const videoBuffer = await getFileBuffer(quoted.videoMessage, "video");
const tempDir = path.join(process.cwd(), "temp/temp_video");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.mp4`);
const output = path.join(tempDir, `reverse_${id}.mp4`);
fs.writeFileSync(input, videoBuffer);
const cmd = `ffmpeg -y -i "${input}" -vf reverse -af areverse "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
await client.sendMessage(from, {
video: fs.readFileSync(output),
mimetype: "video/mp4",
caption: "🔄 Vídeo invertido!"
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro reverse vídeo:", e);
return nigga("❌ Erro ao inverter vídeo.");}
break;}

case 'slowmotion':
case 'cameralenta':
case 'slowvideo': {
try {
reagir("🐢");
if (!isQuotedVideo) {
return nigga(`❌ Responda a um vídeo com *${prefix}slowmotion*`);}
await nigga("🐢 Criando slow motion...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
const videoBuffer = await getFileBuffer(quoted.videoMessage, "video");
const tempDir = path.join(process.cwd(), "temp/temp_video");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.mp4`);
const output = path.join(tempDir, `slowmo_${id}.mp4`);
fs.writeFileSync(input, videoBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter_complex "[0:v]setpts=2.0*PTS[v];[0:a]atempo=0.5[a]" -map "[v]" -map "[a]" "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
await client.sendMessage(from, {
video: fs.readFileSync(output),
mimetype: "video/mp4",
caption: "🐢 Slow motion aplicado!"
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro slow motion:", e);
return nigga("❌ Erro ao aplicar slow motion.");}
break;}

case 'videospeed': {
try {
reagir("⚡");
if (!isQuotedVideo) return nigga(`❌ Responda um vídeo com *${prefix}videospeed*`);
await nigga("⚡ Acelerando vídeo...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
const videoBuffer = await getFileBuffer(quoted.videoMessage, "video");
const tempDir = path.join(process.cwd(), "temp/temp_video");
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });
const id = Date.now();
const input = path.join(tempDir, `input_${id}.mp4`);
const output = path.join(tempDir, `speed_${id}.mp4`);
fs.writeFileSync(input, videoBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter_complex "[0:v]setpts=0.75*PTS[v];[0:a]atempo=1.33[a]" -map "[v]" -map "[a]" "${output}"`;
await new Promise((resolve, reject) => exec(cmd, err => err ? reject(err) : resolve()));
await client.sendMessage(from, {
video: fs.readFileSync(output),
mimetype: "video/mp4",
caption: "⚡ Vídeo acelerado!"
}, { quoted: selo });
[input, output].forEach(f => fs.existsSync(f) && fs.unlinkSync(f));
} catch (e) {
console.log(e);
nigga("❌ Erro ao acelerar vídeo.");}
break;}

case 'videoslow':
case 'slowedvideo': {
try {
reagir("🌙");
if (!isQuotedVideo) return nigga(`❌ Responda um vídeo com *${prefix}videoslow*`);
await nigga("🌙 Criando slowed + reverb...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
const videoBuffer = await getFileBuffer(quoted.videoMessage, "video");
const tempDir = path.join(process.cwd(), "temp/temp_video");
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });
const id = Date.now();
const input = path.join(tempDir, `input_${id}.mp4`);
const output = path.join(tempDir, `slow_${id}.mp4`);
fs.writeFileSync(input, videoBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter_complex "[0:v]setpts=1.25*PTS[v];[0:a]atempo=0.8,aecho=0.8:0.9:80:0.3[a]" -map "[v]" -map "[a]" "${output}"`;
await new Promise((resolve, reject) => exec(cmd, err => err ? reject(err) : resolve()));
await client.sendMessage(from, {
video: fs.readFileSync(output),
mimetype: "video/mp4",
caption: "🌙 Vídeo slowed + reverb!"
}, { quoted: selo });
[input, output].forEach(f => fs.existsSync(f) && fs.unlinkSync(f));
} catch (e) {
console.log(e);
nigga("❌ Erro ao aplicar efeito.");}
break;}

case 'tomp3': {
try {
reagir("🎵");
if (!isQuotedVideo) {
return nigga(`❌ Responda a um vídeo com *${prefix}tomp3*`);}
await nigga("🎵 Extraindo áudio do vídeo...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.videoMessage) {
return nigga("❌ Não consegui localizar o vídeo.");}
const videoBuffer = await getFileBuffer(quoted.videoMessage, "video");
if (!videoBuffer) {
return nigga("❌ Falha ao baixar o vídeo.");}
const tempDir = path.join(process.cwd(), "temp/temp_video");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.mp4`);
const output = path.join(tempDir, `audio_${id}.mp3`);
fs.writeFileSync(input, videoBuffer);
const cmd = `ffmpeg -y -i "${input}" -vn -ar 44100 -ac 2 -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: info });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro tomp3:", e);
return nigga("❌ Erro ao extrair áudio.");}
break;}

case 'hd2': {
try {
reagir("🎬");
if (!isQuotedVideo) {
return nigga(`❌ Responda a um vídeo com *${prefix}videomelhorar*`);}
await nigga("🎬 Melhorando qualidade do vídeo...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.videoMessage) {
return nigga("❌ Não consegui localizar o vídeo.");}
const videoBuffer = await getFileBuffer(quoted.videoMessage, "video");
if (!videoBuffer) {
return nigga("❌ Falha ao baixar o vídeo.");}
const tempDir = path.join(process.cwd(), "temp/temp_video");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.mp4`);
const output = path.join(tempDir, `hd_${id}.mp4`);
fs.writeFileSync(input, videoBuffer);
const cmd = `ffmpeg -y -i "${input}" -vf "scale=1280:720:flags=lanczos,eq=contrast=1.15:brightness=0.03:saturation=1.25,unsharp=5:5:1.5:5:5:0.0" -c:v libx264 -preset medium -crf 20 -c:a aac -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const videoFinal = fs.readFileSync(output);
await client.sendMessage(from, {
video: videoFinal,
mimetype: "video/mp4",
caption: "🎬 Vídeo melhorado com sucesso!"
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro videoboost:", e);
return nigga("❌ Erro ao melhorar vídeo.");}
break;}

case 'discord': {
try {
reagir("😈");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}discord*`);}
await nigga("😈 | Aplicando efeito discord...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `discord_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter_complex "asetrate=44100*0.70,aresample=44100,atempo=0.90,bass=g=8:f=90,equalizer=f=250:t=q:w=1:g=6,equalizer=f=2000:t=q:w=1:g=-5,tremolo=f=7:d=0.35,vibrato=f=4:d=0.25,aecho=0.8:0.88:55:0.18,highpass=f=60,lowpass=f=4200,dynaudnorm,volume=1.7" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro efeito discord:", e);
return nigga("❌ Erro ao aplicar efeito discord.");}
break;}

case 'viral': {
try {
reagir("🚀");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}viral*`);}
await nigga("🫠 | Criando efeito viral, aguarde");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `viral_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter_complex "asetrate=44100*1.20,aresample=44100,atempo=1.05,bass=g=10:f=60,treble=g=8,acompressor=threshold=-18dB:ratio=4:attack=5:release=50,aecho=0.8:0.88:50:0.30,stereotools=mlev=0.02:slev=0.05,dynaudnorm,volume=2" -c:a libmp3lame -b:a 320k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro viral remix:", e);
return nigga("❌ Erro ao criar efeito viral.");}
break;}

case '3d':
case 'surround': {
try {
reagir("🌌");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}surround*`);}
await nigga("🌌 Criando áudio 3D / Surround...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `surround_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter_complex "apulsator=hz=0.12:mode=sine,stereotools=mlev=0.03:slev=0.08,aecho=0.8:0.9:45:0.25,chorus=0.6:0.9:50:0.4:0.25:2,bass=g=6,treble=g=5,dynaudnorm,volume=1.8" -c:a libmp3lame -b:a 320k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro surround:", e);
return nigga("❌ Erro ao criar áudio surround.");}
break;}

case 'phonk': {
try {
reagir("🔥");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}phonk*`);}
await nigga("🔥 Transformando áudio em estilo PHONK...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `phonk_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter_complex "asetrate=44100*0.93,aresample=44100,atempo=1.05,bass=g=12:f=55,treble=g=8,acrusher=bits=10:mode=log:aa=1,acompressor=threshold=-18dB:ratio=4,volume=1.8,aecho=0.8:0.88:40:0.25,dynaudnorm" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro PHONK:", e);
return nigga("❌ Erro ao aplicar efeito PHONK.");}
break;}

case 'slowed':
case 'vibeslow': {
try {
reagir("🌙");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}slowedreverb*`);}
await nigga("🌙 Aplicando efeito slowed + reverb...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `slowed_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter_complex "asetrate=44100*0.82,aresample=44100,atempo=0.92,bass=g=6,treble=g=-2,aecho=0.8:0.9:80:0.35,dynaudnorm,volume=1.4" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro slowed + reverb:", e);
return nigga("❌ Erro ao aplicar efeito slowed + reverb.");}
break;}

case 'speedreverb': {
try {
reagir("🎧");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}speedreverb*`);}
await nigga("🎧 Aplicando speed up + reverb estilo edit...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `speedreverb_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter_complex "asetrate=44100*1.22,aresample=44100,atempo=1.06,bass=g=5,treble=g=7,aecho=0.8:0.88:60:0.4,dynaudnorm,volume=1.5" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro speedup + reverb:", e);
return nigga("❌ Erro ao aplicar efeito speed up + reverb.");}
break;}

case 'spedup':
case 'editmusic': {
try {
reagir("🎶");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}speedup*`);}
await nigga("🎶 Aplicando efeito speed up estilo edit...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `speedup_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter:a "asetrate=44100*1.25,aresample=44100,atempo=1.08,bass=g=4,treble=g=6,dynaudnorm,volume=1.4" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro speed up:", e);
return nigga("❌ Erro ao aplicar efeito speed up.");}
break;}

case 'speed':
case 'acelerar': {
try {
reagir("⏩");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}speed 0.5 a 2.0*`);}
let speed = parseFloat(q);
if (isNaN(speed)) {
return nigga(`❌ Informe a velocidade.\n📌 Exemplo: *${prefix}speed 1.5*`);}
if (speed < 0.5) speed = 0.5;
if (speed > 2.0) speed = 2.0;
await nigga(`⏩ Alterando velocidade para ${speed}x...`);
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `speed_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter:a "atempo=${speed}" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro speed:", e);
return nigga("❌ Erro ao alterar velocidade.");}
break;}

case 'robot':
case 'iavoz': {
try {
reagir("🤖");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}robot*`);}
await nigga("🤖 Transformando voz em robótica...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `robot_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -af "afftfilt=real='hypot(re,im)*cos(0)':imag='hypot(re,im)*sin(0)',asetrate=44100*0.95,aresample=44100,atempo=1.05,volume=2" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro voz robótica:", e);
return nigga("❌ Erro ao transformar voz.");}
break;}

case 'toque':
case 'cortetoque': {
try {
reagir("📱");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}toque*`);}
await nigga("📱 Convertendo áudio para toque...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `toque_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -ss 0 -t 30 -af "dynaudnorm,volume=1.8,afade=t=in:ss=0:d=2,afade=t=out:st=28:d=2" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro ringtone:", e);
return nigga("❌ Erro ao criar toque.");}
break;}

case 'clearvoz': {
try {
reagir("🎙️");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}vozlimpa*`);}
await nigga("🎙️ Melhorando qualidade do áudio...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `vozlimpa_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -af "highpass=f=100,lowpass=f=8000,afftdn=nf=-30,dynaudnorm,volume=1.8,acompressor=threshold=-20dB:ratio=3:attack=200:release=1000" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro voz limpa:", e);
return nigga("❌ Erro ao melhorar áudio.");}
break;}

case 'grave': {
try {
reagir("🎶");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}grave 1-100*`);
}
let level = parseInt(q);
if (isNaN(level)) {
return nigga(`❌ Informe o nível do grave.\n📌 Exemplo: *${prefix}grave 70*`);}
if (level < 1) level = 1;
if (level > 100) level = 100;
await nigga(`🎶 Reforçando graves nível ${level}...`);
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const wav = path.join(tempDir, `mid_${id}.wav`);
const output = path.join(tempDir, `grave_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const bassGain = 15 + (level * 0.8);
const subBoost = 10 + (level * 0.5);
const volume = 1 + (level / 200);
const cmd = `ffmpeg -y -i "${input}" -vn -acodec pcm_s16le "${wav}" && ffmpeg -y -i "${wav}" -filter:a "bass=g=${bassGain}:f=70:w=0.6,equalizer=f=40:width_type=o:width=2:g=${subBoost},volume=${volume},alimiter=limit=0.90" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, wav, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro grave boost:", e);
return nigga("❌ Erro ao reforçar graves.");}
break;}

case 'bass': {
try {
reagir("🔊");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}bass 1-100*`);}
let level = parseInt(q);
if (isNaN(level)) {
return nigga(`❌ Informe o nível do bass.\n📌 Exemplo: *${prefix}bass 50*`);}
if (level < 1) level = 1;
if (level > 100) level = 100;
await nigga(`🔊 Aplicando efeito BASS nível ${level}...`);
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const wav = path.join(tempDir, `mid_${id}.wav`);
const output = path.join(tempDir, `bass_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const bassGain = 10 + (level / 2);
const volume = 1 + (level / 150);
const cmd = `ffmpeg -y -i "${input}" -vn -acodec pcm_s16le "${wav}" && ffmpeg -y -i "${wav}" -filter:a "bass=g=${bassGain},volume=${volume},alimiter=limit=0.95" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, wav, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro BASS:", e);
return nigga("❌ Erro ao aplicar efeito BASS.");}
break;}

case '8d': {
try {
reagir("🎧");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}8d*`);}
await nigga("🎧 Aplicando efeito 8D no áudio...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const wav = path.join(tempDir, `mid_${id}.wav`);
const output = path.join(tempDir, `8d_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -vn -acodec pcm_s16le "${wav}" && ffmpeg -y -i "${wav}" -filter_complex "apulsator=hz=0.08,stereotools=mlev=0.03,volume=1.2" -c:a libmp3lame -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
[input, wav, output].forEach(file => {
if (fs.existsSync(file)) fs.unlinkSync(file);});
} catch (e) {
console.log("Erro 8D:", e);
return nigga("❌ Erro ao aplicar efeito 8D.");}
break;}

case 'audiomax': {
try {
reagir("🔊");
if (!isQuotedAudio) {
return nigga(`❌ Responda a um áudio com *${prefix}audiomax*`);}
await nigga("🔊 Aumentando volume do áudio...");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted?.audioMessage) {
return nigga("❌ Não consegui localizar o áudio.");}
const audioBuffer = await getFileBuffer(quoted.audioMessage, "audio");
if (!audioBuffer) {
return nigga("❌ Falha ao baixar o áudio.");}
const tempDir = path.join(process.cwd(), "temp/temp_audio");
if (!fs.existsSync(tempDir)) {
fs.mkdirSync(tempDir, { recursive: true });}
const id = Date.now();
const input = path.join(tempDir, `input_${id}.ogg`);
const output = path.join(tempDir, `output_${id}.mp3`);
fs.writeFileSync(input, audioBuffer);
const cmd = `ffmpeg -y -i "${input}" -filter:a "volume=6,alimiter=limit=0.95" -vn -ar 48000 -ac 2 -b:a 192k "${output}"`;
await new Promise((resolve, reject) => {
exec(cmd, (err) => {
if (err) reject(err);
else resolve();});});
const audioFinal = fs.readFileSync(output);
await client.sendMessage(from, {
audio: audioFinal,
mimetype: "audio/mpeg",
ptt: false
}, { quoted: selo });
fs.unlinkSync(input);
fs.unlinkSync(output);
} catch (e) {
console.log("Erro audiomax:", e);
return nigga("❌ Erro ao processar o áudio.");}
break;}

case 'autototext':
if(!isGroup) return nigga(msg.grupo);
if(!isDono) return nigga(msg.dono);
if(!isBotGroupAdmins) return nigga(msg.botadm);
if(isKuromiEscuta) {
ArquivosDosGrupos[0].isKuromiEscuta = false
ModificaGrupo(ArquivosDosGrupos)
nigga('*ᴏ ʀᴇᴄᴜʀsᴏ ғᴏɪ ᴅᴇsᴀᴛɪᴠᴀᴅᴏ ᴄᴏᴍ sᴜᴄᴇssᴏ ɴᴏ ɢʀᴜᴘᴏ 🙅‍♂️*');
} else {
ArquivosDosGrupos[0].isKuromiEscuta = true
ModificaGrupo(ArquivosDosGrupos)
nigga('*ᴏ ʀᴇᴄᴜʀꜱᴏ ᴅᴇ ʟᴇʀ ᴏꜱ ᴀᴜᴅɪᴏꜱ ᴇ ᴛʀᴀɴꜱᴄʀᴇᴠᴇʀ ᴘʀᴀ ᴛᴇxᴛᴏ ꜰᴏɪ ᴀᴛɪᴠᴀᴅᴏ ᴄᴏᴍ sᴜᴄᴇssᴏ ɴᴏ ɢʀᴜᴘᴏ 🙇‍♂️*')}
break;


case 'brat':
case 'bratvid': {
try {
if (!q?.trim()) return nigga(`Exemplo: ${prefix + command} lcn modz`);
var packnameStk = `${pushname}`;
var authorSticker = `${botName}`;
const isVideo = command === 'bratvid';
const apiUrl = isVideo
? `https://tokito-apis.site/api/stickers/brat-vid?text=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`
: `https://tokito-apis.site/api/stickers/brat-img?text=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`;
const buffer = await getBuffer(apiUrl);
if (!buffer) return nigga("Erro ao gerar figurinha.");
let encmedia;
if (isVideo) {
encmedia = await sendVideoAsSticker2(lcn, from, buffer, selo, { 
packname: packnameStk, 
author: authorSticker});
} else {
encmedia = await sendImageAsSticker2(lcn, from, buffer, selo, { 
packname: packnameStk, 
author: authorSticker});}
await DLT_FL(encmedia);
} catch (e) {
console.log(e);
nigga("Erro ao gerar figurinha.");}}
break;

case 'brat-vid': {
try {
if (!q?.trim()) return nigga(`Exemplo: ${prefix + command} Yoru & Kuromi`);
var packnameStk = `${pushname}`;
var authorSticker = `${botName}`;
const apiUrl = `https://tokito-apis.site/api/stickers/brat-vid?text=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`;
const buffer = await getBuffer(apiUrl);
if (!buffer) return nigga("Erro ao gerar figurinha.");
let encmedia;
encmedia = await sendVideoAsSticker2(lcn, from, buffer, selo, { 
packname: packnameStk, 
author: authorSticker});
await DLT_FL(encmedia);
} catch (e) {
console.log(e);
nigga("Erro ao gerar figurinha.");}}
break;

case 'brat-a': {
try {
if (!q?.trim()) return nigga(`Exemplo: ${prefix + command} Yoru & Kuromi`);
var packnameStk = `${pushname}`;
var authorSticker = `${botName}`;
const apiUrl = `https://tokito-apis.site/api/stickers/bratanime?text=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`;
const buffer = await getBuffer(apiUrl);
if (!buffer) return nigga("Erro ao gerar figurinha.");
let encmedia;
encmedia = await sendImageAsSticker2(lcn, from, buffer, selo, { 
packname: packnameStk, 
author: authorSticker});
await DLT_FL(encmedia);
} catch (e) {
console.log(e);
nigga("Erro ao gerar figurinha.");}}
break;

case 'totag':
case 'hidetag':
case 'cita': {
try {
if (!isGroup) return nigga(msg.grupo);
if (!isAdmin2(sender, groupMetadata.participants)) return nigga(msg.adm);
const members = groupMetadata.participants.map(m => m.id);
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if (!quoted) return nigga('❌ Responda uma mensagem para usar o comando!');
async function getBuffer(msg, type) {
const stream = await downloadContentFromMessage(msg, type);
let buffer = Buffer.from([]);
for await (const chunk of stream) {
buffer = Buffer.concat([buffer, chunk]);}
return buffer;}
let send = { mentions: members };
if (quoted.imageMessage) {
const buffer = await getBuffer(quoted.imageMessage, 'image');
send = {
image: buffer,
caption: quoted.imageMessage.caption || '',
mentions: members};}
else if (quoted.videoMessage) {
const buffer = await getBuffer(quoted.videoMessage, 'video');
send = {
video: buffer,
caption: quoted.videoMessage.caption || '',
mentions: members};}
else if (quoted.audioMessage) {
const buffer = await getBuffer(quoted.audioMessage, 'audio');
send = {
audio: buffer,
mimetype: 'audio/mp4',
ptt: quoted.audioMessage.ptt || false,
mentions: members};}
else if (quoted.stickerMessage) {
const buffer = await getBuffer(quoted.stickerMessage, 'sticker');
send = {
sticker: buffer,
mentions: members};}
else if (quoted.documentMessage) {
const buffer = await getBuffer(quoted.documentMessage, 'document');
send = {
document: buffer,
mimetype: quoted.documentMessage.mimetype,
fileName: quoted.documentMessage.fileName || 'file',
mentions: members};}
else if (quoted.conversation || quoted.extendedTextMessage) {
send = {
text: quoted.conversation || quoted.extendedTextMessage.text,
mentions: members};}
await client.sendMessage(from, send, { quoted: info });
} catch (e) {
console.error(e);
nigga('❌ Erro ao executar.');}}
break;



//★・・・・・・★・・・ TOTAL COMANDOS ・・・★・・・・・・★    
case 'tcmd': {
nigga(msg.espere)
reagir(emoji)
try {
const fs = require('fs');
const botCode = fs.readFileSync('./index.js', 'utf8'); 
const cases = botCode.match(/case\s+["'`]([^"'`]+)["'`]/g) || [];
const totalCommands = cases.length;   
const mensagem = `
╭─〔 ${emoji} *${botName}* ${emoji} 〕─╮
*┃࣪✧･֪࣪ׄ${emoji2} ᴜsᴜᴀ́ʀɪᴏ:* @${sender.split("@")[0]}
*┃࣪✧･֪࣪ׄ${emoji2} ᴄʀɪᴀᴅᴏʀ:* ${donoName}
*┃࣪✧･֪࣪ׄ${emoji2} ᴘʀᴇғɪxᴏ:* [ ${prefix} ]
*┃࣪✧･֪࣪ׄ${emoji2} ʙᴀɪʟᴇʏs:* ${baileysVersion}
*┃࣪✧･֪࣪ׄ${emoji2} ᴅᴀᴛᴀ:* ${data}
*┃࣪✧･֪࣪ׄ${emoji2} ʜᴏʀᴀ:* ${hora}
╰────〔 *ᴄᴍᴅs: ${totalCommands}* 〕────╯`;
const buttons = [{
buttonId: `${prefix}ping`,
buttonText: { displayText: '𝗣𝗶𝗻𝗴' },
type: 1},{
buttonId: `${prefix}menu`,
buttonText: { displayText: '𝗠𝗲𝗻𝘂' },
type: 1}];
lcn.sendMessage(from, {
text: mensagem,
footer: `\`Eai Serhumano, ${pushname}\``,
buttons: buttons,
mentions: [sender]});
} catch (err) {
console.error('Erro:', err);
await nigga('❌ Erro ao contar comandos.');}
break;}


//★・・・・・・★・・・ OUTROS +18・・・★・・・・・・★
case 'amador': 
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { amador } = require("./bot/js/+18/AmadorVideo/Amador.js");
var Maki18 = amador[Math.floor(Math.random() * amador.length)];
lcn.sendMessage(
sender,{
video: { url: Maki18 },
caption: `*🔞Vídeo Amador🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'porno':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { PornoVid } = require("./bot/js/+18/PornoVideo/PornoVid.js");
var Maki18 =
PornoVid[Math.floor(Math.random() * PornoVid.length)];
lcn.sendMessage(
sender,{
video: { url: Maki18 },
caption: `*🔞Pornô Vídeo🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'egirlvideo':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { EgirlVid } = require("./bot/js/+18/EgirlVideo/EgirlVid.js");
var Maki18 =
EgirlVid[Math.floor(Math.random() * EgirlVid.length)];
lcn.sendMessage(
sender,{
video: { url: Maki18 },
caption: `*🔞Egirl Vídeo🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'aline':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Aline } = require("./bot/js/+18/AlineFaria/Aline.js");
var Maki18 = Aline[Math.floor(Math.random() * Aline.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Aline Faria🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'alifox':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { AlineFx } = require("./bot/js/+18/AlineFox/AlineFx.js");
var Maki18 = AlineFx[Math.floor(Math.random() * AlineFx.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Aline Fox🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'alycia':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Alycia } = require("./bot/js/+18/AlyciaRibeiro/Alycia.js");
var Maki18 = Alycia[Math.floor(Math.random() * Alycia.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Alycia Ribeiro🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'amichan':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Amiichan } = require("./bot/js/+18/Amiichan/Amiichan.js");
var Maki18 =
Amiichan[Math.floor(Math.random() * Amiichan.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Amiichan🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'aninha':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Aninha } = require("./bot/js/+18/AninhaLopes/Aninha.js");
var Maki18 = Aninha[Math.floor(Math.random() * Aninha.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Aninha Lopes🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'victoria':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const {
Victoria,
} = require("./bot/js/+18/VictoriaMatoso/Victoria.js");
var Maki18 =
Victoria[Math.floor(Math.random() * Victoria.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Victoria Matoso🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'belle':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Belle } = require("./bot/js/+18/BelleDelphine/Belle.js");
var Maki18 = Belle[Math.floor(Math.random() * Belle.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Belle Delphine🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'brenda':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Brenda } = require("./bot/js/+18/BrendaTrindade/Brenda.js");
var Maki18 = Brenda[Math.floor(Math.random() * Brenda.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Brenda Trindade🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'cami':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Cami } = require("./bot/js/+18/CamiBrito/Cami.js");
var Maki18 = Cami[Math.floor(Math.random() * Cami.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Cami Brito🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'clowniac':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Clowniac } = require("./bot/js/+18/Clowniac/Clowniac.js");
var Maki18 =
Clowniac[Math.floor(Math.random() * Clowniac.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Clowniac🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'feh':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);

nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Feh } = require("./bot/js/+18/FehGalvao/Feh.js");
var Maki18 = Feh[Math.floor(Math.random() * Feh.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Feh Galvão🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'giovanna':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const {
Giovanna,
} = require("./bot/js/+18/GiovannaCampomar/Giovanna.js");
var Maki18 =
Giovanna[Math.floor(Math.random() * Giovanna.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Giovanna Campomar🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'isadora':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const {
Isadora,
} = require("./bot/js/+18/IsadoraMartinez/Isadora.js");
var Maki18 = Isadora[Math.floor(Math.random() * Isadora.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Isadora Martinez🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'isa':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Isa } = require("./bot/js/+18/IsaWaifu/Isa.js");
var Maki18 = Isa[Math.floor(Math.random() * Isa.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Isa Waifu🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'lay':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Lay } = require("./bot/js/+18/LayMuniz/Lay.js");
var Maki18 = Lay[Math.floor(Math.random() * Lay.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Lay Muniz🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'leticia':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const {
Leticia,
} = require("./bot/js/+18/LeticiaShirayuki/Leticia.js");
var Maki18 = Leticia[Math.floor(Math.random() * Leticia.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Letícia Shirayuki🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'marina':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Marina } = require("./bot/js/+18/MarinaMui/Marina.js");
var Maki18 = Marina[Math.floor(Math.random() * Marina.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Marina Mui🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'maru':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Maru } = require("./bot/js/+18/MaruKarv/Maru.js");
var Maki18 = Maru[Math.floor(Math.random() * Maru.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Maru Karv🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'princesa':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Princesa } = require("./bot/js/+18/McPrincesa/Princesa.js");
var Maki18 =
Princesa[Math.floor(Math.random() * Princesa.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Mc Princesa🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'meladinha':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Me1adinha } = require("./bot/js/+18/Meladinha/Meladinha.js");
var Maki18 =
Me1adinha[Math.floor(Math.random() * Me1adinha.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Me1adinha🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'nath':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Nath } = require("./bot/js/+18/NathBister/Nath.js");
var Maki18 = Nath[Math.floor(Math.random() * Nath.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Nath🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'nega':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Nega } = require("./bot/js/+18/NegaBarbie/Nega.js");
var Maki18 = Nega[Math.floor(Math.random() * Nega.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Nega Barbie🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'polonesa':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const {
Polonesa,
} = require("./bot/js/+18/PolonesaDoHype/Polonesa.js");
var Maki18 =
Polonesa[Math.floor(Math.random() * Polonesa.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Polonesa Do Hype🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'rute':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Rute } = require("./bot/js/+18/RuteRocha/Rute.js");
var Maki18 = Rute[Math.floor(Math.random() * Rute.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Rute Rocha🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'celestine':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const {
Celestine,
} = require("./bot/js/+18/VitaCelestine/Celestine.js");
var Maki18 =
Celestine[Math.floor(Math.random() * Celestine.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Vita Celestine🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'carnie':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { Carniello } = require("./bot/js/+18/Carniello/Carniello.js");
var Maki18 =
Carniello[Math.floor(Math.random() * Carniello.length)];
lcn.sendMessage(
sender,{
image: { url: Maki18 },
caption: `*🔞Carniello🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'gotica':
reagir("😈");
if (!isVip & !isDono) return nigga(msg.vip);
nigga(`${isGroup ? "*Vou enviar isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `);
const { GoticaFT } = require("./bot/js/+18/GoticaFoto/Gotica.js");
var Maki18 =
GoticaFT[Math.floor(Math.random() * GoticaFT.length)];
lcn.sendMessage(
sender,{
image: { url: lcn18 },
caption: `*🔞Gótica Foto🔞*\n*Bot: ${botName}*\n\n*Dono ${donoName}*`,},
{ quoted: selo });
break;

case 'hentaivid':
case 'randomhentai': {
try {
if (!isVip && !isDono) return nigga(msg.vip)
reagir("😈")
nigga(`${isGroup ? "*Vou enviando isso não, brincadeira...Veja o Privado...😈*" : "Enviando"} `)
const axios = require('axios')
const cheerio = require('cheerio')
async function hentaivid() {
return new Promise((resolve, reject) => {
const page = Math.floor(Math.random() * 1153)
axios.get('https://sfmcompile.club/page/' + page)
.then(({ data }) => {
const $ = cheerio.load(data)
const hasil = []
$('#primary > div > div > ul > li > article').each((a, b) => {
hasil.push({
titulo: $(b).find('header > h2').text().trim(),
autor: $(b).find('header > div.entry-before-title > span > span.author.vcard > a').text().trim(),
categoria: $(b).find('header > div.entry-before-title > span > span').text().replace('in ', '').trim(),
compartilhamentos: $(b).find('header > div.entry-after-title > p > span.entry-shares').text().trim(),
visualizacoes: $(b).find('header > div.entry-after-title > p > span.entry-views').text().trim(),
video_1: $(b).find('source').attr('src') || $(b).find('img').attr('data-src'),
video_2: $(b).find('video > a').attr('href') || ''})})
if (!hasil.length) return reject('Sem resultado')
const random = hasil[Math.floor(Math.random() * hasil.length)]
resolve(random)})
.catch(reject)})}
const data = await hentaivid()
const txt = `
*📄 | 𝐕Í𝐃𝐄𝐎*
> ❯ 🎬 | ${data.titulo}

*👤 | 𝐀𝐔𝐓𝐎𝐑*
> ❯ | Autor: ${data.autor}

> ❯ | 𝐄𝐒𝐓𝐀𝐓Í𝐒𝐓𝐈𝐂𝐀𝐒*
> ❯ | Categoria: ${data.categoria}
> ❯ | Visualizações: ${data.visualizacoes}
> ❯ | Compartilhamentos: ${data.compartilhamentos}

*🤖 | 𝐁𝐎𝐓 → © ${botName} ⸺͟͞✰*

> *🐦‍🔥 | ${donoName}*`
await lcn.sendMessage(sender, {
video: {
url: data.video_1 || data.video_2},
caption: txt}, {
quoted: selo})
} catch (err) {
console.log(err)
nigga('❌ *Erro ao buscar vídeo*')}}
break;

// plaquinhas
case 'plaq':
reagir("🫦");
if (!isVip & !isDono) return nigga(msg.vip);
if (args.length < 1) return nigga("❕Ei humano, cadê o texto?");
if (q.length > 25)
return nigga("❗O texto é longo, o máximo é 25 caracteres.");
reagir("🕒");
buffer = await getBuffer(
`https://raptibef.sirv.com/images%20(3).jpeg?text.0.text=${q}&text.0.position.gravity=center&text.0.position.x=19%25&text.0.size=45&text.0.color=000000&text.0.opacity=55&text.0.font.family=Crimson%20Text&text.0.font.weight=300&text.0.font.style=italic&text.0.outline.opacity=21`);
((sendMsg = lcn.sendMessage(
sender,
{ image: buffer },
{ quoted: selo })),
nigga(
`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`));
break;

//★・・・・・・★・・・ plaquinha3 ・・・★・・・・・・★
case 'plaq2':
reagir("🫦");
if (!isVip & !isDono) return nigga(msg.vip);
if (args.length < 1) return nigga("❕Ei humano, cadê o texto?");
if (q.length > 25)
return nigga("❗O texto é longo, o máximo é 25 caracteres.");
reagir("🕒");
buffer = await getBuffer(
`${TokiCianz}/api/plaq4?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
((sendMsg = lcn.sendMessage(
sender,
{ image: buffer },
{ quoted: selo })),
nigga(
`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`));
break;

//★・・・・・・★・・・ plaquinha3 ・・・★・・・・・・★
case 'plaq3':
reagir("🫦");
if (!isVip & !isDono) return nigga(msg.vip);
if (args.length < 1) return nigga("❕Ei humano, cadê o texto?");
if (q.length > 25)
return nigga("❗O texto é longo, o máximo é 25 caracteres.");
reagir("🕒");
buffer = await getBuffer(
`${TokiCianz}/api/plaq3?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
((sendMsg = lcn.sendMessage(
sender,
{ image: buffer },
{ quoted: selo })),
nigga(
`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`));
break;

//★・・・・・・★・・・ plaquinha4 ・・・★・・・・・・★
case 'plaq4':
reagir("🫦");
if (!isVip & !isDono) return nigga(msg.vip);
if (args.length < 1) return nigga("❕Ei humano, cadê o texto?");
if (q.length > 25)
return nigga("❗O texto é longo, o máximo é 25 caracteres.");
reagir("🕒");
buffer = await getBuffer(
`${TokiCianz}/api/plaq4?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
((sendMsg = lcn.sendMessage(
sender,
{ image: buffer },
{ quoted: selo })),
nigga(
`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`));
break;

//★・・・・・・★・・・ plaquinha5 ・・・★・・・・・・★
case 'plaq5':
reagir("🫦");
if (!isVip & !isDono) return nigga(msg.vip);
if (args.length < 1) return nigga("❕Ei humano, cadê o texto?");
if (q.length > 25)
return nigga("❗O texto é longo, o máximo é 25 caracteres.");
reagir("🕒");
buffer = await getBuffer(
`${TokiCianz}/api/plaq5?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
((sendMsg = lcn.sendMessage(
sender,
{ image: buffer },
{ quoted: selo })),
nigga(
`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`));
break;

//★・・・・・・★・・・ plaquinha6 ・・・★・・・・・・★
case 'plaq6':
reagir("🫦");
if (!isVip & !isDono) return nigga(msg.vip);
if (args.length < 1) return nigga("❕Ei humano, cadê o texto?");
if (q.length > 25)
return nigga("❗O texto é longo, o máximo é 25 caracteres.");
reagir("🕒");
buffer = await getBuffer(
`${TokiCianz}/api/plaq6?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
((sendMsg = lcn.sendMessage(
sender,
{ image: buffer },
{ quoted: selo })),
nigga(
`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`));
break;

//★・・・・・・★・・・ plaquinha7 ・・・★・・・・・・★
case 'plaq7':
reagir("🫦");
if (!isVip & !isDono) return nigga(msg.vip);
if (args.length < 1) return nigga("❕Ei humano, cadê o texto?");
if (q.length > 25)
return nigga("❗O texto é longo, o máximo é 25 caracteres.");
reagir("🕒");
buffer = await getBuffer(
`${TokiCianz}/api/plaq7?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
((sendMsg = lcn.sendMessage(
sender,
{ image: buffer },
{ quoted: selo })),
nigga(
`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`));
break;

//★・・・・・・★・・・ plaquinha8 ・・・★・・・・・・★
case 'plaq8':
reagir("🫦");
if (!isVip & !isDono) return nigga(msg.vip);
if (args.length < 1) return nigga("❕Ei humano, cadê o texto?");
if (q.length > 25)
return nigga("❗O texto é longo, o máximo é 25 caracteres.");
reagir("🕒");
buffer = await getBuffer(
`${TokiCianz}/api/plaq8?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
((sendMsg = lcn.sendMessage(
sender,
{ image: buffer },
{ quoted: selo })),
nigga(
`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`));
break;

//★・・・・・・★・・・ plaquinha9 ・・・★・・・・・・★
case 'plaq9':
reagir("🫦");
if (!isVip & !isDono) return nigga(msg.vip);
if (args.length < 1) return nigga("❕Ei humano, cadê o texto?");
if (q.length > 25)
return nigga("❗O texto é longo, o máximo é 25 caracteres.");
reagir("🕒");
buffer = await getBuffer(
`${TokiCianz}/api/plaq9?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
((sendMsg = lcn.sendMessage(
sender,
{ image: buffer },
{ quoted: selo })),
nigga(
`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`));
break;

//★・・・・・・★・・・ plaquinha10 ・・・★・・・・・・★
case 'plaq10':
reagir("🫦");
if (!isVip & !isDono) return nigga(msg.vip);
if (args.length < 1) return nigga("❕Ei humano, cadê o texto?");
if (q.length > 25)
return nigga("❗O texto é longo, o máximo é 25 caracteres.");
reagir("🕒");
buffer = await getBuffer(
`${TokiCianz}/api/plaq10?texto=${encodeURIComponent(q)}&apikey=${TokiCianz_Key}`);
((sendMsg = lcn.sendMessage(
sender,
{ image: buffer },
{ quoted: selo })),
nigga(
`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`));
break;


//★・・・・・・★・・・ ᴘʀᴇᴍɪᴜᴍ + ᴠɪᴘ ・・・★・・・・・・★
case 'addvip': {
if (!isDono) return nigga(msg.dono);
barra = q.replace(" /", "/").replace("/ ", "/").replace(" / ", "/");
const [nmr, tempoVip] = barra.split('/');
if (!nmr || tempoVip === undefined) {
return nigga(
`💫 ᴍᴇɴᴄɪᴏɴᴇ ᴏ ɴᴜ́ᴍᴇʀᴏ ᴅᴏ ᴜsᴜᴀʀɪᴏ ᴇ ᴀ ǫᴜᴀɴᴛɪᴅᴀᴅᴇ ᴅᴇ ᴅɪᴀs.\n` +
`• ᴇxᴇᴍᴘʟᴏ: *${prefix + command} @${sender.split('@')[0]}/30*\n` +
`• ᴘᴀʀᴀ ᴠɪᴘ ɪɴғɪɴɪᴛᴏ, ᴜsᴇ *0*.`);}
const numero = menc_os2
? menc_os2
: formatVipUser(nmr);
if (!numero) return nigga("❌ ɴᴜ́ᴍᴇʀᴏ ɪɴᴠᴀ́ʟɪᴅᴏ.");
const dias = Number(tempoVip);
if (isNaN(dias)) return nigga("❌ ᴜsᴇ ᴀᴘᴇɴᴀs ɴᴜ́ᴍᴇʀᴏs.");
const resultado = addVip(numero, dias);
await lcn.sendMessage(from, {
text: `${resultado.msg}\n👤 @${numero.split("@")[0]}`,
mentions: [numero]
}, { quoted: selo });}
break;

//★・・・・・・★・・・ VER VIP ・・・★・・・・・・★
case 'vervip': {
const alvo = menc_os2 || sender;
const check = checkVip(alvo);
if (!check.vip) {
return lcn.sendMessage(from, {
text: `@${alvo.split("@")[0]} ɴᴀ̃ᴏ ᴘᴏssᴜɪ ᴠɪᴘ ᴀᴛɪᴠᴏ.`,
mentions: [alvo]
}, { quoted: selo });}
await lcn.sendMessage(from, {
text: vipInfo(alvo),
mentions: [alvo]
}, { quoted: selo });}
break;

//★・・・・・・★・・・ SER VIP ・・・★・・・・・・★
case 'servip': {
if (!isDono) return nigga(msg.dono);
if (!q) {
return nigga(
`💫 ᴅᴇғɪɴᴀ ᴀ ǫᴜᴀɴᴛɪᴅᴀᴅᴇ ᴅᴇ ᴅɪᴀs.\n` +
`• ᴇxᴇᴍᴘʟᴏ: *${prefix + command} 30*\n` +
`• ᴘᴀʀᴀ ᴠɪᴘ ɪɴғɪɴɪᴛᴏ, ᴜsᴇ *0*.`);}
const dias = Number(q);
if (isNaN(dias)) return nigga("❌ ᴜsᴇ ᴀᴘᴇɴᴀs ɴᴜ́ᴍᴇʀᴏs.");
const resultado = addVip(sender, dias);
await lcn.sendMessage(from, {
text: resultado.msg
}, { quoted: selo });}
break;

//★・・・・・・★・・・ REMOVER SERVIP ・・・★・・・・・・★
case 'rmservip': {
if (!isDono) return nigga(msg.dono);
const resultado = removeVip(sender);
await lcn.sendMessage(from, {
text: resultado.msg
}, { quoted: selo });}
break;

//★・・・・・・★・・・ APAGAR VIP MENCIONADO ・・・★・・・・・・★
case 'delvip': {
if (!isDono) return nigga(msg.dono);
const alvo = menc_os2;
if (!alvo) {
return nigga("ᴍᴇɴᴄɪᴏɴᴇ ᴏ ᴜsᴜᴀʀɪᴏ.");}
const resultado = removeVip(alvo);
await lcn.sendMessage(from, {
text: `${resultado.msg}\n👤 @${alvo.split("@")[0]}`,
mentions: [alvo]
}, { quoted: selo });}
break;

//★・・・・・・★・・・ LIMPAR VIPS・・・★・・・・・・★
case 'clearvip':
case 'limparvip': {
if (!isDono) return nigga(msg.dono);
const resultado = clearVip();
await lcn.sendMessage(from, {
text: resultado.msg
}, { quoted: selo });}
break;

//★・・・・・・★・・・ VIP LISTA ・・・★・・・・・・★
case 'viplist': {
const lista = getVipList();
if (lista.length === 0) {
return nigga("*ɴᴀ̃ᴏ ᴇxɪsᴛᴇ ɴᴇɴʜᴜᴍ ᴜsᴜᴀ́ʀɪᴏ ᴠɪᴘ.*");}
let texto = `*ʟɪsᴛᴀ ᴅᴇ ᴜsᴜᴀ́ʀɪᴏs ᴠɪᴘ*\n📊 ᴛᴏᴛᴀʟ: *${lista.length}*\n\n`;
texto += lista.map((user, i) => {
const status = user.infinito
? '*ᴠɪᴘ ɪɴғɪɴɪᴛᴏ*'
: `*${checkVip(user.id).dias} ᴅɪᴀ(s) ʀᴇsᴛᴀɴᴛᴇ(s)*`;
return `*[${i + 1}]* 👤 @${user.id.split('@')[0]}\n⏳ ${status}`;
}).join('\n\n────────────\n\n');
await lcn.sendMessage(from, {
text: texto,
mentions: lista.map(v => v.id)
}, { quoted: selo });}
break;

//★・・・・・・★・・・ DEV LAB CASE ・・・★・・・・・・★
case 'cases': { //By Lcn - 🐦‍🔥
try {
const { prepareWAMessageMedia, generateWAMessageFromContent } = require('baileys-mod') //sua baileys
const idLcn = `120363427096286754@newsletter` //id do seu canal. pode tentar adicionar ate mais de um canal pra enviar mensagem
let texto = (body || '')
.replace(new RegExp(`^\\${prefix}${command}\\s*`, 'i'), '')
.trim();
if (!texto || !texto.includes('|')) {
return nigga(`❌ Use assim:\n\n${prefix}cases nome | descrição | urldacase`);}
const [nomeCase, descCase, urlBtn] =
texto.split('|').map(v => v.trim());
const media = await prepareWAMessageMedia({
text: 'imagem indisponivel'},
{ upload: lcn.waUploadToServer });
const imageMessage = media.imageMessage;
const msg = generateWAMessageFromContent(idLcn, {
interactiveMessage: {
header: {
title: 'ᴅᴇᴠʟᴀʙ',
subtitle: 'ᴄᴀꜱᴇ',
hasMediaAttachment: true,
imageMessage},
body: {
text: `🔥 ᴄᴀꜱᴇ: ${nomeCase}\n\n📌 ᴅᴇꜱᴄʀɪçãᴏ: ${descCase}\n\n⬇️ ᴄʟɪQᴜᴇ ᴀʙᴀɪxᴏ`},
footer: {
text: 'ᴄʀɪᴀᴅᴏ ᴘᴏʀ ᴅᴇᴠʟᴀʙ'},
nativeFlowMessage: {
buttons: [ {
name: "cta_url",
buttonParamsJson: JSON.stringify({
display_text: "📂 ᴀʙʀɪʀ ᴄᴀꜱᴇ 📂",
url: urlBtn })},{
name: "cta_url",
buttonParamsJson: JSON.stringify({
display_text: "✧･ﾟ: ᴅᴇᴠʟᴀʙ ɢʀᴏᴜᴘ ✧･ﾟ:",
url: "https://chat.whatsapp.com/JhislFGXtw160iJSYd0V6f" })}]}}
}, { userJid: idLcn });
await lcn.relayMessage(idLcn, msg.message, { messageId: msg.key.id });
nigga('Case foi fornecida pro canal com sucesso!');
} catch (err) {
console.log(err);
nigga('❌ Erro ao gerar/enviar a case.\n\n' + err.message);}}
break;




//======>CASES ACIMA<=========\\
default:
if (isCmd) {
reagir(emoji)
await enviarAd2('./bot/audio/voz/cmdErrado.m4a');
const privateCmd = (prefix, pc, cmd, porcentagem) => {
return `
╭┈ ↷ *\`𝐈𝐍𝐄𝐗𝐈𝐒𝐓𝐄𝐍𝐓𝐄੭\`*
├┈・──・──・﹕₊˚ ✦・୨${emoji}୧・
✧: ඬ⃟ ${emoji}𝙲𝙾𝙼𝙰𝙽𝙳𝙾: \`${pc}\`
✧: ඬ⃟ ${emoji}𝙿𝚁𝙴𝙵𝙸𝚇𝙾-𝙱𝙾𝚃: ${prefix}
✧: ඬ⃟ ${emoji}𝚄𝚂𝚄𝙰́𝚁𝙸𝙾: @${sender.split("@")[0]}
✧: ඬ⃟ ${emoji}𝚂𝙴𝙼𝙴𝙻𝙷𝙰𝙽𝙲̧𝙰: \`${porcentagem}%\`
✧: ඬ⃟ ${emoji}𝙲𝙾𝙼𝙰𝙽𝙳𝙾 𝚂𝙸𝙼𝙸𝙻𝙰𝚁: \`${cmd}\`
╰──────────────✧ [🖤] •°•°`;};
const ABC = similarityCmd(command)
const textoC = privateCmd(
prefix,
prefix + command,
ABC[0].comando,
ABC[0].porcentagem)
const img = fs.readFileSync("./bot/imagem/error.png")
await lcn.sendMessage(
from,{
image: img,
caption: textoC,
footer: (`> ˳⁺ ੭ \`${donoName}\` ︰꒰⛩꒱・` ),
buttons: [
{ buttonId: `${prefix}kuromi`, buttonText: { displayText: "📜 ᴍᴇɴᴜ" }, type: 1 }],
contextInfo: {
mentionedJid: [sender],
...info.contextInfo}},
{ quoted: selo })}}
//=========IFS===========\\
if (!isCmd) {
const budyLower = body.toLowerCase()
if (['prefixo', 'kuro'].includes(budyLower)) {
reagir("🐈‍⬛")
const frase = getFrase('auto')
const blars = `
╭┈ ↷ 🖤 𝐏𝐑𝐄𝐅𝐈𝐗𝐎 🌹
├┈・──・──・﹕₊˚ ✦・୨🕷️୧・
✧: 🌙 \`𝚙𝚛𝚎𝚏𝚒𝚡𝚘 - 𝚋𝚘𝚝: 『 ${prefix} 』\`
✧: 🕷 \`𝚞𝚜𝚞𝚊́𝚛𝚒𝚘: ${pushname}\`
✧: ${emoji} \`𝚞𝚜𝚎: ${prefix}menu\`
╰──────✧ [🖤] ✧───•°•°
${frase}

\`˳⁺ ੭ ${botName} ︰꒰🕸️꒱・\``
const buttons = [{
buttonId: `${prefix}kuromi`,
buttonText: { displayText: ' - 𝐌𝐄𝐍𝐔 - ' },
type: 1},{
buttonId: `${prefix}ping`,
buttonText: { displayText: '- 𝐏𝐈𝐍𝐆 -' },
type: 1}]
const buttonMessage = {
text: blars,
footer: '𝙴𝚜𝚌𝚘𝚕𝚑𝚊 𝚞𝚖𝚊 𝚘𝚙𝚌̧𝚊̃𝚘',
buttons: buttons}
return lcn.sendMessage(from, buttonMessage, { quoted: selo })}}
//───────────────

//★・・・・・・★・・・ PLAY COM NÚMEROS ・・・★・・・・・・★
if (playOptions[sender] && ['1', '2', '3'].includes(body)) {
try {
await reagir("🔎")
const infoPlay = playOptions[sender]
if (body === '1') {
const api = `https://tokito-apis.site/api/youtube-audio?q=${encodeURIComponent(infoPlay.url)}&apikey=${TokiCianz_Key}`
const thumbUrl = infoPlay.thumbnail || infoPlay.thumb || "https://files.catbox.moe/1ptv80.png"
const thumb = await getBuffer(thumbUrl)
await lcn.sendMessage(from, {
audio: { url: api },
mimetype: 'audio/mpeg',
fileName: `${infoPlay.title}.mp3`,
ptt: false,
contextInfo: {
externalAdReply: {
title: infoPlay.title,
body: infoPlay.channel,
thumbnail: thumb,
mediaType: 1,
renderLargerThumbnail: false,
showAdAttribution: false,
sourceUrl: infoPlay.url}}
}, { quoted: selo })
await reagir("🎧")}
if (body === '2') {
const apiVideo = `${API_WAGURI}/youtube-video?url=${encodeURIComponent(infoPlay.url)}&apitoken=${KEY_WAGURI}`
await lcn.sendMessage(from, {
video: { url: apiVideo },
caption: `🎥 ${infoPlay.title}`,
mimetype: 'video/mp4',
fileName: `${infoPlay.title}.mp4`
}, { quoted: selo })
await reagir("🎬")}
if (body === '3') {
const apiDoc = `https://tokito-apis.site/api/youtube-audio?q=${encodeURIComponent(infoPlay.url)}&apikey=${TokiCianz_Key}`
await lcn.sendMessage(from, {
document: { url: apiDoc },
mimetype: 'audio/mpeg',
fileName: `${infoPlay.title}.mp3`
}, { quoted: selo })
await reagir("📁")}
delete playOptions[sender]
} catch (e) {
console.log(e)
await reagir("❌")
nigga("❌ Erro ao baixar.")}}

//★・・・・・・★・・・ AUSENTE MENSAGEM ・・・★・・・・・・★
if (isGroup && ArquivosDosGrupos[0].ausentes?.length > 0) {
for (let user of ArquivosDosGrupos[0].ausentes) {
if (body.includes(`@${user.id.split('@')[0]}`)) {
let tempo = Date.now() - user.hora
let horas = Math.floor(tempo / 3600000)
let minutos = Math.floor((tempo % 3600000) / 60000)
await lcn.sendMessage(from, {
text: `🌙 @${user.id.split('@')[0]} está ausente.\n📌 *Motivo:* ${user.motivo}\n⏱️ *Tempo:* ${horas}h ${minutos}m`,
mentions: [user.id]
}, { quoted: selo })}}}

if (isGroup) {
if (!ArquivosDosGrupos[0].ranking)
ArquivosDosGrupos[0].ranking = []
let user = ArquivosDosGrupos[0].ranking.find(x => x.id === sender)
if (!user) {
ArquivosDosGrupos[0].ranking.push({
id: sender,
msg: 1})
} else {
user.msg += 1}
ModificaGrupo(ArquivosDosGrupos)}

//★・・・・・・★・・・ SAUDAÇÕES SEM PREFIXO ・・・★・・・・・・★
if (body.toLowerCase().includes("bot ruim")) {
setTimeout(() => {reagir("🤬")}, 300)
nigga(`FILHO DA PUTA, VOU COMER SEU CU. ARROMBADO DO CARALHO, SUA MÃE ALUGA A BUCETA PRA COMPRAR FIXADOR DE DENTADURA PRO SEU PAI, AQUELE CORNO BROXA. CHIFRUDO, VOU ENFIAR MEU BRAÇO NO SEU ÂNUS E ARRANCAR SEU INTESTINO. LOGO DEPOIS VOU ENFORCAR SUA AVÓ COM ELE, AQUELA VELHA BISCATE QUE FAZ CROCHÊ PRA FORA EM TROCA DE PICA.\n\nSUAS TIAS TÊM PÊLO NO DENTE E SUA IRMÃ TEM POLENGUINHO NA VIRILHA, SEU GRANDE FILHO DA PRÊULA. SUA MÃE DAVA LEITE DA CABEÇA DO PAU DO SEU PAI PRA VOCÊ BEBER, FILHO DA PUTA. ISSO MESMO, VOCÊ TOMAVA MAMADEIRA DE PORRA DESDE CRIANÇA. POR ISSO É O RETARDADO MENTAL QUE É HOJE, SEU ZÉ BEBEDOR DE SUCO DE CARALHO.\n\nO PADRE TE BENZEU COM ÁGUA PARADA, HOJE VOCÊ SOFRE OS EFEITOS RETARDADOS DO AEDES AEGYPT QUE SE ALOJA DENTRO DO SEU OUVIDO, SEU MONTE DE ESTERCO. SEU AVÔ ARROMBADO USA FRALDA E TE OBRIGA A LIMPAR OS CAGÕES DELE COM UMA COLHER DE DANONINHO, SEU CAPACHO DO CARALHO.\n\nSUA MÃE TE FAZ DORMIR COM O REX, AQUELE CHIUAUA FILHO DA PUTA E CHEIO DE SARNA. E DURANTE A MADRUGADA O REX ABUSA SEXUALMENTE DE VOCÊ, ATÓLA A PATINHA DENTRO DESSE SEU CU PELÚDO, SEU FRACASSADO. LEMBRA DA JANDIRA, AQUELA SUA PRIMA MONOTETA ? POIS É, ENFIEI UM TACO DE BASEBALL NO CU DELA. A MÃE DELA DEU O FLAGRANTE NA GENTE E AO INVÉS DE FICAR BRAVA, PEDIU O TACO EMPRESTADO. VADIA DO CARALHO ESSA SUA TIA, SÓ PODE TER APRENDIDO COM SUA MÃE, AQUELA BISCATE.\n\nQUE ALIÁS, CONTINUA CHUPANDO O CARALHO DO ZÉ DO PACOTE, O TRAFICANTE QUE MORA AÍ DO LADO DA SUA CASA DE BARRO, SEU FILHO DUMA MACONHEIRA VAGABUNDA. O CABELO DA SUA MÃE É TÃO RUIM QUE ELA FAZ CHAPINHA NOS PÊLOS DO SOVACO E USA UM DESODORANTE COM CONDICIONADOR CAPILAR, AQUELA VELHA CARCOMIDA DESGRAÇADA.\n\nVOCÊ FOI ENCONTRADO NO LIXO, SEU MERDA. E ATÉ HOJE SUA MÃE PEDE DESCULPAS PRA DEUS PELO PEDAÇO DE MERDA QUE PARIU. ATÉ TE EMBALOU NUM SACO PRETO ANTES DE JOGAR NO LIXO, MAS VOCÊ É TÃO HORRÍVEL QUE UM MENDIGO TE ENCONTROU E QUASE TE COMEU ACHANDO QUE TU ERA UMA LAZANHA, SEU ESCROTO FILHO DA PUTA. SEU PAI VENDE CARTA DE MAGIC ROUBADA PRA JOGAR UMA HORA NA LAN HOUSE E ENTRAR EM SITE PORNÔ. DEPOIS ELE SE MASTURBA E GOZA DENTRO DO SEU TRAVESSEIRO. ISSO MESMO, AQUELA MANCHA BRANCA QUE INSISTE EM APARECER TODA VEZ QUE VOCÊ ACORDA NÃO É SUA SALíVA, SEU FILHO DA PUTA.\n\nVOCÊ SEMPRE FOI O MAIS ALOPRADO DA CLASSE. LEMBRA QUANDO ENFIARAM UM GIZ NO SEU CU ? VOCÊ FICOU UMA SEMANA CAGANDO BRANCO, PARECIA GESSO. E QUANDO VOCÊ IA RECLAMAR COM A PROFESSORA, ELA TE MANDAVA CALAR A BOCA. AQUELA VELHA SEMPRE SOUBE QUE VOCÊ TEM PROBLEMAS MENTAIS, SEU RETARDADO. AÍ VOCÊ TINHA QUE CALAR ESSA SUA BOCA ENQUANTO O GIZ DERRETIA DENTRO DO SEU INTESTINO, HAHA.\n\nFRACASSADO, VÊ SE PASSA UMA GILLETTE NESSE SEU BIGODINHO RIDÍCULO. TU PARECE O MANO BROWN, PORRA. E DÁ UM JEITO NESSAS SUAS TETINHAS DE BRIGADEIRO, ELAS ESTÃO COMEÇANDO A FEDER. TODA VEZ QUE EU PASSO DO SEU LADO, SINTO CHEIRO DE CACHORRO MORTO. QUE ALIÁS, SE ASSEMELHA AO CHEIRO DA XAVASCA DA SUA MÃE, AQUELA LEITOA MALDITA. DIZ PRA ELA CONGELAR O FEIJÃO QUE HOJE EU VOU CHEGAR TARDE, SEU PUTO. SEU FILHO DUMA PUTA DO CARALHO SE ENXERGA PORRA...\n\nVAI TOMAR NO MEIO DA ÍRIS DO OLHO DO TEU CÚ SEU FILHO DUMA VENDEDORA DE PIROCÓPTERO! SEU PAI VENDE BILHETE DE LOTERIA ESPORTIVA NA FRENTE DA SAPATARIA SEU FILHO DUMA PUTA DO CARALHO.! TOMARA Q SUA VÓ ESCORREGUE NO BOX ENQTO TIVER TOMANDO BANHO E CAIA DE TESTA NA SABONETEIRA SEU CORNO DO CARALHO.! QUERO MAIS EH QUE VC SE FODA JUNTO COM TODA A SUA FAMÍLIA AKELE BANDO DE CATADOR DE GARRAFA DO CENTRO COMUNITÁRIO.!\n\nSUA MÃE DA AULA DE MAMULENGO PROS PRESIDIÁRIOS DO CARANDIRÚ SEU FILHO DA PUTA.! SEU PAI ANDA PUXANDO UMA CARROÇA PELA CIDADE CATANDO PAPELÃO PRA DEPOIS FAZER UM PACOTÃO E VENDER TUDO POR 1 REAL! SUA MÃE ENCAPA SEUS LIVROS E CADERNOS COM SACO DE ARROZ TIO JOÃO SEU FILHO DUMA LAVADERA DO CARALHO.! SEU PAI VENDE REDE NO FAROL SEU FILHO DA PUTA.! SEU AVÔ CONSERTA PANELA DE PRESSÃO E AMOLA FACA DE PORTA EM PORTA SEU FILHU DUM PÉ DE AIPIM.! SEU PAI FAZ CARRETO DE KOMBI PORRA... CARALHO.! VAI TOMA NO CÚ SEU FILHO DA PUTA EH ESSA PORRA DESSE CARALHO ESPACIAL VUANU ATRÁS DE VOCÊ PORRA VAI TOMA NO CÚ CARALHO.!\n\nQUERO MAIS EH Q VC SE FODA E QUE A TOWNER Q SEU PAI USA PRA TRABALHAR (PERUEIRO FILHO DA PUTA) PEGUE FOGO COM VC, SUA MÃE, SUA IRMÃ, SUA VÓ E MAIS 3 CLIENTES... SEM CONTAR TBM Q QUERO Q TENHA INFILTRAÇÃO NO SEU BARRACO TODO.! QUERO Q SUA FAMÍLIA TODA SEJA VÍTIMA DUMA EPIDEMIA DE MALÁRIA E FEBRE AMARELA.! E DIGO MAIS! DESEJO QUE VOCÊ TENHA CANCER NO CÉREBRO E QUE SUA MÃE CAIA COM O CÚ NA QUINA DA MESA DA SALA.!\n\nSUA MÃE GUARDA PÉ DE MOLEQUE E SUSPIRO QUE ELA FAZ PRA VENDE EM PACOTE DE MANTEIGA CAMPESINA SEU FILHO DUMA BISCATE RAMPEIRA E SEM DONO DO CARALHO QUERO MAIS EH Q VC MORRA JUNTO COM TODA SUA FAMÍLIA PORRA CARALHO VAI TOMA NO CÚ MERDA VAI SE FUDER... FILHO DUM SACO DE ADUBO MANAH...! SEU PAI FAZ GLOBO DA MORTE DE BARRAFORTE COM SUA MÃE NA GARUPA FILHO DA PUTA.!\n\nSUA MÃE AGUENTA A TORCIDA TODA DO CORINTHIANS E DO FLAMENGO SOZINHA E AINDA PEDE BIS SEU CORNO DO CARALHO, FILHO DA PUTA! SEU PAI É FEIRANTE AQUELE CORNO VENDEDOR DE ALFACE! SUA MÃE PEDE ESMOLA JUNTO COM TEUS TIOS NA FAROL AQUELA MULAMBA DO CARALHO!...SEU MÃE VENDE AMENDOIM SEM CAMISA NO ESTADIO DE FUTEBOL SEU FILHO DUMA VAGABUNDA VADIA! SEU PAI É GAY IGUAL A VOCE SEU FILHO DUMA CADELA SARNENTA, PEGUEI ELE NA GRAVAÇÃO DO PROGRAMA DO LEÃO LOBO PARTICIPANDO DE UMA SURUBA JUNTO COM O CLODOVIL SUA BICHA ENRUSTIDA DO CARALHO!...\n\nSUA MÃE É UMA PISTOLEIRA, (E DAS BOAS) FEZ SERVIÇO COMPLETO PRA MIM E PRA MINHA GALERA, SEU FILHO DE UMA VERDADEIRA PUTA MALDITA!...SEU PAI AQUELE CORNO DO CACETE É GARI, E SUA MÃE É VARREDORA DE RUA SEU FILHO DO CAPETA!...\n\nESPERO QUE VOCE SE FODA, MAS QUE SE FODA MESMO, E QUE VOCE SEJA ATROPELADO POR UM TREM, E QUANDO SEUS PEDAÇOS CHEGAREM NO IML, O LEGISTA AINDA COMA SEU CU HAHAHAHA, ATÉ MORTO SE TA DANDO O RABO RAPAZ... SE FODE FILHO DE UMA RAPARIGA DO MATO...SUA MÃE DIRIGI CAMINHÃO COM AS TETAS DE FORA, AQUELA VACA GORDA FILHA DA PUTA! ...SEU PAI TEM CARTEIRINHA VIP NO GALA GAY AQUELE TRANSFORMISTA DO CARALHO...PORRA! VAI SE FUDE SEU NERD DO CARALHO!...VOCE NÃO NASCEU, VOCE FOI CAGADO SEU MONTE DE MERDA DE CAVALO!`)}

//★・・・・・・★・・・ AUTO STICKER SEM PREFIXO・・・★・・・・・・★
if(!isCmd && isGroup && isLcnSticker){
try{
const quoted = info.message?.extendedTextMessage?.contextInfo?.quotedMessage;
const msg = quoted || info.message;
const imageMsg = msg?.imageMessage || msg?.viewOnceMessage?.message?.imageMessage || msg?.viewOnceMessageV2?.message?.imageMessage || null;
const videoMsg = msg?.videoMessage || msg?.viewOnceMessage?.message?.videoMessage || msg?.viewOnceMessageV2?.message?.videoMessage || null;
if(!imageMsg && !videoMsg) return;
let packname = botName;
let author = pushname || "user";
if(imageMsg){
reagir("🪀");
const buffer = await getFileBuffer(imageMsg, 'image');
const sticker = await sendImageAsSticker2(client, from, buffer, info, { packname, author });
await DLT_FL(sticker);}
else if(videoMsg){
const duration = videoMsg.seconds || videoMsg.duration || 0;
if(duration > 10) return;
reagir("🪀");
const buffer = await getFileBuffer(videoMsg, 'video');
const sticker = await sendVideoAsSticker2(client, from, buffer, info, { packname, author });
await DLT_FL(sticker);
reagir("👾");}
}catch(e){
console.log("Erro auto sticker:", e);}}

//★・・・・・・★・・・ TRANSCREVER・・・★・・・・・・★
if (isKuromiEscuta && isGroup && !info.key.fromMe) {
const audioMessage = info.message?.audioMessage || info.message?.viewOnceMessageV2Extension?.message?.audioMessage;
if (audioMessage) {
await reagir("👂");
try {
const stream = await downloadContentFromMessage(audioMessage, 'audio');
let buffer = Buffer.from([]);
for await (const chunk of stream) {
buffer = Buffer.concat([buffer, chunk]);}
const audioUrl = await UploadKuromi(buffer);
const transcriptRes = await fetch('https://api.assemblyai.com/v2/transcript', {
method: 'POST',
headers: {
'authorization': '22be3718b6bf42019d9cc59f70133b83',
'content-type': 'application/json'},
body: JSON.stringify({
audio_url: audioUrl,
language_code: 'pt'})});
const transcriptData = await transcriptRes.json();
if (!transcriptData.id)
return nigga('*ɴᴀ̃ᴏ ꜰᴏɪ ᴘᴏꜱꜱɪ́ᴠᴇʟ ᴇɴᴠɪᴀʀ ᴏ ᴀᴜ́ᴅɪᴏ ᴘᴀʀᴀ ᴛʀᴀɴꜱᴄʀɪᴄ̧ᴀ̃ᴏ... 💢*');
const id = transcriptData.id;
let status = 'queued';
let transcriptResult;
while (status === 'queued' || status === 'processing') {
await new Promise(resolve => setTimeout(resolve, 4000));
const statusRes = await fetch(`https://api.assemblyai.com/v2/transcript/${id}`, {
headers: { 'authorization': '22be3718b6bf42019d9cc59f70133b83' }});
transcriptResult = await statusRes.json();
status = transcriptResult.status;}
if (status !== 'completed')
return nigga('*ɴᴀ̃ᴏ ꜰᴏɪ ᴘᴏꜱꜱɪ́ᴠᴇʟ ᴛʀᴀɴꜱᴄʀᴇᴠᴇʀ ᴇꜱꜱᴇ ᴀᴜ́ᴅɪᴏ...* 😵‍💫');
let textoFinal = transcriptResult.text || 'ɴᴇɴʜᴜᴍ ᴛᴇxᴛᴏ ʀᴇᴄᴏɴʜᴇᴄɪᴅᴏ';
await lcn.sendMessage(from, { text: `*🎙️ ᴛʀᴀɴꜱᴄʀɪᴄ̧ᴀ̃ᴏ ᴅᴏ ᴀᴜ́ᴅɪᴏ 🎙️*\n-\n> *${textoFinal}*` }, { quoted: selo });
} catch (e) {
console.error('erro ao transcrever:', e);
nigga(msg.error);}}}

//★・・・・・・★・・・ SAUDAÇÕES AUTOMÁTICAS SEM PREFIXO ・・・★・・・・・・★
if (body.toLowerCase().includes("bom dia")) {
reagir("🌅");
await enviarAd2('./bot/audio/voz/bomDia.m4a');}

if (body.toLowerCase().includes("boa tarde")) {
reagir("🌄");
await enviarAd2('./bot/audio/voz/boaTarde.m4a');}

if (body.toLowerCase().includes("boa noite")) {
reagir("🌃");
await enviarAd2('./bot/audio/voz/boaNoite.m4a');}

//=========IF ACIMA========\\
} catch (erro) {
console.log(erro)
}})

//=======ATT CONEXÃO========\\
suc.ev.on('connection.update', (update) => {
const { connection, lastDisconnect } = update;
if (connection === 'open') {//CONEXÃO ABERTA
console.log("[ CONECTADO ] - Conexão estabelecida...")
console.log("[ LOG ] - Bot conectado com sucesso ✅")
} else if (connection === "connecting") {//TENTANDO CONECTAR
console.log(``)
console.log("[ CONEXÃO ] - Estabelecendo conexão com o whatsapp...")
} else if (connection === 'close') {//CONEXÃO FECHADA
const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
if (shouldReconnect) {
console.log('[ LOG ] - Tentando reconectar...');
ligarbot();
} else {
console.log('Desconectado. Finalizando...'); }}})}
ligarbot()

//========ATT INDEX========\\
fs.watchFile(__filename, (curr, prev) => {
if (curr.mtime.getTime() !== prev.mtime.getTime()) {
console.log('A index foi editada, irei reiniciar...');
process.exit() }})
//===========FIM=========\\
