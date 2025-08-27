const os = require('os');
const moment = require('moment-timezone');
require('dotenv').config();

module.exports = {
  command: 'menu',
  async run(ctx) {
    const { sock, m, from } = ctx;
    const uptime = process.uptime();
    const h = Math.floor(uptime / 3600);
    const mnt = Math.floor((uptime % 3600) / 60);
    const s = Math.floor(uptime % 60);
    const used = (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2);
    const total = (os.totalmem() / 1024 / 1024).toFixed(0);

    const now = moment().tz(process.env.TZ || "Asia/Karachi");
    const date = now.format('DD/MM/YY');
    const time = now.format('HH:mm:ss');
    const userName = m.pushName || (m.key.participant || from).split('@')[0];

    const text = `👋 ʜɪ @${userName}

╭─「 BOT'S MENU 」
│👾 Bot: ${process.env.BOT_NAME}
│👤 User: ${userName}
│☎ Owners: ${process.env.OWNER_NAME}
│📅 Date: ${date}
│⏰ Time: ${time}
│⏰ Uptime: ${h}h ${mnt}m ${s}s
│📂 Ram: ${used} / ${total} MB
│✒ Prefix: .
╰──────────●●►

Ξ Download Command List:
• .song <Link/Query>
• .video <Link/Query>
• .fb <Link>
• .tt <Link>
• .ig <Link>
• .apk <Query>
• .gdrive <Link>
• .spotify <Link>

🎀 AI Command List:
• .gpt <Query>
• .gemini <Query>
• .gpt3 <Query>
• .gpt4o <Query>

🎀 Fun Command List:
• .truth
• .dare
• .pickup
• .facts

> ${process.env.BOT_STATUS}
> © ${process.env.BOT_NAME} v1.0.0
> WhatsApp Bot by ${process.env.OWNER_NAME} ッ`;

    await sock.sendMessage(from, {
      image: { url: './assets/levi_banner.jpg' },
      caption: text,
      footer: process.env.FOOTER,
      buttons: [
        { buttonId: 'alive', buttonText: { displayText: '✅ Alive' }, type: 1 },
        { buttonId: 'ping',  buttonText: { displayText: '⚡ Ping' }, type: 1 }
      ],
      headerType: 4,
      mentions: [m.key.participant || from]
    }, { quoted: m });
  }
};
