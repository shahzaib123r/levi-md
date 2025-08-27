require('dotenv').config();

module.exports = {
  command: 'demote',
  async run(ctx) {
    const { sock, m, from, args, sender } = ctx;
    if (!from.endsWith('@g.us'))
      return sock.sendMessage(from, { text: '❌ Group only.' }, { quoted: m });

    const meta = await sock.groupMetadata(from);
    const me = (await sock.user.id) || sock.user.id;
    const botJid = me.endsWith('@s.whatsapp.net')
      ? me
      : `${me.split(':')[0]}@s.whatsapp.net`;

    const isBotAdmin = meta.participants.find(p => p.id === botJid)?.admin;
    const isUserAdmin = meta.participants.find(p => p.id === sender)?.admin;

    if (!isBotAdmin)
      return sock.sendMessage(from, { text: '❌ I need to be admin.' }, { quoted: m });
    if (!isUserAdmin)
      return sock.sendMessage(from, { text: '❌ Admin only command.' }, { quoted: m });

    let target =
      args[0] || m.message?.extendedTextMessage?.contextInfo?.participant;
    if (!target)
      return sock.sendMessage(from, { text: '❌ Reply/tag user or provide number.' }, { quoted: m });
    if (!target.endsWith('@s.whatsapp.net'))
      target = target.replace(/[^0-9]/g, '') + '@s.whatsapp.net';

    try {
      await sock.groupParticipantsUpdate(from, [target], 'demote');
      await sock.sendMessage(
        from,
        { text: `✅ Demoted @${target.split('@')[0]} from admin`, mentions: [target] },
        { quoted: m }
      );
    } catch (e) {
      await sock.sendMessage(from, { text: '❌ Failed to demote.' }, { quoted: m });
    }
  }
};
