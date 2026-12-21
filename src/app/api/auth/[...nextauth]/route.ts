export const runtime = 'edge';

import NextAuth, { CredentialsSignin } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { verifyPassword } from "@/lib/password";
import { getDb } from "@/lib/db";
import { getD1Client, IS_EDGE } from "@/lib/d1";
import { buildAuthCallbacks, enforceLoginRateLimit } from "@/lib/auth-callbacks";

// 自定义登录错误类，用于向客户端传递错误信息
class InvalidLoginError extends CredentialsSignin {
  code = "用户名或密码错误";
}

class MissingCredentialsError extends CredentialsSignin {
  code = "请输入用户名和密码";
}

// 获取 NEXTAUTH_SECRET，兼容 Cloudflare Workers 环境
async function getSecret(): Promise<string | undefined> {
  if (process.env.NEXTAUTH_SECRET) {
    return process.env.NEXTAUTH_SECRET;
  }
  if (process.env.AUTH_SECRET) {
    return process.env.AUTH_SECRET;
  }
  try {
    const { getRequestContext } = await import('@cloudflare/next-on-pages');
    const env = getRequestContext().env as Record<string, unknown>;
    const secret = env['NEXTAUTH_SECRET'] ?? env['AUTH_SECRET'];
    const secretStr = secret != null ? String(secret) : '';
    if (secretStr.length > 0) return secretStr;
  } catch {}
  return undefined;
}

// 使用 next-auth v5 的 lazy initialization 模式
// 注意：handlers 不从 route.ts 导出（App Router 校验 route 导出名），只导出 auth 与 GET/POST
const nextAuthInstance = NextAuth(async () => {
  const secret = await getSecret();

  return {
    secret,
    session: {
      strategy: "jwt" as const,
      maxAge: 7 * 24 * 60 * 60,
    },
    pages: {
      signIn: "/",
      error: "/",
    },
    providers: [
      CredentialsProvider({
        name: "credentials",
        credentials: {
          username: { label: "用户名", type: "text" },
          password: { label: "密码", type: "password" },
        },
        async authorize(credentials) {
          if (!credentials?.username || !credentials?.password) {
            throw new MissingCredentialsError();
          }

          // 登录限流：10 次 / 15 分钟 / IP（限流先于密码验证执行）
          await enforceLoginRateLimit();

          let user: { id: string; username: string; name: string | null; password: string } | null = null;

          if (IS_EDGE) {
            const d1 = await getD1Client();
            user = await d1.first<any>(
              'SELECT id, username, name, password FROM users WHERE username = ?',
              credentials.username as string
            );
          } else {
            const db = await getDb();
            user = await db.user.findUnique({
              where: { username: credentials.username as string },
            });
          }

          if (!user) {
            throw new InvalidLoginError();
          }

          const isValid = await verifyPassword(
            credentials.password as string,
            user.password
          );

          if (!isValid) {
            throw new InvalidLoginError();
          }

          return {
            id: user.id,
            name: user.name || user.username,
            username: user.username,
          };
        },
      }),
    ],
    // 与 src/auth.ts 共享同一份回调：jwt 埋入/比对 tokenVersion（改密吊销在生产签发路径生效）
    callbacks: buildAuthCallbacks(),
  };
});

export const { auth } = nextAuthInstance;
export const { GET, POST } = nextAuthInstance.handlers;
