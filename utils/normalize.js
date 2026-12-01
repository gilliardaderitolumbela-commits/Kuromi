
const normalizeMention = (mention) => {
  if (!mention) return null;
  return String(mention)
    .replace(/@s\.whatsapp\.net|@lid|@g\.us/g, '')
    .replace(/^menc_\w+?_/, '')
    .replace(/^@/, '')
    .trim();
};

const getNumberFromMention = (mention) => normalizeMention(mention);

const normalizeMentions = (mentions) => {
  if (!mentions) return [];
  const list = Array.isArray(mentions) ? mentions : [mentions];
  return list.map(normalizeMention).filter(Boolean);
};

module.exports = {
  normalizeMention,
  getNumberFromMention,
  normalizeMentions
};
