import 'dotenv/config';
import './env';
import app from './app';
import '@database';

const PORT = process.env.SERVER_PORT || 3001;

app.listen(PORT, () => {
  const environment = process.env.NODE_ENV || 'development';

  if (environment === 'production') {
    console.log(`🚀 Server is running in production mode on port ${PORT}`);
  } else {
    console.log(`🚀 Server ready at http://localhost:${PORT}`);
  }
});
