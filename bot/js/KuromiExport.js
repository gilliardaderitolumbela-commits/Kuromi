/*
PEDROZZ MODS FEZ ESSA BUDEGA AQUI, SE FOR REPOSTA PELO MENOS DEIXA UNS CRÉDITOS AI PARA YO QUE NOIS AGRADECE 😁👍
*/

//============( CONSTS NECESSÁRIAS )===========\\
const fs = require('fs');
const chalk = require('chalk');
const axios = require('axios');
const fetch = require('node-fetch');
const os = require('os');
const lolcatjs = require('lolcatjs');
const moment = require('moment-timezone');
const { exec, spawn, execSync } = require('child_process');

const botVersion = "1.6.0";

//============( MENSAGENS RÁPIDAS )===========\\
const msg = {
espere: "*Aɢᴜᴀʀᴅᴇ ᴜᴍ ɪɴsᴛᴀɴᴛᴇ... Kυяσмι ᴇsᴛᴀ́ ᴘʀᴇᴘᴀʀᴀɴᴅᴏ ᴛᴜᴅᴏ ᴅᴏ ᴊᴇɪᴛɪɴʜᴏ ᴘᴇʀғᴇɪᴛᴏ ᴘᴀʀᴀ ᴠᴏᴄᴇ̂.*",

dono: "*Sᴏᴍᴇɴᴛᴇ ᴍᴇᴜ ᴍᴇsᴛʀᴇ ᴘᴏᴅᴇ ᴅᴇsᴘᴇʀᴛᴀʀ ᴇssᴇ ᴘᴏᴅᴇʀ ᴇsᴘᴇᴄɪᴀʟ.*",

grupo: "*Essᴇ ᴄᴏᴍᴀɴᴅᴏ sᴏ́ ᴘᴏᴅᴇ sᴇʀ ᴜsᴀᴅᴏ ᴇᴍ ᴍᴇɪᴏ ᴀᴏ ᴄᴀᴏs ᴇɴᴄᴀɴᴛᴀᴅᴏʀ ᴅᴇ ᴜᴍ ɢʀᴜᴘᴏ.*",

vip: "*Aᴘᴇɴᴀs ᴜsᴜᴀ́ʀɪᴏs ᴇsᴘᴇᴄɪᴀɪs ᴘᴏᴅᴇᴍ ᴀᴄᴇssᴀʀ ᴇssᴇ ᴄʜᴀʀᴍᴇ ᴇxᴄʟᴜsɪᴠᴏ ᴅᴀ Kυяσмι.*",

query: "*Esᴛᴀ́ ғᴀʟᴛᴀɴᴅᴏ ᴀʟɢᴜᴍᴀ ᴄᴏɪsᴀ... ᴅɪɢᴀ ᴄᴏʀʀᴇᴛᴀᴍᴇɴᴛᴇ ᴏ ǫᴜᴇ ᴅᴇsᴇᴊᴀ.*",

privado: "*Essᴇ sᴇɢʀᴇᴅᴏ sᴏᴍʙʀɪᴏ sᴏ́ ᴘᴏᴅᴇ sᴇʀ ʀᴇᴠᴇʟᴀᴅᴏ ɴᴏ ᴘʀɪᴠᴀᴅᴏ.*",

adm: "*Sᴏᴍᴇɴᴛᴇ ᴀᴅᴍɪɴɪsᴛʀᴀᴅᴏʀᴇs ᴘᴏssᴜᴇᴍ ᴀᴜᴛᴏʀɪᴅᴀᴅᴇ ᴘᴀʀᴀ ᴜsᴀʀ ᴇssᴇ ᴄᴏᴍᴀɴᴅᴏ.*",

error: "*Aʟɢᴏ sᴀɪᴜ ᴅɪғᴇʀᴇɴᴛᴇ ᴅᴏ ᴇsᴘᴇʀᴀᴅᴏ... ᴛᴇɴᴛᴇ ɴᴏᴠᴀᴍᴇɴᴛᴇ.*",

botadm: "*Kυяσмι ᴘʀᴇᴄɪsᴀ ᴅᴇ ᴘᴏᴅᴇʀᴇs ᴀᴅᴍɪɴɪsᴛʀᴀᴛɪᴠᴏs ᴘᴀʀᴀ ʀᴇᴀʟɪᴢᴀʀ ᴇssᴀ ᴀᴄ̧ᴀ̃ᴏ.*",

adultos: "*Essᴇ ᴛɪᴘᴏ ᴅᴇ ᴄᴏɴᴛᴇᴜ́ᴅᴏ ɴᴀ̃ᴏ ᴇsᴛᴀ́ ᴅɪsᴘᴏɴɪ́ᴠᴇʟ ᴀǫᴜɪ.*",

jogos: "*Os ᴊᴏɢᴏs ᴇsᴛᴀ̃ᴏ ᴅᴇsᴀᴛɪᴠᴀᴅᴏs ɴᴏ ᴍᴏᴍᴇɴᴛᴏ. Pᴇᴄ̧ᴀ ᴀ ᴜᴍ ᴀᴅᴍɪɴɪsᴛʀᴀᴅᴏʀ ᴘᴀʀᴀ ᴀᴛɪᴠᴀ́-ʟᴏs.*"
};

