require('dotenv').config();

module.exports = {
  command: 'gdrive',
  async run(ctx) {
    const { sock, m, from, args } = ctx;

    if (!args || args.length === 0) {
      return await sock.sendMessage(from, { text: `❌ Usage: .gdrive <Google Drive link>` }, { quoted: m });
    }

    const link = args[0];
    await sock.sendMessage(from, { text: `⏳ Fetching file from Google Drive...\n🔗 ${link}` }, { quoted: m });

    try {
      await sock.sendMessage(from, {
        document: { url: link },
        mimetype: 'application/pdf',
        fileName: "file.pdf",
        caption: `📂 Google Drive File\n\n> © ${process.env.BOT_NAME}\n> By ${process.env.OWNER_NAME}`
      }, { quoted: m });
    } catch (e) {
      await sock.sendMessage(from, { text: "❌ Failed to fetch GDrive file." }, { quoted: m });
    }
  }
};
