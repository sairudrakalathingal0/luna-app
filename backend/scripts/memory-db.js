// Starts a temporary MongoDB for the demo and the tests. The first run
// downloads MongoDB (about 500 MB on Windows) and caches it for later runs.
const { MongoMemoryServer } = require('mongodb-memory-server');

// 32-bit Node on 64-bit Windows reports "ia32", but the 64-bit server runs fine.
const on64BitWindows =
  process.platform === 'win32' && process.arch === 'ia32' && process.env.PROCESSOR_ARCHITEW6432 === 'AMD64';

module.exports = {
  startMemoryDb: () => MongoMemoryServer.create(on64BitWindows ? { binary: { arch: 'x64' } } : {}),
};
