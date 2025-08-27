const os = require('os');
const moment = require('moment-timezone');
require('dotenv').config();

module.exports = {
  command: 'alive',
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

    const text = `👋 𝐇𝐈, ${userName} 𝐈❜𝐀𝐌 𝐀𝐋𝐈𝐕𝐄 👾

╭─「 Date Info 」
│📅 Date: ${date}
│⏰ Time: ${time}
╰──────────●●►

╭─「 Status 」
│👤 User: ${userName}
│✒ Prefix: .
│🧬 Version: v1.0.0
│🎈 Platform: ${os.platform()}
│📡 Host: ${os.hostname()}
│📟 Uptime: ${h}h ${mnt}m ${s}s
│📂 Memory: ${used} / ${total} MB
╰──────────●●►

> ${process.env.BOT_STATUS}
> © ${process.env.BOT_NAME} v1.0.0
> WhatsApp Bot by ${process.env.OWNER_NAME} ッ`;

    await sock.sendMessage(from, {
      image: { url: './assets/alive.jpg' },
      caption: text,
      footer: process.env.FOOTER
    }, { quoted: m });
  }
};
