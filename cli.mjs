#!/usr/bin/env node
import { latestInstaller, downloadInstaller } from './release.mjs';

const args = process.argv.slice(2);
try {
  if (!args.length || (args.length === 1 && args[0] === '--url')) {
    const file = await latestInstaller();
    console.log(file.url);
  } else if (args.length === 1 && args[0] === '--download') {
    console.log('Verified SHA-256 and saved', await downloadInstaller());
    console.log('Review signing and installation guidance at https://bookbag.ai/download');
  } else {
    console.log('bookbag-chat [--url | --download | --help]\nPrint the latest matching installer URL or save the verified installer in the current directory. The installer never runs automatically.');
    if (args.length !== 1 || !['--help','-h'].includes(args[0])) process.exitCode = 2;
  }
} catch (error) {
  console.error(error.code === 'EEXIST' ? 'Installer already exists. Choose another directory.' : error.message);
  process.exitCode = 1;
}