//============( MENSAGENS DA API )===========\\
const msgApi = {
  erro: "Dᴇsᴄᴜʟᴘᴇ, ᴏᴄᴏʀʀᴇᴜ ᴜᴍ ᴇʀʀᴏ ᴀᴏ ᴘʀᴏᴄᴇssᴀʀ sᴜᴀ sᴏʟɪᴄɪᴛᴀᴄ̧ᴀ̃ᴏ.",
  paraQ: "Pᴀʀᴇᴄᴇ ǫᴜᴇ ғᴀʟᴛᴀ ᴜᴍ ᴘᴀʀᴀ̂ᴍᴇᴛʀᴏ ᴏʙʀɪɢᴀᴛᴏ́ʀɪᴏ ɴᴀ sᴜᴀ sᴏʟɪᴄɪᴛᴀᴄ̧ᴀ̃ᴏ.",
  esperar: "Aɢᴜᴀʀᴅᴇ ᴜᴍ ᴍᴏᴍᴇɴᴛᴏ ᴇɴǫᴜᴀɴᴛᴏ ᴘʀᴏᴄᴇssᴀᴍᴏs sᴜᴀ sᴏʟɪᴄɪᴛᴀᴄ̧ᴀ̃ᴏ..."
};
//============( DATA E HORA )===========\\
const data = moment.tz('America/Sao_Paulo').format('DD/MM/YYYY');
const hora = moment.tz('America/Sao_Paulo').format('HH:mm:ss');

//============( VIP FUNÇÃO )===========\\
const vip = JSON.parse(fs.readFileSync('./bot/json/vip.json'));

//============( SAUDAÇÃO POR HORÁRIO )===========\\
let timed = 'Boa Madrugada 🌆';

if (hora >= "05:30:00") timed = 'Bom Dia 🏙️';
if (hora >= "12:00:00") timed = 'Boa Tarde 🌇';
if (hora >= "19:00:00") timed = 'Boa Noite 🌃';

//============( FUNÇÕES DE CONSOLE )===========\\
const consoleVerde = (txt) => console.log(chalk.green(txt));
const consoleVerde2 = (txt) => console.log(chalk.greenBright(txt));
const consoleVermelho = (txt) => console.log(chalk.red(txt));
const consoleVermelho2 = (txt) => console.log(chalk.redBright(txt));
const consoleAmarelo = (txt) => console.log(chalk.yellow(txt));
const consoleAmarelo2 = (txt) => console.log(chalk.yellowBright(txt));
const consoleAzul = (txt) => console.log(chalk.blue(txt));
const consoleAzul2 = (txt) => console.log(chalk.blueBright(txt));

const consoleErro = (txt) => console.log(chalk.redBright(`[ERRO] ${txt}`));
const consoleAviso = (txt) => console.log(chalk.yellowBright(`[AVISO] ${txt}`));
const consoleInfo = (txt) => console.log(chalk.cyanBright(`[INFO] ${txt}`));
const consoleOnline = (txt) => console.log(chalk.greenBright(`[ONLINE] ${txt}`));
const consoleSucesso = (txt) => console.log(chalk.green(`[SUCESSO] ${txt}`));





//============( SELOS )===========\\
const selo2 = (texto) => {
return {
key: {
fromMe: false,
participant: '0@s.whatsapp.net'
},
    message: {
      extendedTextMessage: {
        text: `${texto}`,
        title: null,
        thumbnailUrl: null
      }
    }
  };
};

//============( CONTATOS PERSONALIZADOS )===========\\
const criarSeloContato = (numero, nome) => ({
key: {
participant: `${numero}@s.whatsapp.net`,
remoteJid: "status@broadcast",
fromMe: false },
message: {
contactMessage: {
displayName: nome,
vcard: `BEGIN:VCARD
VERSION:3.0
N:;${nome};;;
FN:${nome}
item1.TEL;waid=${numero}:${numero}
item1.X-ABLabel:Celular
END:VCARD`,
contextInfo: {
forwardingScore: 1,
isForwarded: true
}}}});

//============( SELOS PRINCIPAIS )===========\\
const seloCriador = criarSeloContato("556199317165", "Pedrozz Mods");
const seloGpt = criarSeloContato("18002428478", "Chat GPT");
const seloMeta = criarSeloContato("13135550002", "Meta IA");
const seloLuzia = criarSeloContato("5511972553036", "LuzIA");
const seloLaura = criarSeloContato("556191969269", "Laura AI");
const seloCopilot = criarSeloContato("18772241042", "Microsoft Copilot");

//============( BANCOS )===========\\
const seloNubank = criarSeloContato("551150390444", "Nubank");
const seloBb = criarSeloContato("556140040001", "Banco do Brasil");
const seloBradesco = criarSeloContato("551133350237", "Bradesco");
const seloSantander = criarSeloContato("551140043535", "Santander");
const seloItau = criarSeloContato("551140044828", "Itaú");

//============( EXPORTS )===========\\
module.exports = {
  botVersion,
  msg,
  msgApi,
  vip,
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
};

/*
PEDROZZ MODS FEZ ESSA BUDEGA AQUI, SE FOR REPOSTA PELO MENOS DEIXA UNS CRÉDITOS AI PARA YO QUE NOIS AGRADECE 😁👍
*/