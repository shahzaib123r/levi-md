require('dotenv').config();

module.exports = {
  command: 'info',
  async run(ctx) {
    const { sock, m, from } = ctx;

    await sock.sendMessage(from, {
      image: { url: './assets/info_card.jpg' }, // apni assets folder me rakho
      caption: `
╭───〔 *ℹ️ BOT INFORMATION* 〕───╮

🤖 *Bot Name:* LEVI-MD  
👑 *Owner:* Malik & Shazaib  

📌 *Available Info Commands:*  
   ▸ .owner   → Show owner details  
   ▸ .runtime → Check bot uptime  
   ▸ .ping    → Check latency  

────────────────────────
⚡ Powered by *LEVI-MD*  
╰───────────────────────╯
      `.trim()
    }, { quoted: m });
  }
};
