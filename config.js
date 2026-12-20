const path = require('path');
const sessionDir = process.env.SESSION_DIR || path.join(__dirname, 'sessions');
const publicHttps = process.env.PUBLIC_HTTPS === '1';
module.exports = {
    bindingAddress: '0.0.0.0',
    port: Number(process.env.PORT) || 8080,
    crossDomainPort: process.env.CROSS_PORT ? Number(process.env.CROSS_PORT) : null,
    getServerInfo: (req) => {
        const host = new URL('http://' + req.headers.host).hostname;
        return publicHttps
            ? { hostname: host, port: 443, crossDomainPort: null, protocol: 'https:' }
            : { hostname: host, port: Number(process.env.PORT) || 8080, crossDomainPort: null, protocol: 'http:' };
    },
    password: process.env.RH_PASSWORD || null,
    // Login-Probleme: Session nicht an IP binden (Handy wechselt IP), nie automatisch löschen
    restrictSessionToIP: false,
    fileCacheSessionConfig: {
        saveDirectory: sessionDir,
        cacheTimeout: 1000 * 60 * 5,
        cacheCheckInterval: 1000 * 60 * 2,
        deleteUnused: false,
        staleCleanupOptions: null,
        deleteCorruptedSessions: true
    },
    getIP: (req) => (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim()
};
