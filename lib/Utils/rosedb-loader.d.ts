/** Lazily load the optional `rosedb` package and return its `Database` class. */
export declare const getRoseDB: () => Promise<new (path: string, options?: any) => any>;
