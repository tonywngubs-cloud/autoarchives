/**
 * Database Migration Runner
 * Executes SQL migrations in order
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db } from '../src/db';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MIGRATIONS_DIR = path.join(__dirname, '..', 'migrations');
async function runMigrations() {
    console.log('🔄 Running database migrations...');
    try {
        // Get all migration files
        const files = (await fs.readdir(MIGRATIONS_DIR))
            .filter(f => f.endsWith('.sql'))
            .sort();
        if (files.length === 0) {
            console.log('⚠️  No migration files found');
            return;
        }
        // Create migrations tracking table if not exists
        await db.executeQuery(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id SERIAL PRIMARY KEY,
        filename VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
        // Get already executed migrations
        const executed = await db
            .selectFrom('schema_migrations')
            .select('filename')
            .execute();
        const executedSet = new Set(executed.map(r => r.filename));
        for (const file of files) {
            if (executedSet.has(file)) {
                console.log(`⏭️  Skipping ${file} (already executed)`);
                continue;
            }
            console.log(`▶️  Executing ${file}...`);
            const sql = await fs.readFile(path.join(MIGRATIONS_DIR, file), 'utf-8');
            // Execute migration in transaction
            await db.transaction().execute(async (trx) => {
                await trx.executeQuery(sql);
                await trx
                    .insertInto('schema_migrations')
                    .values({ filename: file })
                    .execute();
            });
            console.log(`✅ ${file} completed`);
        }
        console.log('🎉 All migrations completed successfully');
    }
    catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
    finally {
        await db.destroy();
    }
}
runMigrations();
