import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { query } from "./src/lib/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * DATABASE SCHEMA (For pgAdmin4)
 * 
 * CREATE TABLE users (
 *   id SERIAL PRIMARY KEY,
 *   name VARCHAR(100) NOT NULL,
 *   email VARCHAR(100) UNIQUE NOT NULL,
 *   role VARCHAR(20) DEFAULT 'student', -- 'student' or 'teacher'
 *   level INTEGER DEFAULT 1,
 *   xp INTEGER DEFAULT 0,
 *   avatar_url TEXT,
 *   streak INTEGER DEFAULT 0,
 *   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
 * );
 * 
 * CREATE TABLE lessons (
 *   id VARCHAR(50) PRIMARY KEY,
 *   title VARCHAR(200) NOT NULL,
 *   description TEXT,
 *   icon VARCHAR(10),
 *   "order" INTEGER,
 *   period VARCHAR(100)
 * );
 * 
 * CREATE TABLE challenges (
 *   id VARCHAR(50) PRIMARY KEY,
 *   title VARCHAR(200) NOT NULL,
 *   description TEXT,
 *   xp_reward INTEGER,
 *   difficulty VARCHAR(20),
 *   questions JSONB -- Store questions as JSON array
 * );
 * 
 * CREATE TABLE user_progress (
 *   id SERIAL PRIMARY KEY,
 *   user_id INTEGER REFERENCES users(id),
 *   challenge_id VARCHAR(50) REFERENCES challenges(id),
 *   score INTEGER,
 *   accuracy INTEGER,
 *   completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
 * );
 */

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Get all lessons from DB
  app.get("/api/lessons", async (req, res) => {
    try {
      const result = await query('SELECT * FROM lessons ORDER BY "order" ASC');
      res.json(result.rows);
    } catch (err) {
      console.error('Lessons Fetch Error:', err);
      res.status(500).json({ 
        error: "Error al obtener lecciones", 
        details: err instanceof Error ? err.message : String(err) 
      });
    }
  });

  // Get all challenges from DB
  app.get("/api/challenges", async (req, res) => {
    try {
      const result = await query('SELECT * FROM challenges');
      res.json(result.rows);
    } catch (err) {
      console.error('Challenges Fetch Error:', err);
      res.status(500).json({ 
        error: "Error al obtener retos", 
        details: err instanceof Error ? err.message : String(err) 
      });
    }
  });

  // Get challenge by ID
  app.get("/api/challenges/:id", async (req, res) => {
    try {
      const result = await query('SELECT * FROM challenges WHERE id = $1', [req.params.id]);
      if (result.rows.length === 0) return res.status(404).json({ error: "Reto no encontrado" });
      res.json(result.rows[0]);
    } catch (err) {
      console.error('Challenge Detail Error:', err);
      res.status(500).json({ 
        error: "Error al obtener el reto", 
        details: err instanceof Error ? err.message : String(err) 
      });
    }
  });

  // Save progress to DB
  app.post("/api/save-progress", async (req, res) => {
    const { userId, challengeId, xpGained, accuracy } = req.body;
    try {
      // 1. Save to user_progress
      await query(
        'INSERT INTO user_progress (user_id, challenge_id, score, accuracy) VALUES ($1, $2, $3, $4)',
        [userId, challengeId, xpGained, accuracy]
      );

      // 2. Update user XP and Level
      // Level = floor(XP / 200) + 1
      await query(
        'UPDATE users SET xp = xp + $1, level = floor((xp + $1) / 200) + 1 WHERE id = $2',
        [xpGained, userId]
      );

      res.json({ success: true, message: "Progreso guardado en PostgreSQL" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error saving progress" });
    }
  });

  // Auth / User Login (Simplified for demo)
  app.post("/api/login", async (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });

    try {
      const result = await query('SELECT * FROM users WHERE email = $1', [email]);
      if (result.rows.length === 0) {
        return res.status(401).json({ error: "Usuario no encontrado. Asegúrate de haberlo creado en pgAdmin4." });
      }
      res.json(result.rows[0]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      console.error('Login Error:', err);
      
      if (errorMessage.includes('ECONNREFUSED')) {
        return res.status(503).json({ 
          error: "No se pudo conectar a la base de datos PostgreSQL.",
          details: "Si estás usando una base de datos local (127.0.0.1), recuerda que el servidor en la nube no puede acceder a tu computadora directamente. Necesitas una URL de base de datos pública o un túnel."
        });
      }
      
      res.status(500).json({ error: "Error de autenticación", details: errorMessage });
    }
  });

  // Seed Database (Helper for user)
  app.post("/api/seed", async (req, res) => {
    try {
      // Create tables if they don't exist
      await query(`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          email VARCHAR(100) UNIQUE NOT NULL,
          role VARCHAR(20) DEFAULT 'student',
          level INTEGER DEFAULT 1,
          xp INTEGER DEFAULT 0,
          avatar_url TEXT,
          streak INTEGER DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS lessons (
          id VARCHAR(50) PRIMARY KEY,
          title VARCHAR(200) NOT NULL,
          description TEXT,
          icon VARCHAR(10),
          "order" INTEGER,
          period VARCHAR(100)
        );
        CREATE TABLE IF NOT EXISTS challenges (
          id VARCHAR(50) PRIMARY KEY,
          title VARCHAR(200) NOT NULL,
          description TEXT,
          xp_reward INTEGER,
          difficulty VARCHAR(20),
          questions JSONB
        );
        CREATE TABLE IF NOT EXISTS user_progress (
          id SERIAL PRIMARY KEY,
          user_id INTEGER REFERENCES users(id),
          challenge_id VARCHAR(50) REFERENCES challenges(id),
          score INTEGER,
          accuracy INTEGER,
          completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      // Add a test user if not exists
      await query(`
        INSERT INTO users (name, email, level, xp, avatar_url, streak)
        VALUES ('Fernando Hernandez', 'fernando@example.com', 1, 180, 'https://picsum.photos/seed/fernando/200', 12)
        ON CONFLICT (email) DO NOTHING;
      `);

      res.json({ success: true, message: "Tablas creadas y usuario de prueba añadido (si no existía)." });
    } catch (err) {
      console.error('Seed Error:', err);
      res.status(500).json({ error: "Error al inicializar la base de datos", details: err instanceof Error ? err.message : String(err) });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
