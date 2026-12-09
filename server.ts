import express, { Request, Response, NextFunction } from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

const FIREBASE_PROJECT_ID =
  process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || "";

const FIREBASE_JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
);

export interface AuthenticatedRequest extends Request {
  firebaseUser?: JWTPayload & {
    sub: string;
    email?: string;
    email_verified?: boolean;
    phone_number?: string;
    firebase?: {
      sign_in_provider?: string;
    };
  };
}

/**
 * Middleware to verify Firebase ID Tokens on protected backend API routes.
 */
async function requireFirebaseAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  if (!FIREBASE_PROJECT_ID) {
    res.status(503).json({
      success: false,
      error: "FIREBASE_NOT_CONFIGURED",
      message: "FIREBASE_PROJECT_ID is not configured on the server.",
    });
    return;
  }

  const authHeader = req.headers.authorization || "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    res.status(401).json({
      success: false,
      error: "UNAUTHORIZED",
      message: "Missing Authorization: Bearer <Firebase ID Token> header.",
    });
    return;
  }

  try {
    const { payload } = await jwtVerify(match[1], FIREBASE_JWKS, {
      issuer: `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`,
      audience: FIREBASE_PROJECT_ID,
    });

    if (!payload.sub) {
      res.status(401).json({
        success: false,
        error: "INVALID_TOKEN",
        message: "Token subject (uid) is missing.",
      });
      return;
    }

    req.firebaseUser = payload as AuthenticatedRequest["firebaseUser"];
    next();
  } catch (err: any) {
    res.status(401).json({
      success: false,
      error: "INVALID_OR_EXPIRED_TOKEN",
      message: err?.message || "Invalid or expired Firebase ID token.",
    });
  }
}

// -------------------------------------------------------------
// API ROUTES
// -------------------------------------------------------------

// 1. Public Health Check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    service: "VeriMerge API Gateway",
    timestamp: new Date().toISOString(),
  });
});

// 2. Public Auth Configuration Status (non-sensitive)
app.get("/api/auth/config", (_req: Request, res: Response) => {
  res.json({
    firebase: {
      isConfigured: Boolean(FIREBASE_PROJECT_ID),
      projectIdConfigured: Boolean(FIREBASE_PROJECT_ID),
    },
  });
});

// 3. Protected: Verify current Firebase session & return decoded claims
app.get("/api/auth/session", requireFirebaseAuth, (req: AuthenticatedRequest, res: Response) => {
  const u = req.firebaseUser!;
  res.json({
    success: true,
    user: {
      uid: u.sub,
      email: u.email || null,
      emailVerified: Boolean(u.email_verified),
      phone: u.phone_number || null,
      provider: u.firebase?.sign_in_provider || "unknown",
    },
  });
});

// 4. Protected: Operations Dashboard Summary Endpoint
app.get("/api/dashboard/summary", requireFirebaseAuth, (req: AuthenticatedRequest, res: Response) => {
  const u = req.firebaseUser!;
  res.json({
    success: true,
    operatorUid: u.sub,
    provider: u.firebase?.sign_in_provider || "unknown",
    clusterStatus: "online",
    sla: "99.99%",
    timestamp: new Date().toISOString(),
  });
});

// -------------------------------------------------------------
// VITE MIDDLEWARE & SERVER STARTUP
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`VeriMerge Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
