/**
 * Database Reset Script
 * Drops all tables and re-runs migrations + seeds
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { db } from '../src/db';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
async function reset() {
    console.log('🔄 Resetting database...');
    try {
        // Drop all tables in reverse dependency order
        const tables = [
            'audit_logs',
            'reports',
            'payments',
            'vehicle_events',
            'vehicles',
            'partners',
            'users',
            'schema_migrations',
        ];
        for (const table of tables) {
            await db.executeQuery(`DROP TABLE IF EXISTS ${table} CASCADE`);
            console.log(`🗑️  Dropped ${table}`);
        }
        // Drop trigger function
        await db.executeQuery(`DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE`);
        console.log('🗑️  Dropped update_updated_at_column() function');
        console.log('✅ Database reset complete');
        console.log('');
        console.log('Run migrations and seed:');
        console.log('  pnpm --filter backend run db:migrate');
        console.log('  pnpm --filter backend run db:seed');
    }
    catch (error) {
        console.error('❌ Reset failed:', error);
        process.exit(1);
    }
    finally {
        await db.destroy();
    }
}
reset();
