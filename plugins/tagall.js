require('dotenv').config();

module.exports = {
  command: 'tagall',
  async run(ctx) {
    const { sock, m, from, args } = ctx;

    if (!from.endsWith('@g.us')) return sock.sendMessage(from, { text: '❌ Group only.' }, { quoted: m });

    const meta = await sock.groupMetadata(from);
    const members = meta.participants;
    const mentions = members.map(p => p.id);

    const msg = args?.length ? args.join(' ') : 'Everyone!';
    const lines = members.map((p,i)=> `${i+1}. @${p.id.split('@')[0]}`).join('\n');

    await sock.sendMessage(from, { text: `📣 *TAGALL*\n\n${msg}\n\n${lines}`, mentions }, { quoted: m });
  }
};
