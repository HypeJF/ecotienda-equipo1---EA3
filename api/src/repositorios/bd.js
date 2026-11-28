const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const dbPath = path.join(__dirname, '..', '..', 'datos', 'tienda.db');
const db = new DatabaseSync(dbPath);

module.exports = db;