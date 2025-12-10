import passport from 'passport';
import { Strategy as GoogleStrategy, Profile as GoogleProfile } from 'passport-google-oauth20';
import { VerifyCallback } from 'passport-google-oauth20';
import { connection } from '../server/database';
import User from '../models/user';

// const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
// const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';

export const configureGooglePassport = () => {
  passport.use(new GoogleStrategy({
    clientID: "[REDACTED_CLIENT_ID]",
    clientSecret: "[REDACTED_CLIENT_SECRET]",
    callbackURL: "http://localhost:5000/api/sessions/oauth/google/callback"
  }, async (_accessToken: string, _refreshToken: string, profile: GoogleProfile, done: VerifyCallback) => {
    try {
      const userRepository = connection?.getRepository(User);
      
      if (!userRepository) {
        return done(new Error('User repository not available'));
      }

      // Find or create user in database
      let user = await userRepository.findOne({
        where: {
          provider: 'google',
          provider_id: profile.id,
        }
      });

      if (user) {
        // User exists
        return done(null, user);
      } else {
        // Create new user
        const newUser = new User();
        newUser.provider = 'google';
        newUser.provider_id = profile.id;
        newUser.email = profile.emails?.[0]?.value || undefined;
        newUser.name = profile.displayName;
        newUser.avatar = profile.photos?.[0]?.value || undefined;
        console.log('Creating new user:', newUser);
        const savedUser = await userRepository.save(newUser);
        return done(null, savedUser);
      }
    } catch (err) {
      return done(err as Error);
    }
  }));

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const userRepository = connection?.getRepository(User);
      const user = await userRepository?.findOne({ where: { id } });
      done(null, user || false);
    } catch (err) {
      done(err);
    }
  });
};

