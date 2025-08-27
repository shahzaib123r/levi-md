require('dotenv').config();

module.exports = {
  command: 'fb',
  async run(ctx) {
    const { sock, m, from, args } = ctx;
    if (!args?.length) return sock.sendMessage(from, { text: '❌ Usage: .fb <facebook video link>' }, { quoted: m });

    const link = args[0];
    await sock.sendMessage(from, { text: `⏳ Downloading Facebook video...\n🔗 ${link}` }, { quoted: m });

    try {
      // TODO: Integrate a real FB downloader API here and replace below payload
      await sock.sendMessage(from, {
        video: { url: link },
        caption: `📘 Facebook Video\n\n© ${process.env.BOT_NAME} · by ${process.env.OWNER_NAME}`
      }, { quoted: m });
    } catch (e) {
      await sock.sendMessage(from, { text: '❌ Failed to fetch Facebook video.' }, { quoted: m });
    }
  }
};
