require('dotenv').config();

module.exports = {
  command: 'react',
  async run(ctx) {
    const { sock, m, from } = ctx;

    await sock.sendMessage(from, {
      image: { url: './assets/react_card.jpg' }, // apni assets folder me rakho
      caption: `
╭───〔 *💬 REACTION FEATURE* 〕───╮

✨ *React to Any Message with Emojis!*  
Reply to any message and use this command.  

📌 *Examples:*  
   ➤ *.react 👍*  
   ➤ *.react 😂*  
   ➤ *.react 🔥*  
   ➤ *.react 😍*  
   ➤ *.react 💯*  
   ➤ *.react 🤯*  

────────────────────────
🤖 Bot: *${process.env.BOT_NAME}*  
👑 Owner: *${process.env.OWNER_NAME}*  
╰───────────────────────╯
      `.trim(),
      buttons: [
        { buttonId: '.react 👍', buttonText: { displayText: '👍 Like' }, type: 1 },
        { buttonId: '.react 😂', buttonText: { displayText: '😂 Funny' }, type: 1 },
        { buttonId: '.react ❤️', buttonText: { displayText: '❤️ Love' }, type: 1 },
        { buttonId: '.react 🔥', buttonText: { displayText: '🔥 Fire' }, type: 1 },
        { buttonId: '.react 😍', buttonText: { displayText: '😍 Wow' }, type: 1 },
        { buttonId: '.react 💯', buttonText: { displayText: '💯 Perfect' }, type: 1 },
        { buttonId: '.react ✨', buttonText: { displayText: '✨ Magic' }, type: 1 },
        { buttonId: '.react 🤯', buttonText: { displayText: '🤯 Mind Blown' }, type: 1 },
        { buttonId: '.react 🥶', buttonText: { displayText: '🥶 Cold' }, type: 1 },
        { buttonId: '.react 🥳', buttonText: { displayText: '🥳 Party' }, type: 1 }
      ],
      headerType: 4
    }, { quoted: m });
  }
};
