import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import { connectDB } from './db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        await connectDB();
        const user = await User.findOne({ email: credentials!.email });
        if (!user || !user.passwordHash) return null;
        const isValid = await bcrypt.compare(credentials!.password, user.passwordHash);
        if (!isValid) return null;
        return { id: user._id, email: user.email, role: user.role };
      },
    }),
  ],
  session: {
    strategy: 'jwt' as const,
  },
  callbacks: {
    async jwt(params: any) {
      const { token, user, account, profile } = params;
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.role = user.role;
      }
      // On first Google login, persist user
      if (account?.provider === 'google' && profile?.email) {
        await connectDB();
        let dbUser = await User.findOne({ email: profile.email });
        if (!dbUser) {
          dbUser = await User.create({
            name: profile.name,
            email: profile.email,
            googleId: profile.sub,
            avatar: profile.picture,
            role: 'user',
          });
        }
        token.id = dbUser._id;
        token.role = dbUser.role;
      }
      return token;
    },
    async session(params: any) {
      const { session, token } = params;
      session.user = { id: token.id, email: token.email, role: token.role };
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);
