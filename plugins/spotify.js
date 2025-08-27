require('dotenv').config();

module.exports = {
  command: 'spotify',
  async run(ctx) {
    const { sock, m, from, args } = ctx;

    if (!args || args.length === 0) {
      return await sock.sendMessage(from, { text: `❌ Usage: .spotify <Song link>` }, { quoted: m });
    }

    const link = args[0];
    await sock.sendMessage(from, { text: `⏳ Fetching from Spotify...\n🔗 ${link}` }, { quoted: m });

    try {
      // Needs Spotify API / converter
      await sock.sendMessage(from, { text: `⚡ Spotify feature coming soon.` }, { quoted: m });
    } catch (e) {
      await sock.sendMessage(from, { text: "❌ Failed to fetch Spotify track." }, { quoted: m });
    }
  }
};
