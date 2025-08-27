const ytdl = require('ytdl-core');
const ffmpegPath = require('ffmpeg-static');
const ffmpeg = require('fluent-ffmpeg');
if (ffmpegPath) ffmpeg.setFfmpegPath(ffmpegPath);
const fs = require('fs');
const os = require('os');
const path = require('path');

module.exports = {
  name: "yta",
  alias: [],
  desc: "YouTube Audio: .yta <url>",
  run: async (ctx, args) => {
    try {
      const url = args[0];
      if (!url || !ytdl.validateURL(url)) return ctx.reply("Usage: .yta <valid YouTube URL>");
      const info = await ytdl.getInfo(url);
      const title = info.videoDetails.title.replace(/[\\/:*?"<>|]/g, '_').slice(0,60);
      const tmp = path.join(os.tmpdir(), `${title}.mp3`);
      await ctx.reply("⬇️ Downloading audio...");
      await new Promise((resolve, reject) => {
        const stream = ytdl(url, { quality: 'highestaudio' });
        ffmpeg(stream).audioBitrate(128).save(tmp).on('end', resolve).on('error', reject);
      });
      const stat = fs.statSync(tmp);
      if (stat.size > 45 * 1024 * 1024) {
        await ctx.reply("⚠️ File too large to send.");
      } else {
        await ctx.sock.sendMessage(ctx.from, { audio: { url: tmp }, mimetype: 'audio/mpeg', fileName: `${title}.mp3` }, { quoted: ctx.m });
      }
      fs.unlink(tmp, () => {});
    } catch (e) { await ctx.reply("❌ YTA failed."); }
  }
};
