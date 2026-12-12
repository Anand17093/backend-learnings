import os from 'node:os';

function getSystemInfo() {
  return {
    platform: os.platform(),
    architecture: os.arch(),
    hostname: os.hostname(),
  };
}

console.log(getSystemInfo());
