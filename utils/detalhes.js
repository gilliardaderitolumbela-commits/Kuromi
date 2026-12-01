//BOT FEITO PELO LCN

const now = new Date();

const fmtDate = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Bahia',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
}).format(now);

const fmtTime = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Bahia',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false
}).format(now);

const diaSemana = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Bahia',
  weekday: 'long'
}).format(now);

const TIMESTAMP_MS = now.getTime();

const ISO_LOCAL = new Date(
  now.getTime() - (now.getTimezoneOffset() * 60000)
).toISOString().replace('T', ' ').split('.')[0];

function extractPushname({ info = {}, msg = {}, contact = {}, sender = '' } = {}) {
  const fromMsgPush = info?.pushName || msg?.pushName || info?.notify || null;
  const fromContact = contact?.pushname || contact?.name || contact?.notify || contact?.vname || null;
  const senderNumber = String(sender || info?.sender || info?.from || info?.participant || '')
    .split('@')[0] || null;
  return fromMsgPush || fromContact || senderNumber || 'desconhecido';
}

module.exports = {
  fmtDate,
  fmtTime,
  diaSemana,
  TIMESTAMP_MS,
  ISO_LOCAL,
  extractPushname
};
