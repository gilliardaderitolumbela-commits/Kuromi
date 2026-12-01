/* whatsapp-mention-utils.js
 * Versão corrigida e robusta das funções de menção / validação de membros.
 * - Corrige erros de sintaxe (faltavam operadores)
 * - Normaliza IDs (strings com @, números, phoneNumber etc)
 * - Todas as funções recebem `groupMembers` como parâmetro (mais seguro)
 * - `mencionarIMG` é assíncrona e recebe o client que envia a mensagem
 */

/**
 * Gera possíveis JIDs a partir de um número ou id (aceita número cru ou id com @)
 * @param {string|number} idOuNumero
 * @returns {string[]} lista de possíveis ids
 */
function gerarPossiveisIds(idOuNumero) {
  if (!idOuNumero) return [];
  const str = String(idOuNumero).trim();
  const ids = new Set();

  // se já vier com @, adiciona tal qual
  if (str.includes('@')) ids.add(str);

  // extrai dígitos e monta os formatos comuns
  const digits = str.replace(/[^0-9]/g, '');
  if (digits) {
    ids.add(`${digits}@s.whatsapp.net`);
    ids.add(`${digits}@lid`);
    ids.add(digits); // às vezes queremos verificar só o número
  }

  return Array.from(ids);
}

/**
 * Constrói uma lista de IDs candidatas a partir do objeto participante
 * @param {object|string} m
 * @returns {string[]} lista de ids relacionados ao membro
 */
function construirCandidateIdsParaMembro(m) {
  const ids = new Set();
  if (!m) return [];

  if (typeof m === 'string') {
    ids.add(m);
    const digits = m.replace(/[^0-9]/g, '');
    if (digits) {
      ids.add(`${digits}@s.whatsapp.net`);
      ids.add(`${digits}@lid`);
    }
    return Array.from(ids);
  }

  // campos comuns em diferentes libs/versões
  ['id', 'jid', 'lid', 'phoneNumber', 'phone', 'user'].forEach(key => {
    if (m[key]) {
      ids.add(String(m[key]));
      const digits = String(m[key]).replace(/[^0-9]/g, '');
      if (digits) {
        ids.add(`${digits}@s.whatsapp.net`);
        ids.add(`${digits}@lid`);
      }
    }
  });

  // às vezes o participant guarda apenas a propriedade 'jid' dentro de um sub-objeto
  if (m.contact && m.contact.id) ids.add(String(m.contact.id));

  return Array.from(ids);
}

/**
 * Procura um membro válido no array groupMembers a partir de um id ou número
 * @param {string|number} idOuNumero
 * @param {Array} groupMembers
 * @returns {string|null} id (jid) do membro encontrado ou null
 */
function obterMembroValido(idOuNumero, groupMembers = []) {
  if (!idOuNumero) return null;
  if (!Array.isArray(groupMembers)) return null;

  const possiveisIds = gerarPossiveisIds(idOuNumero);
  if (possiveisIds.length === 0) return null;

  const membro = groupMembers.find(m => {
    const candidateIds = construirCandidateIdsParaMembro(m);
    return possiveisIds.some(pid => candidateIds.includes(pid));
  });

  if (!membro) return null;
  if (typeof membro === 'string') return membro;

  return membro.id || membro.jid || membro.lid || (membro.phoneNumber ? `${String(membro.phoneNumber).replace(/[^0-9]/g, '')}@s.whatsapp.net` : null) || null;
}

/**
 * Envia imagem com mentions embutidas ao detectar tokens @numero no texto
 * @param {object} client - cliente (ex: suc, laura, client)
 * @param {string} from
 * @param {string} texto
 * @param {string} url
 * @param {object} quotedMsg - mensagem para quotar
 * @param {Array} groupMembers
 */
async function mencionarIMG(client, from, texto = '', url, quotedMsg = null, groupMembers = []) {
  const memberr = [];
  if (!texto) texto = '';

  const palavras = texto.split(/\s+/);
  for (const palavra of palavras) {
    if (!palavra) continue;
    if (palavra.includes('@')) {
      const poss = gerarPossiveisIds(palavra.replace('@', ''));
      const encontrado = groupMembers.find(m => {
        const cand = construirCandidateIdsParaMembro(m);
        return poss.some(pid => cand.includes(pid));
      });
      if (encontrado) {
        const id = (typeof encontrado === 'string') ? encontrado : (encontrado.id || encontrado.jid || (encontrado.phoneNumber ? `${String(encontrado.phoneNumber).replace(/[^0-9]/g, '')}@s.whatsapp.net` : encontrado.lid));
        if (id) memberr.push(id);
      }
    }
  }

  const mentions = [...new Set(memberr)].filter(Boolean);
  await client.sendMessage(from, { image: { url }, caption: texto.trim(), mentions }, { quoted: quotedMsg });
}

/**
 * Verifica se um número/id existe no grupo (retorna boolean)
 * @param {string} nun
 * @param {Array} groupMembers
 * @returns {Promise<boolean>}
 */
async function mencaoLid(nun, groupMembers = []) {
  if (!nun) return false;
  const possiveisIds = gerarPossiveisIds(nun);
  if (!Array.isArray(groupMembers)) return false;
  return groupMembers.some(m => {
    const cand = construirCandidateIdsParaMembro(m);
    return possiveisIds.some(pid => cand.includes(pid));
  });
}

/**
 * Marca todo mundo do grupo (exemplo utilitário)
 * @param {object} client
 * @param {string} from
 * @param {object} quotedMsg
 * @param {Array} groupMembers
 */
async function tagAll(client, from, quotedMsg = null, groupMembers = []) {
  if (!Array.isArray(groupMembers) || groupMembers.length === 0) throw new Error('groupMembers vazio');

  const allIds = groupMembers.map(m => {
    if (!m) return null;
    if (typeof m === 'string') return m;
    if (m.id) return m.id;
    if (m.jid) return m.jid;
    if (m.lid) return m.lid;
    if (m.phoneNumber) return `${String(m.phoneNumber).replace(/[^0-9]/g, '')}@s.whatsapp.net`;
    return null;
  }).filter(Boolean);

  const mentions = [...new Set(allIds)];
  const texto = `🚨 BIMO CHAMANDO MEOW 🚨\n\n${mentions.map(id => `@${id.split('@')[0]}`).join(' ')}`;
  await client.sendMessage(from, { text: texto, mentions }, { quoted: quotedMsg });
}

module.exports = { gerarPossiveisIds, obterMembroValido, mencionarIMG, mencaoLid, tagAll };
