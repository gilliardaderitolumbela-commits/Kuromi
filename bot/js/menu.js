/*
PEDROZZ MODS FEZ ESSA BUDEGA AQUI, SE FOR REPOSTA PELO MENOS DEIXA UNS CRÉDITOS AI PARA YO QUE NOIS AGRADECE 😁👍
*/
const readmore = String.fromCharCode(8206).repeat(4001)
const fs = require('fs');



//=======NORMAL=======\\
const menu = (prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto) => { 
return `
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐈𝐍𝐅𝐎*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝙱𝚎𝚖 𝚅𝚒𝚗𝚍𝚘 ${pushname}*
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝚂𝚝𝚊𝚝𝚞𝚜: ${!isBotoff ? 'Online 🟢' : 'Offline 🔴'}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙲𝚊𝚛𝚐𝚘: ${Cargo}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚘𝚗𝚘: ${donoName}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙷𝚘𝚛𝚊: ${hora}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚊𝚝𝚊: ${data}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝚅𝚒𝚙: ${vipTexto}*
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯
${readmore}
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐌𝐄𝐍𝐔𝐒*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ lucianz『 Info Criador 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ menu『 Menu de Comandos 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ menuadm『 Menu Adm 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ menujogos『 Menu de Jogos 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ menu18『 Menu Adulto 』
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯

╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐈𝐀*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gpt3.5『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gemini『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ imagine『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ perplexity『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ copilot『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gpt『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gpt2『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gemini『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ llama『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ llama2『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ sqlcode『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ mistral『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ deepseek『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ deepseek-code『 Prompt 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ voz『 Prompt 』
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯

╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐂𝐎𝐍𝐒𝐔𝐋𝐓𝐀𝐒*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ nome『 Dado 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ nome2『 Dado 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ cpf『 Dado 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ titulo_eleitor『 Dado 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ nome_mae『 Dado 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ telefone『 Dado 』
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯`
}
exports.menu = menu

//=========MENU DONO======\\\
const menudono = (prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto) => { 
return `
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐈𝐍𝐅𝐎*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝙱𝚎𝚖 𝚅𝚒𝚗𝚍𝚘 ${pushname}*
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝚂𝚝𝚊𝚝𝚞𝚜: ${!isBotoff ? 'Online 🟢' : 'Offline 🔴'}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙲𝚊𝚛𝚐𝚘: ${Cargo}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚘𝚗𝚘: ${donoName}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙷𝚘𝚛𝚊: ${hora}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚊𝚝𝚊: ${data}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝚅𝚒𝚙: ${vipTexto}*
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯
${readmore}
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐃𝐎𝐍𝐎*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ sermembro『 Ser Membro 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ seradm『 Ser Adm 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ fotomenu『 Imagem 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ modobutton『 Ativo/Desativado 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ newprefixo『 Prefixo 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ newnamebot『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ newemoji『 Emoji 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ newapikey_moon『 Apikey 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ newdononumero『 Número 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ getcase2『 @|case 』
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯`
}
exports.menudono = menudono

//==========ADULTO======\\
const menu18 = (prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto) => { 
return `╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐈𝐍𝐅𝐎*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝙱𝚎𝚖 𝚅𝚒𝚗𝚍𝚘 ${pushname}*
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝚂𝚝𝚊𝚝𝚞𝚜: ${!isBotoff ? 'Online 🟢' : 'Offline 🔴'}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙲𝚊𝚛𝚐𝚘: ${Cargo}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚘𝚗𝚘: ${donoName}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙷𝚘𝚛𝚊: ${hora}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚊𝚝𝚊: ${data}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝚅𝚒𝚙: ${vipTexto}*
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯
${readmore}
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 😈*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ amador『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ porno『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ egirlvideo『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ aline『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ alifox『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ alycia『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ amichan『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ aninha『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ victoria『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ belle『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ brenda『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ cami『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ clowniac『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ feh『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ giovanna『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ isadora『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ isa『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ lay『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ leticia『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ marina『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ maru『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ princesa『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ meladinha『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ nath『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ nega『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ polonesa『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rute『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ celestine『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ carnie『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gotica『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ plaq『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ plaq2『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ plaq3『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ plaq4『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ plaq5『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ plaq6『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ plaq7『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ plaq8『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ plaq9『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ plaq10『 Envia Pv 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ hentaivid『 Envia Pv 』
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯`
}
exports.menu18 = menu18

