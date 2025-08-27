const ytsr = require('ytsr');

module.exports = {
  name: "ytsearch",
  alias: ["yts"],
  desc: "Search YouTube: .ytsearch <query>",
  run: async (ctx, args) => {
    try {
      const query = args.join(' ');
      if (!query) return ctx.reply("Usage: .ytsearch <query>");
      const r = await ytsr(query, { limit: 5 });
      const items = (r?.items || []).filter(i => i.type === 'video').slice(0,5);
      if (!items.length) return ctx.reply("No results found.");
      const lines = items.map((v, i) => `${i+1}. ${v.title}\n   ${v.url}`);
      await ctx.reply(`🔎 Results for: *${query}*\n\n${lines.join('\n')}`);
    } catch (e) {
      await ctx.reply("❌ Search failed.");
    }
  }
};
