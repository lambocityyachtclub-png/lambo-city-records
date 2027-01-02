export function createAnonymousAccountLinkHandler({ pool } = {}) {
  if (!pool || typeof pool.connect !== "function") throw new TypeError("A player database pool is required.");
  return async ({ anonymousUser, newUser }) => {
    const sourceId = anonymousUser?.user?.id;
    const targetId = newUser?.user?.id;
    if (!sourceId || !targetId || sourceId === targetId) return;

    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(
        `SELECT id FROM "user" WHERE id = ANY($1::text[]) ORDER BY id FOR UPDATE`,
        [[sourceId, targetId]]
      );
      await client.query(
        `INSERT INTO player_profiles (user_id, username, avatar_images, bio, created_at, updated_at)
         SELECT $2,
                CASE
                  WHEN EXISTS (
                    SELECT 1 FROM player_profiles AS existing
                    WHERE existing.username = source.username AND existing.user_id <> $2
                  )
                  THEN 'PLAYER_' || upper(substr(md5($2), 1, 8))
                  ELSE source.username
                END,
                source.avatar_images, source.bio, source.created_at, now()
         FROM player_profiles AS source
         WHERE source.user_id = $1
         ON CONFLICT (user_id) DO NOTHING`,
        [sourceId, targetId]
      );

      const sourceIdentity = await client.query(
        `SELECT identity_id
         FROM alive_personal_identities
         WHERE owner_id = $1
         ORDER BY updated_at DESC
         LIMIT 1
         FOR UPDATE`,
        [sourceId]
      );
      if (sourceIdentity.rows?.[0]?.identity_id) {
        const targetIdentity = await client.query(
          `SELECT identity_id
           FROM alive_personal_identities
           WHERE owner_id = $1
           ORDER BY updated_at DESC
           LIMIT 1
           FOR UPDATE`,
          [targetId]
        );
        if (targetIdentity.rows?.length) {
          // Both accounts have a Mini-Me. Keep the existing account identity
          // untouched and leave the guest identity on its original anonymous
          // account. disableDeleteAnonymousUser below preserves that account.
          await client.query("COMMIT");
          return;
        }
        const moved = await client.query(
          `UPDATE alive_personal_identities
           SET owner_id = $3,
               record = jsonb_set(record, '{ownerId}', to_jsonb($3::text), true),
               updated_at = now()
           WHERE identity_id = $1 AND owner_id = $2
           RETURNING identity_id`,
          [sourceIdentity.rows[0].identity_id, sourceId, targetId]
        );
        if (!moved.rowCount) {
          throw new Error("The guest Companion identity could not be transferred safely. The guest account was preserved.");
        }
      }

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK").catch(() => {});
      throw error;
    } finally {
      client.release();
    }
  };
}
