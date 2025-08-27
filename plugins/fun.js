module.exports = {
  command: 'fun',
  async run(ctx) {
    const { sock, m, from } = ctx;

    await sock.sendMessage(from, {
      image: { url: './assets/fun_card.jpg' }, // apni assets folder me rakho
      caption: `
╭───〔 *😂 FUN ZONE* 〕───╮

🎉 *Welcome to Fun World!*  
Enjoy random entertainment features to make your chat more exciting.  

📌 *Available Options:*  
   🧪 Truth — Get a random truth question  
   🎯 Dare — Accept a fun challenge  
   💘 Pickup — Cute & funny pickup lines  
   🤯 Facts — Random amazing facts  

────────────────────────
🤖 Bot: *LEVI-MD*  
👑 Owner: *Malik & Shazaib*  
╰───────────────────────╯
      `.trim(),
      buttons: [
        { buttonId: '.truth',   buttonText: { displayText: '🧪 Truth' }, type: 1 },
        { buttonId: '.dare',    buttonText: { displayText: '🎯 Dare' },  type: 1 },
        { buttonId: '.pickup',  buttonText: { displayText: '💘 Pickup' },type: 1 },
        { buttonId: '.facts',   buttonText: { displayText: '🤯 Facts' }, type: 1 },
      ],
      headerType: 4
    }, { quoted: m });
  }
};
