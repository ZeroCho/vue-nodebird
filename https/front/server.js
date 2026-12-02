import('./.output/server/index.mjs').catch(error => {
  console.error(error);
  process.exitCode = 1;
});
