let logs = [];

function timestamp() {
  return new Date().toISOString();
}

function log(message) {
  const line = `[${timestamp()}] ${message}`;
  logs.push(line);
  console.log(line);
}

function getLogs() {
  return logs;
}

function clear() {
  logs = [];
}

module.exports = { log, getLogs, clear };
