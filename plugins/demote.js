module.exports = {
  name: "demote",
  alias: ["dmt"],
  desc: "Demote mentioned user from admin",
  run: async (ctx) => {
    const { sock, from, isGroup, m } = ctx;

    if (!isGroup) return ctx.reply("❌ This command only works in *groups*.");

    const mentions = m?.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
    if (!mentions.length) return ctx.reply("⚠️ Please *mention* a user to demote.");

    try {
      await sock.groupParticipantsUpdate(from, mentions, "demote");
      await ctx.reply(`✅ Successfully *demoted* @${mentions[0].split("@")[0]} from admin.`, {
        mentions
      });
    } catch (err) {
      console.error("Demote Error:", err);
      await ctx.reply("❌ Failed to demote user. Maybe I am not an *admin*.");
    }
  }
};
