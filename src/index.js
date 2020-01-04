#!/usr/bin/env node

const args = require("yargs").argv;
const state = require("./GlobalState");
const cli = require("./cli");

const main = async () => {
  if (!args.fresh) await state.loadState();
  cli(process.argv[2]);
};

main();
