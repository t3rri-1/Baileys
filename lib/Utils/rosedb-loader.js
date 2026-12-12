let roseDBPromise;
/**
 * Lazily load the optional `rosedb` package (same approach as getBetterSqlite3).
 * Keeps `import 'baileys'` working even when rosedb is not installed; only
 * useRoseDBAuthState / createRoseDBStore / createMultiSessionManager need it.
 */
export const getRoseDB = async () => {
    if (!roseDBPromise) {
        roseDBPromise = (async () => {
            let mod;
            try {
                mod = await import('rosedb');
            }
            catch {
                throw new Error('rosedb is required for useRoseDBAuthState / createRoseDBStore / createMultiSessionManager. ' +
                    'Install it with `npm install rosedb`.');
            }
            const Database = mod.Database ?? mod.default?.Database;
            if (typeof Database !== 'function') {
                throw new Error('The installed rosedb package does not export a Database class.');
            }
            return Database;
        })();
        roseDBPromise.catch(() => {
            roseDBPromise = undefined;
        });
    }
    return roseDBPromise;
};
