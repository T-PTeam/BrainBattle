module.exports = {
  apps: [
    {
      name: 'brainbattle-api',
      cwd: '/opt/brainbattle/backend',
      script: 'dist/index.js',
      instances: 1,
      autorestart: true,
      max_memory_restart: '256M',
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
