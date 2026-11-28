// Generated from the gateway OpenAPI contract. Run scripts/contracts.ps1 to update.
export interface paths {
    "/api/ui/players": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["GetPlayerDirectory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ui/services": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["GetDevelopmentServices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/ui/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["GetGatewayStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        DirectoryPlayer: {
            /** Format: date */
            effectiveFrom: string;
            /** Format: date */
            effectiveUntil: null | string;
            /** Format: uuid */
            id: string;
            name: string;
            position: string;
            team: string;
        };
        DirectoryUniverse: {
            /** Format: uuid */
            id: string;
            name: string;
            sourceKind: string;
        };
        GatewayStatus: {
            application: string;
            gateway: string;
            league: components["schemas"]["LeagueStatus"];
            version: string;
        };
        LeagueStatus: {
            /** Format: date-time */
            checkedAt: string;
            /** Format: int32 */
            contractVersion: number | string;
            environment: string;
            service: string;
        };
        PlayerDirectoryScreen: {
            /** Format: int32 */
            contractVersion: number | string;
            selection: null | components["schemas"]["PlayerDirectorySnapshot"];
            universes: components["schemas"]["DirectoryUniverse"][];
        };
        PlayerDirectorySnapshot: {
            /** Format: date */
            asOf: string;
            /** Format: int32 */
            contractVersion: number | string;
            players: components["schemas"]["DirectoryPlayer"][];
            universe: components["schemas"]["DirectoryUniverse"];
        };
        ProblemDetails: {
            detail?: null | string;
            instance?: null | string;
            /** Format: int32 */
            status?: null | number | string;
            title?: null | string;
            type?: null | string;
        };
        ServiceHealth: {
            id: string;
            name: string;
            status: string;
        };
        ServiceHealthOverview: {
            /** Format: date-time */
            checkedAt: string;
            /** Format: int32 */
            contractVersion: number | string;
            services: components["schemas"]["ServiceHealth"][];
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    GetPlayerDirectory: {
        parameters: {
            query?: {
                universeId?: string;
                asOf?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PlayerDirectoryScreen"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    GetDevelopmentServices: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServiceHealthOverview"];
                };
            };
        };
    };
    GetGatewayStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GatewayStatus"];
                };
            };
            /** @description Service Unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
}
