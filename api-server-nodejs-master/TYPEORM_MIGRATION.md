# TypeORM Migration Summary

This document outlines the changes made to migrate the project from raw SQLite queries to TypeORM.

## Changes Made

### 1. **Updated User Model** (`src/models/user.ts`)
   - Added `name` field to support Google OAuth display names
   - Made all non-ID fields nullable (`nullable: true`) for OAuth provider flexibility
   - Specified entity table name explicitly as `users`
   - Improved field definitions with proper type and nullable options

### 2. **Converted Google Login Service** (`src/services/googleLogin.service.ts`)
   - Replaced raw SQLite callbacks with TypeORM repository patterns
   - Converted `db.get()` calls to `userRepository.findOne()`
   - Converted `db.run()` calls to `userRepository.save()` and `new User()` entity creation
   - Replaced `passport.deserializeUser()` callback with async TypeORM query
   - Added proper TypeScript type annotations for all parameters
   - Exported `configureGooglePassport()` function for server initialization

### 3. **Updated Server Configuration** (`src/server/index.ts`)
   - Added import for `configureGooglePassport()` function
   - Called `configureGooglePassport()` during server initialization
   - Added `passport.session()` middleware for session support
   - Fixed syntax error in route handler

### 4. **Added Google OAuth Routes** (`src/routes/session.route.ts`)
   - Added `/api/sessions/oauth/google` endpoint to initiate Google OAuth
   - Added `/api/sessions/oauth/google/callback` endpoint to handle OAuth callback
   - Implemented proper Passport authentication middleware

### 5. **Fixed TypeORM Queries in User Routes** (`src/routes/users.ts`)
   - Updated `findOne()` calls to use `where` clause: `findOne({ where: { email } })`
   - Changed `find()` to `findOne()` for single user lookups
   - Updated `update()` calls with proper where conditions

### 6. **Fixed TypeORM Queries in User Service** (`src/services/user.service.ts`)
   - Updated `findOne()` calls to use `where` clause
   - Ensured consistent TypeORM query syntax across the service

### 7. **Added Dependencies** (`package.json`)
   - Added `passport-google-oauth20`: ^2.0.0
   - Added `@types/passport`: ^1.0.7
   - Added `@types/passport-google-oauth20`: ^2.0.11

## TypeORM Syntax Overview

### Before (Raw SQLite):
```typescript
db.get('SELECT * FROM users WHERE provider = ? AND provider_id = ?', 
  ['google', profile.id], 
  (err, row) => { /* handle result */ }
);
```

### After (TypeORM):
```typescript
const user = await userRepository.findOne({
  where: {
    provider: 'google',
    provider_id: profile.id,
  }
});
```

## Benefits of TypeORM Migration

1. **Type Safety**: Full TypeScript support with entity types
2. **Better Error Handling**: Async/await instead of callback hell
3. **Easier Testing**: Mock repositories are simpler with TypeORM
4. **Code Reusability**: Repository pattern makes queries more maintainable
5. **Better Readability**: Declarative queries instead of raw SQL strings
6. **Query Builder**: Can build complex queries programmatically if needed

## Google OAuth Flow

1. User clicks "Login with Google"
2. Frontend redirects to `/api/sessions/oauth/google`
3. Passport Google Strategy initiates OAuth flow
4. User grants permissions on Google
5. Google redirects to `/api/sessions/oauth/google/callback`
6. Passport deserializes user from database
7. User is created/updated in database via TypeORM
8. Session is established
9. Frontend is redirected with user info

## Environment Variables Required

```
GOOGLE_CLIENT_ID=<your-google-client-id>
GOOGLE_CLIENT_SECRET=<your-google-client-secret>
```

## Database Considerations

- The SQLite database structure remains compatible
- TypeORM reads the existing database schema
- The `users` table should have the following columns:
  - `id` (UUID primary key)
  - `username` (text, nullable)
  - `email` (text, nullable)
  - `password` (text, nullable)
  - `name` (text, nullable)
  - `provider` (text, nullable)
  - `provider_id` (text, nullable)
  - `avatar` (text, nullable)
  - `date` (datetime, default: CURRENT_TIMESTAMP)

## Next Steps

1. Run `npm install` to install the new dependencies
2. Run `npm run build` to compile TypeScript
3. Test the Google OAuth flow
4. Consider adding validation decorators using `class-validator`
5. Consider adding relation decorators for user-role relationships
