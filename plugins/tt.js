require('dotenv').config();

module.exports = {
  command: 'tt',
  async run(ctx) {
    const { sock, m, from, args } = ctx;

    if (!args || args.length === 0) {
      return await sock.sendMessage(from, { text: `❌ Usage: .tt <TikTok link>` }, { quoted: m });
    }

    const link = args[0];
    await sock.sendMessage(from, { text: `⏳ Fetching TikTok video...\n🔗 ${link}` }, { quoted: m });

    try {
      // NOTE: API required for no-watermark download
      await sock.sendMessage(from, {
        video: { url: link },
        caption: `🎵 TikTok Video\n\n> © ${process.env.BOT_NAME}\n> By ${process.env.OWNER_NAME}`
      }, { quoted: m });
    } catch (e) {
      await sock.sendMessage(from, { text: "❌ Failed to fetch TikTok video." }, { quoted: m });
    }
  }
};
