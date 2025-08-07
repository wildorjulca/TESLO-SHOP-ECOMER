// import type { NextAuthConfig } from 'next-auth';

import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import NextAuth, { type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import z from "zod";


export const authConfig = {
    pages: {
        signIn: '/auth/login',
        newUser: "/auth/new-acount"
    },
    providers: [

        Credentials({
            async authorize(credentials) {
                const parsedCredentials = z
                    .object({ email: z.string().email(), password: z.string().min(5) })
                    .safeParse(credentials);

                if (!parsedCredentials.success) return null

                const { email, password } = parsedCredentials.data

                const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } })

                if (!user) return null


                if (!bcrypt.compareSync(password, user.password)) return null

                const { password: _, ...rest } = user

                return rest


            },
        }),
    ]
} satisfies NextAuthConfig;


export const { signIn, signOut, auth , handlers} = NextAuth(authConfig)


