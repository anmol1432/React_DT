import 'dotenv/config';

import compression from 'compression';
import cors from 'cors';
import express from 'express';
import passport from 'passport';

import initPassport from '../config/passport';
import { configureGooglePassport } from '../services/googleLogin.service';
import routes from '../routes/users';
import sessionRoute from '../routes/session.route'
import { connection, connect } from './database';

// Instantiate express
const server = express();
server.use(compression());

// Passport Config
initPassport(passport);
configureGooglePassport();
server.use(passport.initialize());
server.use(passport.session());

// Connect to sqlite
if (process.env.NODE_ENV !== 'test') {
  connect();
}

server.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
server.use(express.json());

// Initialize routes middleware
server.use('/api/users', routes);
server.use('/api/auth', routes);
server.use('/api/sessions', sessionRoute)

// Health check endpoint
server.get('/health', async (_req, res) => {
  try {
    const dbConnected = connection?.isConnected || false;
    const uptime = process.uptime();
    const timestamp = new Date().toISOString();
    
    res.status(200).json({
      status: 'ok',
      timestamp,
      uptime,
      database: {
        connected: dbConnected,
        type: connection?.options.type || 'unknown',
      },
      environment: process.env.NODE_ENV || 'development',
      version: process.env.npm_package_version || '1.0.0',
    });
  } catch (err) {
    res.status(503).json({
      status: 'error',
      message: 'Health check failed',
      timestamp: new Date().toISOString(),
    });
  }
});

export default server;
