module.exports = {
    presets: [
        ['@babel/preset-env', { targets: { node: 'current' } }],
        ['@babel/preset-react', { runtime: 'automatic' }], // 'automatic' дозволяє не писати import React у кожному файлі
    ],
};