require('dotenv').config();
const ytdl = require('ytdl-core');

module.exports = {
  command: 'ytv',
  async run(ctx) {
    const { sock, m, from, args } = ctx;
    const url = args?.[0];
    if (!url) return sock.sendMessage(from, { text: '❌ Usage: .ytv <YouTube link>' }, { quoted: m });
    if (!ytdl.validateURL(url)) return sock.sendMessage(from, { text: '❌ Invalid YouTube link.' }, { quoted: m });

    try {
      await sock.sendMessage(from, { text: '⏳ Fetching best quality...' }, { quoted: m });
      const info = await ytdl.getInfo(url);
      // pick a progressive mp4 with audio+video (non-HLS)
      const fmt = ytdl.filterFormats(info.formats, 'audioandvideo')
        .filter(f => f.container === 'mp4' && !f.isHLS)
        .sort((a,b) => (b.height||0) - (a.height||0))[0];

      const title = info.videoDetails.title;
      const send = fmt?.url || url;

      await sock.sendMessage(from, {
        video: { url: send },
        caption: `🎬 *${title}*\n\n© ${process.env.BOT_NAME} · by ${process.env.OWNER_NAME}`
      }, { quoted: m });
    } catch (e) {
      console.error(e);
      await sock.sendMessage(from, { text: '❌ Failed to fetch video.' }, { quoted: m });
    }
  }
};
