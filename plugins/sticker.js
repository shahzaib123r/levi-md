require('dotenv').config();

module.exports = {
  command: 'sticker',
  async run(ctx) {
    const { sock, m, from } = ctx;
    const msg = m.message?.imageMessage || m.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage;

    if (!msg) return sock.sendMessage(from, { text: '❌ Reply to an *image* with .sticker' }, { quoted: m });

    try {
      const stream = await sock.downloadMediaMessage(
        { message: { imageMessage: msg } },
        'buffer'
      );

      await sock.sendMessage(from, { sticker: stream }, { quoted: m });
    } catch (e) {
      await sock.sendMessage(from, { text: '❌ Failed to make sticker.' }, { quoted: m });
    }
  }
};
