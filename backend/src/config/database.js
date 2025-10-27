const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

console.log('🔍 ENV CHECK:');
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_PORT:', process.env.DB_PORT);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASS:', JSON.stringify(process.env.DB_PASS));
console.log('DB_NAME:', process.env.DB_NAME);


module.exports = {
  dialect: 'postgres',
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  define: {
    timestamps: true,
    underscored: true,
    underscoredAll: true
  }
};
