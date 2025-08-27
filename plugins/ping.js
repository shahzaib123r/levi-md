require('dotenv').config();

module.exports = {
  command: 'ping',
  async run(ctx) {
    const { sock, m, from } = ctx;
    const start = Date.now();

    // Pehla reply (loading effect)
    await sock.sendMessage(from, { text: "⏳ Testing ping..." }, { quoted: m });

    const end = Date.now();
    const ping = end - start;

    // Final reply
    await sock.sendMessage(from, { 
      text: `🚀 PONG: ${ping}ms

> ${process.env.BOT_STATUS}
> © ${process.env.BOT_NAME}
> By ${process.env.OWNER_NAME}` 
    }, { quoted: m });
  }
};
