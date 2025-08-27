module.exports = {
  command: 'owner',
  async run(ctx) {
    const { sock, m, from } = ctx;

    // Fixed Owner Details
    const ownerName = "MALIK & SHAZAIB";
    const ownerNumber = "923001234567"; // apna real WhatsApp number yahan dalna (country code ke sath)

    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${ownerName}`,
      `ORG:LEVI_MD Bot`,
      `TEL;type=CELL;type=VOICE;waid=${ownerNumber}:${ownerNumber}`,
      'END:VCARD'
    ].join('\n');

    await sock.sendMessage(from, {
      contacts: {
        displayName: ownerName,
        contacts: [{ vcard }]
      }
    }, { quoted: m });

    // Extra info message
    await sock.sendMessage(from, {
      text: `
👑 *Owner Information*

🤖 Bot: *LEVI_MD*  
👑 Owner: *${ownerName}*  
📞 Contact: wa.me/${ownerNumber}
      `.trim()
    }, { quoted: m });
  }
};
