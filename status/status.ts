import { api } from "encore.dev/api";

const serverStart = Date.now();

interface StatusResponse {
    status: string;
    uptime: string;
    timestamp: string;
}

export const status = api<{}, StatusResponse>(
    { path: "/status", method: "GET" },
    async () => {
        const uptimeSeconds = Math.floor((Date.now() - serverStart) / 1000);

        return {
            status: "ok",
            uptime: `${uptimeSeconds} seconds`,
            timestamp: new Date().toISOString(),
        };
    }
);
