require('dotenv').config();
const os = require('os');

module.exports = {
  command: 'runtime',
  async run(ctx) {
    const { sock, m, from } = ctx;
    const sec = Math.floor(process.uptime());
    const h = Math.floor(sec/3600), mnt = Math.floor((sec%3600)/60), s = sec%60;
    const used = (process.memoryUsage().heapUsed/1024/1024).toFixed(1);
    const total = (os.totalmem()/1024/1024).toFixed(0);

    const text = `⏱️ Uptime: ${h}h ${mnt}m ${s}s
💾 Memory: ${used}/${total} MB
🤖 ${process.env.BOT_STATUS}`;
    await sock.sendMessage(from, { text }, { quoted: m });
  }
};
