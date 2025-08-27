require('dotenv').config();

module.exports = {
  command: 'hidetag',
  async run(ctx) {
    const { sock, m, from, args, sender } = ctx;

    if (!from.endsWith('@g.us')) return sock.sendMessage(from, { text: '❌ Group only.' }, { quoted: m });

    const meta = await sock.groupMetadata(from);
    const participants = meta.participants.map(p => p.id);
    const text = args?.length ? args.join(' ') : (m.message?.extendedTextMessage?.text || ' ');

    await sock.sendMessage(from, { text, mentions: participants }, { quoted: m });
  }
};