//=========ADM======\\\
const menuadm = (prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto) => { 
return `
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐈𝐍𝐅𝐎*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝙱𝚎𝚖 𝚅𝚒𝚗𝚍𝚘 ${pushname}*
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝚂𝚝𝚊𝚝𝚞𝚜: ${!isBotoff ? 'Online 🟢' : 'Offline 🔴'}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙲𝚊𝚛𝚐𝚘: ${Cargo}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚘𝚗𝚘: ${donoName}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙷𝚘𝚛𝚊: ${hora}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚊𝚝𝚊: ${data}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝚅𝚒𝚙: ${vipTexto}*
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯
${readmore}
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐀𝐃𝐌*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ ban/kick『 @ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ grupo『 A/F 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ resetlink
┃┝.ᨘ۫.ꪶ${emoji} ۪→ nomegp『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ deletar『 Mensagem 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ antilink『 1/0 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ modoadulto『 1/0 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ modojogos『 1/0 』
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯`
}
exports.menuadm = menuadm

//======JOGOS=====\\
const menujogos = (prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto) => { 
return `
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐈𝐍𝐅𝐎*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝙱𝚎𝚖 𝚅𝚒𝚗𝚍𝚘 ${pushname}*
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝚂𝚝𝚊𝚝𝚞𝚜: ${!isBotoff ? 'Online 🟢' : 'Offline 🔴'}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙲𝚊𝚛𝚐𝚘: ${Cargo}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚘𝚗𝚘: ${donoName}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙷𝚘𝚛𝚊: ${hora}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚊𝚝𝚊: ${data}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝚅𝚒𝚙: ${vipTexto}*
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯
${readmore}
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐁𝐑𝐈𝐍𝐊𝐒*_ ━☆⭒
┃ ⟡─ 𝙍𝘼𝙉𝙆𝙎 ─⟡
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankengracado
┃┝.ᨘ۫.ꪶ${emoji} ۪→ ranktimido
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankforte
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankamado
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankprogramador
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankinvejoso
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankdiva
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankchato
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankclt
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankgay
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankpau
┃┝.ᨘ۫.ꪶ${emoji} ۪→ ranksafado
┃┝.ᨘ۫.ꪶ${emoji} ۪→ ranklouco
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankbeta
┃┝.ᨘ۫.ꪶ${emoji} ۪→ ranksigma
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankotaku
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankgostosa
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankgostoso
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankfalido
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankcasal
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankbct
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankcorno
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankgado
┃┝.ᨘ۫.ꪶ${emoji} ۪→ ranknazista
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankbaiano
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankbaiana
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankcarioca
┃┝.ᨘ۫.ꪶ${emoji} ۪→ ranklouca
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankputa
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankmacaca
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankmacaco
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rankdesempregado
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯
${readmore}
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┃ ⟡─ 𝙄𝙉𝙏𝙀𝙍𝘼ÇÕ𝙀𝙎 / 𝙈𝘼𝙍𝘾𝘼ÇÃ𝙊 ─⟡
┃┝.ᨘ۫.ꪶ${emoji} ۪→ chance『 Aleatorio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ morte『 Resultado 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ death『 Resultado 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ comer『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ capinarlote『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ pgpeito『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ pgpau『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ pgbunda『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ morder『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ sentar『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ tirarft『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ boquete『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ cagar『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ cu『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ abraco『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ louca『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ lavarlouca『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ carinho『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ carioca『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ louco『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ safada『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ safado『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ macaco『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ macaca『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ puta『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ matar『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ mata『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ leitada『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ beijo『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ tapa『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ nazista『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ corno『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ vesgo『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ bebado『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gay『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ lindo『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ feio『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ lesbico『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ lesbica『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gostosa『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gostoso『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ podre『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ atraente『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ fiel『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gado『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ suruba『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gozar『 Marcar/@ 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ roubar『 Marcar/@ 』
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯`
}
exports.menujogos = menujogos


