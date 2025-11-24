interface Enviroment {
    siteUrl: string;
    databaseUrl: string;
}

export const environment: Enviroment = {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    databaseUrl: process.env.DATABASE_URL || "file:./dev.db",
} as const;