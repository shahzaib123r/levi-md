require('dotenv').config();

module.exports = {
  command: 'ig',
  async run(ctx) {
    const { sock, m, from, args } = ctx;

    if (!args || args.length === 0) {
      return await sock.sendMessage(from, { text: `❌ Usage: .ig <Instagram post/reel link>` }, { quoted: m });
    }

    const link = args[0];
    await sock.sendMessage(from, { text: `⏳ Downloading Instagram media...\n🔗 ${link}` }, { quoted: m });

    try {
      // Placeholder API
      await sock.sendMessage(from, {
        video: { url: link },
        caption: `📸 Instagram Media\n\n> © ${process.env.BOT_NAME}\n> By ${process.env.OWNER_NAME}`
      }, { quoted: m });
    } catch (e) {
      await sock.sendMessage(from, { text: "❌ Failed to fetch Instagram media." }, { quoted: m });
    }
  }
};
