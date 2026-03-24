import { NextResponse } from 'next/server';
import { getDrizzleDb } from '@/lib/db/index';
import { saveDatabase as persistDatabase } from '@/lib/db/index';
import { users, offers, requests, leaveBalances, activityLogs, systemSettings } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

const KEEP_ACCOUNTS = [
  'employee@example.com',
  'admin@example.com',
  'owner@example.com'
];

export async function POST() {
  try {
    console.log('[Reset DB] Starting database reset...');
    const db = await getDrizzleDb();

    const allUsers = await db.select().from(users);
    const allOffers = await db.select().from(offers);
    const allRequests = await db.select().from(requests);
    const allLeaveBalances = await db.select().from(leaveBalances);
    const allActivityLogs = await db.select().from(activityLogs);
    const allSettings = await db.select().from(systemSettings);

    const usersToDelete = allUsers.filter((u: any) => !KEEP_ACCOUNTS.includes(u.email));
    const usersDeletedCount = usersToDelete.length;

    // Delete in order to respect foreign keys
    await db.delete(activityLogs);
    console.log('[Reset DB] Deleted all activity logs');

    await db.delete(requests);
    console.log('[Reset DB] Deleted all requests');

    await db.delete(leaveBalances);
    console.log('[Reset DB] Deleted all leave balances');

    await db.delete(offers);
    console.log('[Reset DB] Deleted all offers');

    await db.delete(systemSettings);
    console.log('[Reset DB] Deleted all system settings');

    for (const user of usersToDelete) {
      await db.delete(users).where(eq(users.id, user.id));
    }
    console.log(`[Reset DB] Deleted ${usersDeletedCount} users`);

    // Recreate leave balances for the kept accounts
    const remainingUsers = await db.select().from(users);
    const currentYear = new Date().getFullYear();
    const now = new Date().toISOString();

    for (const user of remainingUsers) {
      await db.insert(leaveBalances).values({
        user_id: user.id,
        annual_leave: 30,
        used_leave: 0,
        remaining_leave: 30,
        year: currentYear,
        days_worked: 0,
        calculated_leave: 0,
        manual_adjustment: 0,
        adjustment_reason: null,
        updated_at: now,
        created_at: now,
      });
    }
    console.log(`[Reset DB] Recreated leave balances for ${remainingUsers.length} kept accounts`);

    // Recreate default system settings
    const defaults = [
      { key: 'leave_calculation_days', value: '22', description: 'Number of worked days required to earn leave days' },
      { key: 'leave_calculation_rate', value: '1.5', description: 'Leave days earned per calculation period' },
      { key: 'auto_rejection_enabled', value: 'true', description: 'Auto-reject requests with insufficient balance' },
      { key: 'session_timeout_minutes', value: '60', description: 'Session timeout in minutes' },
      { key: 'log_retention_days', value: '90', description: 'Activity log retention period in days' },
    ];
    const ownerUser = remainingUsers.find((u: any) => u.role === 'owner');
    for (const setting of defaults) {
      await db.insert(systemSettings).values({
        key: setting.key,
        value: setting.value,
        description: setting.description,
        updated_at: now,
        updated_by: ownerUser?.id ?? null,
        created_at: now,
      });
    }
    console.log('[Reset DB] Recreated default system settings');

    await persistDatabase();
    console.log('[Reset DB] Remaining users:', remainingUsers.map((u: any) => u.email));

    return NextResponse.json({
      success: true,
      message: 'Base de données réinitialisée avec succès',
      deleted: {
        users: usersDeletedCount,
        offers: allOffers.length,
        requests: allRequests.length,
        leave_balances: allLeaveBalances.length,
        activity_logs: allActivityLogs.length,
        system_settings: allSettings.length
      },
      remaining_users: remainingUsers.map((u: any) => ({
        email: u.email,
        role: u.role
      }))
    });
  } catch (error) {
    console.error('[Reset DB] Error resetting database:', error);
    return NextResponse.json(
      { error: 'Error resetting database: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}
