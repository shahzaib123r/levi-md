require('dotenv').config();
const ytdl = require('ytdl-core');

module.exports = {
  command: 'video',
  async run(ctx) {
    const { sock, m, from, args } = ctx;

    if (!args || args.length === 0) {
      return await sock.sendMessage(from, { text: `❌ Usage: .video <YouTube link>` }, { quoted: m });
    }

    const link = args[0];
    try {
      if (ytdl.validateURL(link)) {
        const info = await ytdl.getInfo(link);
        const title = info.videoDetails.title;

        await sock.sendMessage(from, {
          video: { url: link },
          caption: `🎬 *${title}*\n\n> © ${process.env.BOT_NAME}\n> By ${process.env.OWNER_NAME}`
        }, { quoted: m });
      } else {
        await sock.sendMessage(from, { text: "⚠️ Only YouTube links supported." }, { quoted: m });
      }
    } catch (e) {
      console.error(e);
      await sock.sendMessage(from, { text: "❌ Failed to download video." }, { quoted: m });
    }
  }
};