const menudownloads = (prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto) => { 
return `
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐈𝐍𝐅𝐎*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝙱𝚎𝚖 𝚅𝚒𝚗𝚍𝚘 ${pushname}*
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝚂𝚝𝚊𝚝𝚞𝚜: ${!isBotoff ? 'Online 🟢' : 'Offline 🔴'}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙲𝚊𝚛𝚐𝚘: ${Cargo}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚘𝚗𝚘: ${donoName}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙷𝚘𝚛𝚊: ${hora}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚊𝚝𝚊: ${data}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝚅𝚒𝚙: ${vipTexto}*
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯
${readmore}
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ play『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ play2『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ playmix『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ playdoc『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ ytaudio5 『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ spotify 『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ playvid『 Link Url 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ tiktok『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ tiktok2『 Link 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ tiktokdl『 Link 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ instagram『 Link 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ pinterest『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ pinterest2『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ pinvid『 Link 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ gerarlink『 Foto/Video 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rvisu『 Revelar Visu 』
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯`}
exports.menudownloads = menudownloads


const menufig = (prefix, botName, donoName, Cargo, hora, data, dispositivo, sender, pushname, from, isBotoff, emoji, vipTexto) => { 
return `
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐊𝐔𝐑𝐎𝐌𝐈 𝐈𝐍𝐅𝐎*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝙱𝚎𝚖 𝚅𝚒𝚗𝚍𝚘 ${pushname}*
┃┝.ᨘ۫.ꪶ${emoji} ۪→ *𝚂𝚝𝚊𝚝𝚞𝚜: ${!isBotoff ? 'Online 🟢' : 'Offline 🔴'}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙲𝚊𝚛𝚐𝚘: ${Cargo}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚘𝚗𝚘: ${donoName}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙷𝚘𝚛𝚊: ${hora}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝙳𝚊𝚝𝚊: ${data}*
┃┝.ᨘ۫.ꪶ${emoji}۪→ *𝚅𝚒𝚙: ${vipTexto}*
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯
${readmore}
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐅𝐈𝐆𝐔𝐑𝐈𝐍𝐇𝐀𝐒 𝐌𝐄𝐍𝐔*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ brat『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ brat-a『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ brat-vid『 Nome 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ s『 Marcar/Mídia 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ rename『 Texto/Sticker 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ toimg『 Sticker 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ togif『 Sticker 』
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯
${readmore}
╭━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╮
┝⊰⭒☆━ _*𝐀𝐋𝐓𝐄𝐑𝐀𝐃𝐎𝐑𝐄𝐒*_ ━☆⭒
┃┝.ᨘ۫.ꪶ${emoji} ۪→ hd『 Marcar Foto 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ hd2『 Marcar Videk 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ glowup『 Marcar Foto 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ reversevideo『 Vídeo 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ slowmotion『 Vídeo 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ videospeed『 Vídeo 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ videoslow『 Vídeo 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ tomp3『 Vídeo 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ discord『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ viral『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ phonk『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ slowed『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ speedreverb『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ spedup『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ speed『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ robot『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ toque『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ clearvoz『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ grave『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ bass『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ 8d『 Áudio 』
┃┝.ᨘ۫.ꪶ${emoji} ۪→ audiomax『 Áudio 』
╰━･｡❀｡･ﾟ✧ﾟ･｡✦｡･ﾟ✧ﾟ･｡❀｡･━╯
`
}

exports.menufig = menufig


// ATUALIZAÇÕES AUTOMÁTICAS
const file = require.resolve(__filename);
fs.watchFile(file, () => {
fs.unwatchFile(file);
console.log(`Atualizando os menus....`);
delete require.cache[file];
require(file);
});

/*
PEDROZZ MODS FEZ ESSA BUDEGA AQUI, SE FOR REPOSTA PELO MENOS DEIXA UNS CRÉDITOS AI PARA YO QUE NOIS AGRADECE 😁👍
*/