import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { admin } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db(process.env.AUTH_DB_NAME);

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    minPasswordLength: 6,
    maxPasswordLength: 128,
  },
  user: {
    additionalFields: {
      // `role` is owned by Better Auth's admin plugin and cannot be supplied
      // by sign-up clients. Collect the public account choice separately and
      // map it to the application's role on the server during user creation.
      accountType: {
        type: "string",
        defaultValue: "seeker",
        input: true,
      },
      plan: {
        type: "string",
        defaultValue: "seeker_free",
        input: false,
      },
    }
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const { accountType, ...userData } = user;
          const role = accountType === "recruiter" ? "recruiter" : "seeker";
          return {
            data: {
              ...userData,
              role,
              plan: role === "recruiter" ? "recruiter_free" : "seeker_free",
            },
          };
        },
      },
      update: {
        before: async (user, context) => {
          if (context.context.session?.user?.role === "admin") return { data: user };
          const { role, plan, ...safeUpdates } = user;
          return { data: safeUpdates };
        },
      },
    },
  },
  plugins: [
    admin()
  ]
});
