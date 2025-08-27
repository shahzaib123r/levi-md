module.exports = {
  command: 'hello',
  async run(ctx) {
    const { sock, m, from } = ctx;

    await sock.sendMessage(from, {
      image: { url: './assets/hello_card.jpg' }, // apni assets folder me rakho
      caption: `
╭───〔 *👋 WELCOME MESSAGE* 〕───╮

✨ *Hello there!*  
This is *LEVI_MD*, your smart assistant bot.  
I am here to make your chat fun, fast, and easy. 🚀  

📌 *Quick Options:*  
   🌟 Menu — Explore all bot features  
   ✅ Alive — Check if bot is running properly  

────────────────────────
🤖 Bot: *LEVI_MD*  
👑 Owner: *MALIK & SHAZAIB*  
╰───────────────────────╯
      `.trim(),
      buttons: [
        { buttonId: '.menu',  buttonText: { displayText: '🌟 Menu' },  type: 1 },
        { buttonId: '.alive', buttonText: { displayText: '✅ Alive' }, type: 1 }
      ],
      headerType: 4
    }, { quoted: m });
  }
};
