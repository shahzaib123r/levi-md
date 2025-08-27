require('dotenv').config();
const ytdl = require('ytdl-core');

module.exports = {
  command: 'song',
  async run(ctx) {
    const { sock, m, from, args } = ctx;

    if (!args || args.length === 0) {
      return await sock.sendMessage(from, { text: `❌ Usage: .song <YouTube link>` }, { quoted: m });
    }

    const query = args.join(" ");
    await sock.sendMessage(from, { text: `⏳ Downloading song for: *${query}*` }, { quoted: m });

    try {
      if (ytdl.validateURL(query)) {
        const info = await ytdl.getInfo(query);
        const title = info.videoDetails.title;

        await sock.sendMessage(from, {
          audio: { url: query },
          mimetype: 'audio/mp4',
          fileName: `${title}.mp3`,
          caption: `🎵 *${title}*\n\n> © ${process.env.BOT_NAME}\n> By ${process.env.OWNER_NAME}`
        }, { quoted: m });
      } else {
        await sock.sendMessage(from, { text: "⚠️ Only YouTube links supported." }, { quoted: m });
      }
    } catch (e) {
      console.error(e);
      await sock.sendMessage(from, { text: "❌ Failed to download song." }, { quoted: m });
    }
  }
};
