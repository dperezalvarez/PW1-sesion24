const dotenv = require('dotenv');
const app = require('./src/app');
const connectDB = require('./src/config/db');
const client = require('./src/config/redis');

dotenv.config();

async function startServer() {
  // Conectar Redis
  await client.connect();

  // Conectar MongoDB
  await connectDB();

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
}

if (require.main === module) {
  startServer();
}

module.exports = app;
