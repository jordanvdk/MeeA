module.exports = {
  apps: [{
    name: 'meea-bot',
    script: 'bot.js',
    cwd: __dirname,
    restart_delay: 30000,
    max_restarts: 3,
    min_uptime: 10000,
  }],
};
