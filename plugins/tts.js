require('dotenv').config();
const gTTS = require('google-tts-api');
const axios = require('axios');

module.exports = {
  command: 'tts',
  async run(ctx) {
    const { sock, m, from, args } = ctx;
    if (!args?.length) return sock.sendMessage(from, { text: '❌ Usage: .tts <text>' }, { quoted: m });

    const text = args.join(' ').slice(0, 200); // limit for free endpoint
    const url = gTTS.getAudioUrl(text, { lang: 'en', slow: false });

    try {
      const res = await axios.get(url, { responseType: 'arraybuffer' });
      await sock.sendMessage(from, {
        audio: Buffer.from(res.data),
        mimetype: 'audio/mpeg',
        ptt: false,
        fileName: 'tts.mp3'
      }, { quoted: m });
    } catch (e) {
      await sock.sendMessage(from, { text: '❌ TTS failed.' }, { quoted: m });
    }
  }
};
