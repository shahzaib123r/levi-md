require('dotenv').config();

module.exports = {
  command: 'apk',
  async run(ctx) {
    const { sock, m, from } = ctx;

    const templateMessage = {
      image: { url: './assets/apk_card.jpg' }, // apni image
      caption: `📲 *Official Levi-MD Channels*\n\nStay connected with the latest updates, tutorials, and releases!`,
      footer: "👇 Tap a button below",
      templateButtons: [
        {
          index: 1,
          urlButton: {
            displayText: "▶️ YouTube Channel",
            url: "https://youtube.com/@levi-md?si=UwK5cNaZGIXdy9g3"
          }
        },
        {
          index: 2,
          urlButton: {
            displayText: "💬 WhatsApp Channel",
            url: "https://whatsapp.com/channel/0029VbB9uz4EKyZMxYjAq82F"
          }
        },
        {
          index: 3,
          quickReplyButton: {
            displayText: "🌟 Main Menu",
            id: "menu"
          }
        }
      ]
    };

    await sock.sendMessage(from, templateMessage, { quoted: m });
  }
};
