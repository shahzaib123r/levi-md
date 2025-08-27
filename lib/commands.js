const fs = require('fs');
const path = require('path');

function loadPlugins(sock) {
  sock.plugins = new Map();
  const pluginsPath = path.join(__dirname, '../plugins');
  const files = fs.readdirSync(pluginsPath).filter(f => f.endsWith('.js'));

  for (const file of files) {
    const plugin = require(path.join(pluginsPath, file));
    if (plugin.command) {
      sock.plugins.set(plugin.command, plugin);
      console.log(`✅ Loaded plugin: ${plugin.command}`);
    }
  }
}

function parseCommand(text, prefix) {
  if (!text.startsWith(prefix)) return null;
  const [cmd, ...args] = text.slice(prefix.length).trim().split(/\s+/);
  return { cmd, args };
}

module.exports = { loadPlugins, parseCommand };
