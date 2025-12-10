import express, { Request, Response } from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';

const router = express.Router();
    
// Initiates Google OAuth flow
router.get('/oauth/google', passport.authenticate('google', { scope: ['profile', 'email'] }) );

// Handles Google OAuth callback
router.get('/oauth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req: Request, res: Response) => {
    // Successful authentication
    const user = req.user as any;
    if (user) {
        // Generate or retrieve session token
        const sessionToken = jwt.sign({ userId: user.id, email: user.email, provider:user.provider || '' }, process.env.JWT_SECRET || 'your-secret-key', { expiresIn: '7d' });
      // Redirect to frontend with user info or token
      res.redirect(`http://localhost:5173/oauth/google/callback?userId=${user.id}&email=${user.email}&token=${sessionToken}&provider=${user.provider || ''}&avatar=${encodeURIComponent(user.avatar || '')} `);
    } else {
      res.redirect('http://localhost:5173/login?error=authentication_failed');
    }
  }
);

export default router;

