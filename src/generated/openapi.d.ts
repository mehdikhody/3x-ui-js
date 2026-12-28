// Auto-generated from openapi/openapi.json by scripts/sync-openapi.mjs — DO NOT EDIT.

export interface paths {
    "/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Authenticate with username + password and receive a session cookie. Required before any cookie-based API call. */
        post: operations["post_login"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Clear the session cookie. Requires the CSRF header for browser sessions. */
        post: operations["post_logout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/csrf-token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Mint a CSRF token for the current session. The SPA replays it in the X-CSRF-Token header on unsafe requests. Bearer-token callers can skip this — the middleware short-circuits CSRF for authenticated API requests. */
        get: operations["get_csrf_token"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sponsors": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Public. Active paid sponsor placements read from the project sponsors.json (cached for 1h); entries outside their from/until window are dropped. Logos are proxied by the panel at /sponsors/logo/{name}. Used by the login page and panel sponsor slots. */
        get: operations["get_sponsors"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/getTwoFactorEnable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Returns whether 2FA is enabled on the panel — used by the login page to decide whether to show the OTP field. */
        post: operations["post_getTwoFactorEnable"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List every inbound owned by the authenticated user, including each inbound’s clientStats traffic counters. settings, streamSettings, and sniffing are returned as nested JSON objects (no escaped strings); legacy callers that send them back as JSON-encoded strings are still accepted on write. */
        get: operations["get_panel_api_inbounds_list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/move/{id}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Check a disabled inbound move and return the endpoints, client count and confirmation digest. */
        post: operations["post_panel_api_inbounds_move_id_preview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/move/{id}/reserve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reserve an inbound using the confirmed preview digest. Destination ID zero selects the master. */
        post: operations["post_panel_api_inbounds_move_id_reserve"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/move/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read the latest move of an inbound owned by the signed-in user. */
        get: operations["get_panel_api_inbounds_move_id_status"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/move/operation/{operation}/start": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Queue a reserved move. The resulting inbound remains disabled. */
        post: operations["post_panel_api_inbounds_move_operation_operation_start"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/move/operation/{operation}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Cancel a reservation or safely abort before source quiescence. */
        post: operations["post_panel_api_inbounds_move_operation_operation_cancel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/move/operation/{operation}/recover": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Check the bound participant evidence and resume a move when the uncertain step is verified. */
        post: operations["post_panel_api_inbounds_move_operation_operation_recover"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/move/enroll/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Use the configured node-admin credential to enroll this panel as a move coordinator on the selected node. */
        post: operations["post_panel_api_inbounds_move_enroll_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inboundMovePeer/identity": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Internal node protocol. Read the participant ID, incarnation, and protocol version. */
        get: operations["get_panel_api_inboundMovePeer_identity"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inboundMovePeer/enroll": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Internal node protocol. Enroll a coordinator using a node-admin credential. */
        post: operations["post_panel_api_inboundMovePeer_enroll"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inboundMovePeer/preflight": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Internal node protocol. Check that the authenticated participant can stage or release the inbound. */
        post: operations["post_panel_api_inboundMovePeer_preflight"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inboundMovePeer/reserve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Internal node protocol. Bind a move to an exact local resource. */
        post: operations["post_panel_api_inboundMovePeer_reserve"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inboundMovePeer/apply": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Internal node protocol. Apply one bound disabled move step and return evidence. */
        post: operations["post_panel_api_inboundMovePeer_apply"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inboundMovePeer/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Internal node protocol. Read the receipt of an authenticated operation. */
        post: operations["post_panel_api_inboundMovePeer_status"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inboundMovePeer/recoveryStatus": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Internal node protocol. Read authenticated epoch and recovery evidence. */
        post: operations["post_panel_api_inboundMovePeer_recoveryStatus"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/trafficSnapshot": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Internal node sync v1: complete raw local counters and online state on every poll, or one revision-bound inbound structure part.
         * @description Supports two mutually exclusive query modes using admin, node-admin or node-sync authorization:
         *
         *     1. **Snapshot mode** (`revision`, `structureRevision`, `omitLastOnline`, `structureMode`): returns `NodeTrafficSnapshotV1`. Omit `revision` when no catalog is cached; a matching `structureRevision` permits omitting unchanged `structure`; `structureMode=parts-v1` returns a refs-only manifest (`structure.inbounds: null`, `structure.inboundRefs: [...]`) for nonempty peers.
         *     2. **Structure part mode** (`structurePart` + `partToken`, mutually exclusive with snapshot parameters): returns one stored `Inbound` (`NodeSnapshotInboundPart`: `up`/`down` zeroed, `clientStats: null`, never carrying nonempty stats), sets `Cache-Control: no-store`, and echoes `X-3x-Snapshot-Part-Token`. Returns `400` on malformed or mixed parameters and `409` with `code: "SNAPSHOT_PART_STALE"` when the inbound changed, was deleted, or the peer restarted.
         */
        get: operations["get_panel_api_inbounds_trafficSnapshot"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/list/slim": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Same shape as /list but with settings.clients[] stripped down to {email, enable, comment} and ClientStats not enriched with UUID/SubId. Use this for list pages; fetch /get/:id when you need the full per-client payload (uuid, password, flow, ...). */
        get: operations["get_panel_api_inbounds_list_slim"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List inbound counters and compact client counts for the authenticated panel user.
         * @description Returns no per-client data. Protocols outside the client badge projection, such as Mixed/SOCKS, do not have meaningful client counts. A null online count indicates unavailable or partial coverage. A node-attributed count is based on a legacy node-wide report. observedAt and optional nextRefreshAt are Unix milliseconds and describe the client expiry thresholds for this observation. Admin and node-admin tokens and panel sessions can access this endpoint.
         */
        get: operations["get_panel_api_inbounds_summary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/catalog": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List inbound metadata for the authenticated user. Returns id, tag, remark, listen, protocol, and port for remote ID lookup and reconciliation.
         * @description Available to panel sessions, admin, node-admin, and node-sync tokens. The catalog queries only metadata columns. An empty catalog is returned as an empty array.
         */
        get: operations["get_panel_api_inbounds_catalog"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/options": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lightweight picker projection of the authenticated user’s inbounds. Returns id, remark, tag, protocol, port, a server-computed tlsFlowCapable flag (true for VLESS on TCP with tls or reality, or on XHTTP with VLESS encryption / vlessenc enabled), and ssMethod (the Shadowsocks cipher, empty for non-Shadowsocks inbounds — used by the client UI to generate a valid Shadowsocks 2022 PSK). Use this for dropdowns and attach pickers — it skips settings, streamSettings, and clientStats so the payload stays small even on panels with thousands of clients. */
        get: operations["get_panel_api_inbounds_options"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/amneziawgKernelReadiness": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Whether this host can run an AmneziaWG inbound on the kernel module. Returns ready, host blocker codes (root/tools/module/nft), and the command that fixes them. Saving an inbound also checks its features and rejects IPv6, port forwarding, routeThroughXray, or a pinned listen address that the kernel backend cannot honor. */
        get: operations["get_panel_api_inbounds_amneziawgKernelReadiness"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/allLinks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return every protocol URL (vless://, vmess://, trojan://, ss://, hysteria://, mtproto) across all inbounds and all of their clients. Links are rendered through the subscription engine, so the configured remark template (name-only display part) is applied per client — the same output the client info/QR pages use. Protocols without a URL form (socks, http, mixed, wireguard, dokodemo, tunnel) contribute nothing. Used by the panel’s "Export all inbound links" action. */
        get: operations["get_panel_api_inbounds_allLinks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fetch a single inbound by numeric ID. */
        get: operations["get_panel_api_inbounds_get_id"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/{id}/info": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Load inbound information and the first compatible client or a page of up to 50 tunnel peers.
         * @description Uses the authenticated panel user’s inbound. WireGuard reads the current clients array or the legacy peers array. AmneziaWG reads clients. Peer pages preserve stored order and return the total peer count and absolute offset.
         */
        get: operations["get_panel_api_inbounds_id_info"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/{id}/clients": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Page through an owned inbound’s client badge.
         * @description Returns email and comment only, in stored membership order for protocols with client badges. Protocols outside that projection, such as Mixed/SOCKS, return available: false with empty items for every category, including all. Online without coverage also returns available: false. A measured empty page has available: true.
         *
         *     Traffic categories match the summary. For each case-insensitive membership email, the inbound’s own traffic row takes precedence over a linked sibling row, with the highest ID winning ties. Fresh global traffic applies to that row’s exact stored email.
         *
         *     Start on page 1 and send its revision with later pages. If the ordered matching identities change or the requested page is past the end, the response is marked stale and has no items. Restart from page 1 without a revision. Requests that omit the revision read the current page independently. Comments are read live.
         */
        get: operations["get_panel_api_inbounds_id_clients"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/{id}/mixedLinks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List the proxy links of an owned Mixed inbound.
         * @description Returns SOCKS5, SOCKS5h, HTTP, Telegram and host:port:username:password copies. Each endpoint is an address the inbound’s share links advertise: its enabled Hosts, or its own resolved address when it has none. Hosts that are all excluded from raw links leave no endpoint. Links carry one entry per usable account, numbered by its position in settings.accounts, or a single anonymous entry with account 0 for noauth. Credentials are percent-encoded on their own; plain is empty when the host or a credential contains a colon. Behind TLS only http is set, as an https:// link, and an endpoint behind REALITY has no links. The response holds the passwords and is sent with Cache-Control: no-store.
         */
        get: operations["get_panel_api_inbounds_id_mixedLinks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/{id}/peerExport": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Stream the source pages for a WireGuard or AmneziaWG peer export.
         * @description Returns newline-delimited InboundInfoPage objects from one stored snapshot. Each contains at most 50 peers. Export consumers must check offsets and the total before publishing a completed download.
         */
        get: operations["get_panel_api_inbounds_id_peerExport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/add": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create a new inbound. Send the full inbound payload (protocol, port, settings, streamSettings, sniffing, remark, expiryTime, total, enable). settings, streamSettings, and sniffing may be sent as nested JSON objects (preferred) or as JSON-encoded strings (legacy). VLESS empty fallback arrays are normalized away; nonempty fallbacks cannot be combined with active server decryption. */
        post: operations["post_panel_api_inbounds_add"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/del/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete an inbound by ID. Also removes its associated client stats rows. */
        post: operations["post_panel_api_inbounds_del_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/bulkDel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete many inbounds in one call. Processes the list sequentially; failures are reported per id and the rest still proceed. Restarts xray at most once. */
        post: operations["post_panel_api_inbounds_bulkDel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/update/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Replace an inbound’s configuration. Body shape mirrors /add, but the inbound keeps its stored client list and enable flag: settings.clients and enable in the body are ignored. Manage clients through the /panel/api/clients endpoints and toggle the inbound with /setEnable. Set clearFallbacks=true to delete this inbound’s managed fallback rows atomically when the new configuration cannot host fallbacks (Security none, non-TCP transport, or active VLESS decryption). Raw settings.fallbacks are still validated; master-push requests ignore the flag. */
        post: operations["post_panel_api_inbounds_update_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/checkTag": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Advisory preview for the inbound editor: checks whether the proposed ID (tag) looks usable on this panel (up to 128 UTF-8 bytes) and counts local routing rules and loopback outbounds currently referencing the current inbound ID (does not check remote node tags or guarantee rewrites). Writes nothing and does not replace normal save validation. */
        post: operations["post_panel_api_inbounds_checkTag"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/setEnable/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Toggle only the enable flag without serialising the whole settings JSON. Recommended for UI switches on large inbounds. */
        post: operations["post_panel_api_inbounds_setEnable_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/{id}/guardedRemark": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reconcile the remark of an independent inbound during a pending node delete.
         * @description Internal master-to-node operation. The receiver checks the expected tag, local ownership and stored client memberships before saving the remark. An ambiguous scope or matching pending client returns HTTP 200 with success:false and obj.deleteFenceBlocked:true. The operation leaves client attachments and the running core intact.
         */
        post: operations["post_panel_api_inbounds_id_guardedRemark"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/{id}/subSortIndex": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Set only the subscription sort order. Reads the stored inbound, so a reorder cannot carry a stale client list over a concurrent edit. */
        post: operations["post_panel_api_inbounds_id_subSortIndex"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/{id}/resetTraffic": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Zero out upload + download counters for a single inbound. Does not touch per-client counters. */
        post: operations["post_panel_api_inbounds_id_resetTraffic"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/{id}/delAllClients": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Remove every client attached to a single inbound while keeping the inbound itself. Collects emails from settings.clients[] and feeds them into the optimized bulk-delete path (runtime user removal + traffic-row cleanup + SyncInbound). Destructive and cannot be undone. */
        post: operations["post_panel_api_inbounds_id_delAllClients"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/resetAllTraffics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reset upload + download counters on every inbound. Destructive — accounting history is lost. */
        post: operations["post_panel_api_inbounds_resetAllTraffics"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Bulk-import an inbound from a JSON blob (e.g. one exported via the UI). The body uses form encoding with a single "data" field. VLESS fallback validation is identical to /add. */
        post: operations["post_panel_api_inbounds_import"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/pushClientTraffics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Receive a master panel's aggregated per-client usage, keyed by the master's GUID. Stored in a side table used only for the UI display overlay and local quota enforcement — never folded into the local counters that masters poll, so delta accounting stays intact. Called panel-to-panel by the node traffic sync job. */
        post: operations["post_panel_api_inbounds_pushClientTraffics"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/inbounds/{id}/fallbacks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the fallback rules attached to a master VLESS/Trojan TCP-TLS inbound. Each rule links one child inbound (the dest) to optional SNI/ALPN/path/dest/xver match criteria. When dest is empty the child inbound's listen+port is used. */
        get: operations["get_panel_api_inbounds_id_fallbacks"];
        put?: never;
        /** Replace the entire fallback list for a master inbound. Body is JSON. Nonempty lists require TCP with TLS/REALITY and no active VLESS server decryption. An empty list can remove rules even from an incompatible inbound. Triggers an Xray restart. */
        post: operations["post_panel_api_inbounds_id_fallbacks"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/openapi.json": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Serve this API description as an OpenAPI 3 document — the same file that powers the API Docs page. Requires a session or Bearer token like the rest of /panel/api. Useful for generating clients or importing into API tooling. */
        get: operations["get_panel_api_openapi_json"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Real-time machine snapshot: CPU, memory, swap, disk, network IO, load averages, open connections, Xray state. Cached and refreshed every 2 seconds in the background. */
        get: operations["get_panel_api_server_status"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/fail2banStatus": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Reports whether per-client IP limits can be enforced on this host. The panel uses it to gate the "IP Limit" field, since enforcement depends on Fail2ban being installed. */
        get: operations["get_panel_api_server_fail2banStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/networkInterfaces": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List network interface names and resolve the primary default-route interface in this panel network namespace. Requires an admin session or admin API token. No addresses or hardware identifiers are returned. */
        get: operations["get_panel_api_server_networkInterfaces"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/cpuHistory/{bucket}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Legacy: aggregated CPU history. Use /history/cpu/:bucket instead — same data with a uniform {t, v} shape. */
        get: operations["get_panel_api_server_cpuHistory_bucket"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/history/{metric}/{bucket}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Aggregated time-series for one system metric. Returns up to 60 {t, v} samples; supported bucket sizes cover windows from 2 minutes up to 7 days. */
        get: operations["get_panel_api_server_history_metric_bucket"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/overviewHistory/{bucket}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Aggregated history for all overview charts in one response: up to 60 {t, v} samples for each of cpu, mem, swap, diskUsage, netUp, netDown, tcpCount and udpCount. */
        get: operations["get_panel_api_server_overviewHistory_bucket"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/xrayMetricsState": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Xray runtime metrics state — whether the xray config has a `metrics` block, which expvar keys are flowing, and the current snapshot values for each. Returns an empty state when metrics are not configured. */
        get: operations["get_panel_api_server_xrayMetricsState"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/xrayMetricsHistory/{metric}/{bucket}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Aggregated history for one Xray runtime metric. Returns up to 60 {t, v} samples for bucket windows up to 7 days. */
        get: operations["get_panel_api_server_xrayMetricsHistory_metric_bucket"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/xrayObservatory": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Latest snapshot from the Xray observatory — per-outbound latency, health status, and last-probe time. Only populated when the Xray config has an observatory configured. */
        get: operations["get_panel_api_server_xrayObservatory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/xrayObservatoryHistory/{tag}/{bucket}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Time-series of observatory probe results for one outbound tag. Same {t, v} shape as the other history endpoints. */
        get: operations["get_panel_api_server_xrayObservatoryHistory_tag_bucket"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getXrayVersion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Xray binary versions available for install on this host. */
        get: operations["get_panel_api_server_getXrayVersion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getPanelUpdateInfo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Check whether a newer 3x-ui release is available on GitHub. Optional query parameter channel ("stable" or "dev") requests release metadata for that specific track without changing this panel’s own setting. */
        get: operations["get_panel_api_server_getPanelUpdateInfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getUpdateStatus": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Report the outcome of the most recently launched panel self-update (see POST updatePanel). Compare the returned runId against the one updatePanel returned to tell this run apart from a stale result. */
        get: operations["get_panel_api_server_getUpdateStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getConfigJson": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return the assembled Xray config that’s currently running on this host. */
        get: operations["get_panel_api_server_getConfigJson"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getDb": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Stream a full database backup as an attachment: the SQLite .db file on SQLite panels, or a pg_dump custom-format archive (.dump) on PostgreSQL panels. Use as a manual backup. */
        get: operations["get_panel_api_server_getDb"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getMigration": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Stream a cross-engine migration file as an attachment: a .dump (SQL text) on SQLite, or a .db SQLite database built from the live data on PostgreSQL. */
        get: operations["get_panel_api_server_getMigration"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getNewUUID": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Generate a fresh UUID v4. Convenience helper for client IDs. */
        get: operations["get_panel_api_server_getNewUUID"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getWebCertFiles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return this panel's own web TLS certificate and key file paths. The central panel calls it on a node (via the node API token) so "Set Cert from Panel" fills a node-assigned inbound with paths that exist on the node. */
        get: operations["get_panel_api_server_getWebCertFiles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/descendants": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read-only summaries (guid, parentGuid, name, address, status, versions) of the nodes this panel manages. A parent panel calls it on a node (via the node API token) to surface transitive sub-nodes in a chained topology. Counts are computed by the parent, not returned here. */
        get: operations["get_panel_api_server_descendants"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getNewX25519Cert": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Generate a new X25519 keypair for Reality. */
        get: operations["get_panel_api_server_getNewX25519Cert"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getNewmldsa65": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Generate a new ML-DSA-65 keypair. Returns {seed, verify}. */
        get: operations["get_panel_api_server_getNewmldsa65"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getNewmlkem768": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Generate a new ML-KEM-768 keypair. Returns {seed, client}. */
        get: operations["get_panel_api_server_getNewmlkem768"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getNewVlessEnc": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Generate VLESS encryption auth options. Returns an auths array each with id, label, encryption, and decryption fields. */
        get: operations["get_panel_api_server_getNewVlessEnc"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/stopXrayService": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Stop the Xray binary. All proxies go offline immediately. */
        post: operations["post_panel_api_server_stopXrayService"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/restartXrayService": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reload Xray with the current config. Typically required after structural inbound or routing changes. */
        post: operations["post_panel_api_server_restartXrayService"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/dropDepletedSessions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Verify session cutoff for depleted clients on the enrolled receiver.
         * @description Available to panel sessions and admin, node-admin and node-sync tokens. The receiver GUID and every email are required. A success acknowledges cutoff for the requested inactive clients. If credentials are still active, retry after reconciliation. Older receivers do not provide this endpoint.
         */
        post: operations["post_panel_api_server_dropDepletedSessions"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/installXray/{version}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Download and install the specified Xray version. Pass "latest" for the newest release. */
        post: operations["post_panel_api_server_installXray_version"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/updatePanel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Self-update the panel to the latest version. The server restarts on success. Bearer-token callers need admin or node-admin scope. */
        post: operations["post_panel_api_server_updatePanel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/setUpdateChannel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Toggle the panel update channel between stable and the rolling per-commit dev release. Only effective on dev builds. */
        post: operations["post_panel_api_server_setUpdateChannel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/updateGeofile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Refresh the default GeoIP / GeoSite data files. Use the /:fileName variant to update one file. */
        post: operations["post_panel_api_server_updateGeofile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/updateGeofile/{fileName}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Refresh a single Geo file by filename (e.g. geoip.dat, geosite.dat). */
        post: operations["post_panel_api_server_updateGeofile_fileName"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/logs/{count}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Return the last N lines of the panel’s own log. */
        post: operations["post_panel_api_server_logs_count"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/xraylogs/{count}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Return the last N lines of the Xray process log. */
        post: operations["post_panel_api_server_xraylogs_count"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/amneziawglogs/{count}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Return live AmneziaWG peer activity (handshake, endpoint, transfer) plus the panel’s own AmneziaWG event lines. */
        post: operations["post_panel_api_server_amneziawglogs_count"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/importDB": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restore the panel DB from an uploaded backup (multipart form, field name "db"). SQLite panels accept a SQLite database (.db) or a SQLite migration dump (.dump); PostgreSQL panels accept a pg_dump archive (.dump), a SQLite database (.db), or a SQLite migration dump. The panel restarts after restore. Destructive. */
        post: operations["post_panel_api_server_importDB"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getNewEchCert": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Generate a new ECH (Encrypted Client Hello) keypair and config list for the given SNI. */
        post: operations["post_panel_api_server_getNewEchCert"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getCertHash": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Compute the hex SHA-256 of a certificate (DER) for pinning (pinnedPeerCertSha256). Provide either a server file path or inline PEM/DER content. */
        post: operations["post_panel_api_server_getCertHash"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/getRemoteCertHash": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Run `xray tls ping` against a remote server and return its live leaf-certificate SHA-256 hash(es) for pinning (pinnedPeerCertSha256). */
        post: operations["post_panel_api_server_getRemoteCertHash"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/scanRealityTarget": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Run a live TLS 1.3 probe against a candidate REALITY target and return a feasibility verdict (TLS 1.3 + h2 + X25519 + trusted certificate) plus the certificate SAN DNS names. A target on a private/loopback address is reported with privateTarget=true and probed only when allowPrivate is set. */
        post: operations["post_panel_api_server_scanRealityTarget"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/scanRealityTargets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Probe/discover REALITY targets and return each verdict ranked by feasibility then latency. Each comma-separated token may be a domain (validated with SNI), a bare IP, or a CIDR range (discovered without SNI by reading the certificate domain). When empty, the realityScanCandidates setting is probed (the built-in seed list if that setting is empty). */
        post: operations["post_panel_api_server_scanRealityTargets"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/server/clientIps": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fetch the fully aggregated inbound_client_ips database table. Used by nodes to sync recently active IPs across the cluster. */
        get: operations["get_panel_api_server_clientIps"];
        put?: never;
        /** Submit a list of recently active IP timestamps. The panel merges them with the existing database to maintain a unified global IP-limit view. */
        post: operations["post_panel_api_server_clientIps"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List every client with its attached inbound IDs and traffic record. The reverse field, if set, is returned as a nested JSON object (legacy JSON-encoded-string form is still accepted on write). */
        get: operations["get_panel_api_clients_list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/attachCandidates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List up to 100 clients for the inbound attachment picker. Counts distinguish filtered rows and all eligible clients. A freeze request returns only the eligible count, maximum ID and a scope token covering the eligible IDs that match the given search and group for the chosen source and targets. */
        get: operations["get_panel_api_clients_attachCandidates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/userSuggestions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return up to 50 client emails for the routing rule user picker. */
        get: operations["get_panel_api_clients_userSuggestions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/list/paged": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Filter, sort, and paginate clients on the server. Each item is a slim row (no uuid/password/auth/flow/security/reverse/tgId) so the clients page can ship 25-ish rows in a few KB instead of the full table. The response also includes a summary computed across the full DB row set so dashboard counters stay stable as the user paginates or filters: the *Count fields are exact, while the email arrays beside them stop at 200 entries so the payload does not grow with the panel. Page size capped at 200; fetch /get/:email to obtain the full per-client payload for an edit/info modal. */
        get: operations["get_panel_api_clients_list_paged"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/get/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fetch one client by email, including the inbound IDs and external config IDs it is attached to. */
        get: operations["get_panel_api_clients_get_email"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/get": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Fetch one client by email, including the inbound IDs and external config IDs it is attached to.
         * @description Query-parameter alias for the path endpoint. Use email=. or email=.. to manage legacy reserved names without URL dot-segment normalization.
         */
        get: operations["get_panel_api_clients_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/get/subId/{subId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Fetch clients by subscription ID.
         * @description Matches the exact subscription ID and orders results by client ID. Returns an array of the same payloads as GET /clients/get/:email, since multiple clients can share a subscription ID. Includes disabled, expired and unattached clients. An unknown ID returns HTTP 200 with success:false, obj:null and a record-not-found message, matching the email lookup. Requires an admin token or a panel login session.
         */
        get: operations["get_panel_api_clients_get_subId_subId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/get/tgId/{tgId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fetch clients by Telegram user ID. Returns an array since multiple clients can share the same Telegram ID. */
        get: operations["get_panel_api_clients_get_tgId_tgId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/subLinks/lookup": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Look up current subscription identities for selected client emails.
         * @description Accepts up to 1,000 emails in a 1 MiB JSON body. Returns only id, email and subId for matching clients. Missing emails are omitted and repeated emails return a single row. Match each row against the original client ID before using its subscription ID.
         */
        post: operations["post_panel_api_clients_subLinks_lookup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/add": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a new client and attach it to one or more inbounds in a single call. Body is JSON. Per-protocol secrets are generated server-side when omitted, so callers can send only the universal fields.
         * @description Client email must not be exactly `.` or `..`. Existing reserved-name clients can be read, renamed to a valid name, or deleted using the query-parameter /get, /update and /del aliases. Fields the server fills in when they are omitted — a valid value sent by the caller is never overwritten. Re-adding an email that already exists, with its stored `subId`, reuses the stored `id`, `password`, `auth` and `secret` instead of minting new ones, so the identity stays in sync across its inbounds.
         *
         *     - **VLESS / VMess** — `id`, a fresh UUID
         *     - **Trojan** — `password`
         *     - **Shadowsocks** — `password`. On a `2022-blake3-*` inbound a supplied password that does not base64-decode to the key length of the cipher (16 or 32 bytes) is replaced by a generated key and the call still succeeds, so read the client back if you did not let the server pick. Legacy ciphers keep any non-empty password
         *     - **Hysteria** — `auth`
         *     - **mtproto** — `secret`, a FakeTLS secret derived from the fronting domain of the inbound, or from `www.cloudflare.com` when it has none
         *     - **WireGuard** — `privateKey` and `publicKey` when both are blank, or `publicKey` alone when only a `privateKey` was sent, plus `allowedIPs`: one free `/32` taken from the /24 the existing peers of that inbound already sit in, or from `10.0.0.0/24` when it has none
         *
         *     Accepted on the same body but never generated: `preSharedKey` and `keepAlive` (WireGuard), `adTag` (mtproto).
         *
         *     WireGuard is the only one of these that can fail. Allocation widens the search to the containing /16 before giving up with `inbound <id>: wireguard: no free address available in <scope>`, and an `allowedIPs` supplied by the caller is validated instead of allocated: `inbound <id>: wireguard: allowedIPs entry <entry> overlaps <address> used by another client` when its range overlaps an address or prefix a different client of that same inbound holds, or `... used by a client on <inbound>` when the holder sits on another WireGuard or AmneziaWG inbound. Ranges are compared, not strings, so `10.0.0.9/24` collides with `10.0.0.5/32`; a `/0` entry collides with every address of its family another client holds, and only a `0.0.0.0/0` or `::/0` default route that is already stored (legacy peers) keeps nobody out. Allocation likewise skips every address inside a prefix another client holds. The same validation runs on POST /panel/api/clients/{email}/attach, where a client that already carries an address brings it along.
         *
         *     An `inboundIds` entry that names no existing inbound rejects the whole call before anything is written. Past that, the inbounds are applied concurrently and independently: one that fails no longer stops the others, so a `success:false` response can still have created the client on the rest. Every error names the inbound it came from (`inbound 7: <message>`), and several failures are reported together, one per line. `limitHwid` is applied only when every inbound succeeded, so re-run the call after fixing the failure.
         *
         *     For node-backed inbounds, `obj.nodeResults` reports each affected node. `applied` means the direct peer acknowledged the change with no reported downstream work, `pending` means a locally saved change still needs reconciliation, and `failed` means a local inbound write failed. For several inbounds on one node, the least complete result is reported. `obj.nodePending` is true when any local change still needs reconciliation. The outer `success` continues to report local save success. `obj` is null when no node result is available.
         */
        post: operations["post_panel_api_clients_add"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/renewalPreview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Preview client auto-renewal dates without saving or resetting anything.
         * @description Uses the same calendar and catch-up calculation as auto-renew in the panel timezone. resetWeekday is 1 (Monday) to 7 (Sunday), 0 disables weekly mode; it cannot be combined with positive reset or resetDay. Existing resetDay takes precedence over reset. With expiryTime=0, calendar modes suggest a first cutoff but do not activate renewal. Negative expiryTime waits for first-use activation. resetMax and resetCount simulate the existing per-period allowance limit; the preview is informational and does not reserve an allowance or guarantee node availability.
         */
        post: operations["post_panel_api_clients_renewalPreview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/update/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Update an existing client by email. Changes propagate to every attached inbound. Body is the JSON client payload: omitted fields keep their current values, and an explicit zero, empty or null value clears a field, except as noted below.
         * @description An omitted `flow` leaves every attached inbound on its own flow. Send `"reverse": null` to remove the reverse tag. Credentials (`id`, `password`, `auth`, `secret`, `subId`) and WireGuard/AmneziaWG `allowedIPs` are never cleared: an empty value keeps the stored one. The inbounds are applied concurrently and independently: one that fails no longer stops the others. Every inbound error names the inbound it came from (`inbound 7: <message>`), and several failures are reported together, one per line. So a `success:false` response can still have applied the edit to the remaining inbounds. The client record is written after the inbounds, so a failure there is reported without an `inbound <id>:` prefix and leaves the inbound edits in place.
         *
         *     For node-backed inbounds, `obj.nodeResults` reports each affected node. `applied` means the direct peer acknowledged the change with no reported downstream work, `pending` means a locally saved change still needs reconciliation, and `failed` means a local inbound write failed. For several inbounds on one node, the least complete result is reported. `obj.nodePending` is true when any local change still needs reconciliation. The outer `success` continues to report local save success. `obj` is null when no node result is available.
         */
        post: operations["post_panel_api_clients_update_email"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Update an existing client by email. Changes propagate to every attached inbound. Body is the JSON client payload: omitted fields keep their current values, and an explicit zero, empty or null value clears a field, except as noted below.
         * @description Query-parameter alias for the path endpoint. Use email=. or email=.. to manage legacy reserved names without URL dot-segment normalization. An omitted `flow` leaves every attached inbound on its own flow. Send `"reverse": null` to remove the reverse tag. Credentials (`id`, `password`, `auth`, `secret`, `subId`) and WireGuard/AmneziaWG `allowedIPs` are never cleared: an empty value keeps the stored one. The inbounds are applied concurrently and independently: one that fails no longer stops the others. Every inbound error names the inbound it came from (`inbound 7: <message>`), and several failures are reported together, one per line. So a `success:false` response can still have applied the edit to the remaining inbounds. The client record is written after the inbounds, so a failure there is reported without an `inbound <id>:` prefix and leaves the inbound edits in place.
         *
         *     For node-backed inbounds, `obj.nodeResults` reports each affected node. `applied` means the direct peer acknowledged the change with no reported downstream work, `pending` means a locally saved change still needs reconciliation, and `failed` means a local inbound write failed. For several inbounds on one node, the least complete result is reported. `obj.nodePending` is true when any local change still needs reconciliation. The outer `success` continues to report local save success. `obj` is null when no node result is available.
         */
        post: operations["post_panel_api_clients_update"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/del/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete a client by email. Removes it from every attached inbound and drops its traffic record unless keepTraffic=1 is passed.
         * @description The inbounds are applied concurrently and independently: one that fails no longer stops the others. Every inbound error names the inbound it came from (`inbound 7: <message>`), and several failures are reported together, one per line. So a `success:false` response can still have removed the client from the remaining inbounds; the client record is kept in that case, so re-running the call retries exactly the leftovers. The record and traffic rows are dropped after the inbounds, so a failure there is reported without an `inbound <id>:` prefix and leaves the client already removed from every inbound.
         *
         *     For node-backed inbounds, `obj.nodeResults` reports each affected node. `applied` means the direct peer acknowledged the change with no reported downstream work, `pending` means a locally saved change still needs reconciliation, and `failed` means a local inbound write failed. For several inbounds on one node, the least complete result is reported. `obj.nodePending` is true when any local change still needs reconciliation. The outer `success` continues to report local save success. `obj` is null when no node result is available. Node sync requests with deleteOutcome=1 and the X-3x-Master-Push header receive an explicit deleteOutcome. Applied and verified_absent acknowledge convergence. Pending keeps the operation queued while runtime or downstream cleanup remains unverified.
         */
        post: operations["post_panel_api_clients_del_email"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/del": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete a client by email. Removes it from every attached inbound and drops its traffic record unless keepTraffic=1 is passed.
         * @description Query-parameter alias for the path endpoint. Use email=. or email=.. to manage legacy reserved names without URL dot-segment normalization. The inbounds are applied concurrently and independently: one that fails no longer stops the others. Every inbound error names the inbound it came from (`inbound 7: <message>`), and several failures are reported together, one per line. So a `success:false` response can still have removed the client from the remaining inbounds; the client record is kept in that case, so re-running the call retries exactly the leftovers. The record and traffic rows are dropped after the inbounds, so a failure there is reported without an `inbound <id>:` prefix and leaves the client already removed from every inbound.
         *
         *     For node-backed inbounds, `obj.nodeResults` reports each affected node. `applied` means the direct peer acknowledged the change with no reported downstream work, `pending` means a locally saved change still needs reconciliation, and `failed` means a local inbound write failed. For several inbounds on one node, the least complete result is reported. `obj.nodePending` is true when any local change still needs reconciliation. The outer `success` continues to report local save success. `obj` is null when no node result is available. The node sync deleteOutcome option works the same as on the path endpoint.
         */
        post: operations["post_panel_api_clients_del"];
        /**
         * Apply a client delete against the receiver record previously identified by a node push.
         * @description Requires the authenticated node push header and the binding returned by GET /clients/get. Replays retain the original record ID. Record ID zero requests absence verification only.
         */
        delete: operations["delete_panel_api_clients_del"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/retireReplica": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Conditionally retire an unattached master-owned replica matching the frozen original identity and master GUID.
         * @description Internal node-sync endpoint. Requires the authenticated node push header and verifies durable upstream ownership, frozen client identity, zero surviving memberships, and runtime absence before retiring the replica row. Independently owned, imported, locally claimed, changed, or attached clients are retained with a typed conflict outcome.
         */
        post: operations["post_panel_api_clients_retireReplica"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/{email}/attach": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Attach an existing client to one or more additional inbounds. Body is JSON.
         * @description A WireGuard client brings its stored `allowedIPs` into the new inbound instead of being given a fresh address, so the call fails with `inbound <id>: wireguard: allowedIPs entry <entry> overlaps <address> used by another client` when its range overlaps an address or prefix a different client of the target inbound holds. Free the address on that inbound first — see POST /panel/api/clients/add for the full rule. Inbounds are applied independently, so the remaining ones are still attached and a `success:false` response can be partial.
         *
         *     For node-backed inbounds, `obj.nodeResults` reports each affected node. `applied` means the direct peer acknowledged the change with no reported downstream work, `pending` means a locally saved change still needs reconciliation, and `failed` means a local inbound write failed. For several inbounds on one node, the least complete result is reported. `obj.nodePending` is true when any local change still needs reconciliation. The outer `success` continues to report local save success. `obj` is null when no node result is available.
         */
        post: operations["post_panel_api_clients_email_attach"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/{email}/detach": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Detach a client from one or more inbounds without deleting the client.
         * @description The inbounds are applied concurrently and independently: one that fails no longer stops the others. Every inbound error names the inbound it came from (`inbound 7: <message>`), and several failures are reported together, one per line. So a `success:false` response can still have detached the remaining inbounds. Detach writes nothing beyond the inbounds, so every error carries the prefix.
         *
         *     For node-backed inbounds, `obj.nodeResults` reports each affected node. `applied` means the direct peer acknowledged the change with no reported downstream work, `pending` means a locally saved change still needs reconciliation, and `failed` means a local inbound write failed. For several inbounds on one node, the least complete result is reported. `obj.nodePending` is true when any local change still needs reconciliation. The outer `success` continues to report local save success. `obj` is null when no node result is available.
         */
        post: operations["post_panel_api_clients_email_detach"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/{email}/externalLinks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Replace a client's external links and external subscriptions. Sends the full set; the server replaces all rows. Disabled rows stay saved for editing but are not emitted in generated subscriptions. The owning client's disabled or expired state also stops these rows from being emitted on future subscription fetches; credentials already imported by an app remain valid until the external provider revokes them. */
        post: operations["post_panel_api_clients_email_externalLinks"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/wireguardDevices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List WireGuard devices and their per-inbound addresses.
         * @description The original credentials remain the primary device. Additional devices share their parent client email, traffic quota, expiry and enable state. Keep each device configuration on one device. Device-specific subscriptions use the existing subscription URL with the wgDevice query parameter set to the device ID.
         */
        get: operations["get_panel_api_clients_wireguardDevices"];
        put?: never;
        /**
         * Create a WireGuard device on every attached WireGuard inbound.
         * @description Keys are generated once and each inbound allocates an available tunnel address. All inbounds commit together. The default limit is 5 devices including primary.
         */
        post: operations["post_panel_api_clients_wireguardDevices"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/wireguardDevices/limit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Set the maximum number of WireGuard devices.
         * @description The limit includes primary and disabled devices. Choose 1 to 32. Values below the current device count are rejected.
         */
        put: operations["put_panel_api_clients_wireguardDevices_limit"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/wireguardDevices/{deviceId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete an additional WireGuard device and release its address.
         * @description The device is removed from every attached WireGuard inbound. Its previously downloaded configuration loses access after the configuration is applied.
         */
        delete: operations["delete_panel_api_clients_wireguardDevices_deviceId"];
        options?: never;
        head?: never;
        /**
         * Rename or enable a WireGuard device.
         * @description The primary device is managed through the parent client. Disabled additional devices retain their reserved addresses.
         */
        patch: operations["patch_panel_api_clients_wireguardDevices_deviceId"];
        trace?: never;
    };
    "/panel/api/clients/resetAllTraffics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reset the up/down counters for every client globally. Quotas and expiry are not affected. Triggers an Xray restart if any counter actually moved. */
        post: operations["post_panel_api_clients_resetAllTraffics"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/delDepleted": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete every client whose traffic quota is exhausted (used >= total, when reset is disabled) or whose expiry has passed. Returns the deleted count and triggers an Xray restart when any client was on a running inbound. */
        post: operations["post_panel_api_clients_delDepleted"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/delOrphans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete every client that is not attached to any inbound, along with its traffic record, IP log, HWID devices, and external links. Useful for clearing clients left unattached after their inbounds were removed. Returns the deleted count. Cannot be undone. */
        post: operations["post_panel_api_clients_delOrphans"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/unattachedAudit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read-only bounded keyset audit of unattached client records classified by durable provenance.
         * @description Returns redacted per-client provenance diagnostics (no raw emails or credentials) and aggregate reason counts, separating unknown historical unattached rows from proven managed replicas, sync-orphan marks, and explicit local/imported records.
         */
        get: operations["get_panel_api_clients_unattachedAudit"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return every client as a {client, inboundIds, traffic} array — the shape /import accepts — so the payload round-trips straight back through /import. traffic carries the usage counters (up, down, resetCount, lastOnline, lastSubFetch) and is omitted for a client with no traffic row; the quota itself stays in client.totalGB. Clients with no inbound attachment are included with an empty inboundIds list. The UI shows this in a CodeMirror viewer (copy / download); programmatic callers get the array in obj. */
        get: operations["get_panel_api_clients_export"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Import clients from a JSON body { "data": "<json>" }, where data is a string-encoded array produced by /export ([{client, inboundIds, traffic}]). Items with inboundIds are created and attached to those inbounds; items with an empty inboundIds list are restored as unattached client records. An optional traffic object restores the usage counters, only for clients this import creates. Existing emails are never overwritten — they are returned in skipped, and their live counters are left untouched. Triggers a single Xray restart at the end if any target inbound was running; a failure while restoring counters still reports success=false after the clients were created. */
        post: operations["post_panel_api_clients_import"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/bulkAdjust": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Shift expiry and/or traffic quota for many clients in one call. addDays/addBytes may be negative. Clients with unlimited expiry (expiryTime=0) or unlimited traffic (totalGB=0) are skipped for the corresponding field — bulk extend never converts unlimited to limited. A client that was auto-disabled solely because it was depleted (expired or over quota) is automatically re-enabled — locally and on its node — when the adjustment lifts it out of depletion; a manually-disabled or still-depleted client is left disabled. The optional flow directive sets the XTLS flow on every client: "none" clears it, "xtls-rprx-vision"/"xtls-rprx-vision-udp443" set it where the inbound supports it (omit or "" to leave it unchanged). The optional limitHwid sets maximum registered devices (0 = unlimited). The optional adTag sets MTProto Telegram sponsor channel ("none" clears). Alternatively, send externalLinks to append external share links and http(s) subscriptions to each selected client in one transaction. This mode cannot be combined with other adjustments. Existing entries, metadata, and ordering are preserved. Duplicates match (kind, value) per client, including repeated input rows; the first entry wins. Missing clients are not written and appear in skipped. externalLinks.added counts inserted rows, externalLinks.skipped counts duplicate rows across found clients, externalLinks.errors counts missing clients, and adjusted counts clients receiving at least one new row. Validation or database failure aborts the whole append without writes. Repeating an append is idempotent and does not restart Xray.
         * @description For node-backed changes, the result can include obj.nodeResults and obj.nodePending alongside the bulk counts and per-email results. A direct acknowledgment with downstream work pending still allows the batch to continue. Send emails for explicit clients or group for server-resolved members. Optionally send an unfiltered remove scopeToken from clientPage to reject stale membership while excluding clients created after the scope was frozen. Clients are checked before their first write. If a client changes groups after its first commit, the adjustment continues for the same client identity. Group responses include skippedCount and at most 20 representative skip records.
         */
        post: operations["post_panel_api_clients_bulkAdjust"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/bulkEnable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Enable many clients in one call. Emails are grouped by inbound and applied with a single read-modify-write per inbound; the running Xray (local or remote node) is updated to add each user. Note that enabling a client whose quota is exhausted or whose expiry has passed only flips the flag — the traffic loop will disable it again on the next tick. Returns the changed count and per-email skip reasons.
         * @description For node-backed changes, the result can include obj.nodeResults and obj.nodePending alongside the bulk counts and per-email results. A direct acknowledgment with downstream work pending still allows the batch to continue.
         */
        post: operations["post_panel_api_clients_bulkEnable"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/bulkDisable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Disable many clients in one call. Emails are grouped by inbound and applied with a single read-modify-write per inbound; the running Xray (local or remote node) is updated to remove each user. Returns the changed count and per-email skip reasons.
         * @description For node-backed changes, the result can include obj.nodeResults and obj.nodePending alongside the bulk counts and per-email results. A direct acknowledgment with downstream work pending still allows the batch to continue.
         */
        post: operations["post_panel_api_clients_bulkDisable"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/bulkDel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete clients identified by emails or by a server-resolved group. Set keepTraffic to retain client counters.
         * @description For node-backed changes, the result can include obj.nodeResults and obj.nodePending alongside the bulk counts and per-email results. A direct acknowledgment with downstream work pending still allows the batch to continue. For group deletion, an unfiltered remove scopeToken from clientPage rejects stale membership before planning. Clients that leave the scope during the operation are skipped. Group responses include skippedCount and at most 20 representative skip records.
         */
        post: operations["post_panel_api_clients_bulkDel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/bulkCreate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create many clients in one call. Use subIdPrefix to generate a subscription ID with an independent cryptographically random suffix. Omit client.subId or leave it empty on that item. The result includes per-email skip reasons.
         * @description For node-backed changes, the result can include obj.nodeResults and obj.nodePending alongside the bulk counts and per-email results. A direct acknowledgment with downstream work pending still allows the batch to continue.
         */
        post: operations["post_panel_api_clients_bulkCreate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups/bulkAdd": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Move clients into a group and update every owning inbound's settings in the same transaction.
         * @description Send one of emails, inboundId, or selection with the target group. Emails and inboundId can create the group. A picker selection targets an existing group and excludes current members. Explicit selections use clientIds. Frozen selections use scopeToken, the original search and up to 1,000 excludedClientIds. A stale selection makes no changes.
         */
        post: operations["post_panel_api_clients_groups_bulkAdd"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups/bulkRemove": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Clear group membership and preserve the clients. Use either emails or a selection scoped to the named group.
         * @description Explicit selections use clientIds. Frozen selections use scopeToken, the original search and up to 1,000 excludedClientIds. Only members of the selected group are eligible. A stale selection makes no changes.
         */
        post: operations["post_panel_api_clients_groups_bulkRemove"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/bulkAttach": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Attach many existing clients to many inbounds in one call. Each client keeps its identity (email/UUID/password/subId) and a shared traffic row; all clients are added to a target inbound in a single AddInboundClient call. Clients already present on a target are reported under skipped. Explicit email requests return per-email lists. Alternatively submit selection with explicit clientIds or a frozen allMatching scopeToken plus excludedClientIds and the search and group it was frozen under. Scoped requests start a background job and return {jobId}. Poll GET /bulkAttach/:id for counts or a stale-selection error. Newer IDs stay outside the frozen scope. Changes to the frozen membership are rejected before applying changes. Triggers a single Xray restart if any target inbound was running.
         * @description For node-backed changes, the result can include obj.nodeResults and obj.nodePending alongside the bulk counts and per-email results. A direct acknowledgment with downstream work pending still allows the batch to continue.
         */
        post: operations["post_panel_api_clients_bulkAttach"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/bulkAttach/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Poll a scoped attachment job. The result contains counts per target (attached, skipped, errors); an operation failure sets error instead. Completed results are retained for up to 15 minutes in the running panel process. */
        get: operations["get_panel_api_clients_bulkAttach_id"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/detachCandidates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read up to 100 clients currently attached to one inbound. Search matches email or comment. The response includes filtered and attached totals, and marks candidates belonging to an optional frozen scope. */
        get: operations["get_panel_api_clients_detachCandidates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/detachCandidates/freeze": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Freeze up to 100,000 current memberships of one inbound and return their count and an opaque token. Search does not narrow this selection. Tokens expire after 15 minutes and are held in a bounded in-memory history. */
        post: operations["post_panel_api_clients_detachCandidates_freeze"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/bulkDetach": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Detach client memberships while keeping records and traffic. Legacy email requests accept multiple inbounds and return detached/skipped/errors lists. Scoped requests take exactly one inbound and either explicit clientIds or a frozen allMatching scopeToken with excludedClientIds. Supply a requestId UUID and reuse it with the same payload when retrying. The scoped response is {jobId}. Poll GET /bulkDetach/:id for progress and counts. Changed memberships are skipped and newly attached clients stay outside a frozen scope.
         * @description For node-backed changes, the result can include obj.nodeResults and obj.nodePending alongside the bulk counts and per-email results. A direct acknowledgment with downstream work pending still allows the batch to continue.
         */
        post: operations["post_panel_api_clients_bulkDetach"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/bulkDetach/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Poll a scoped detachment job. A completed result reports detached, skipped and failed client counts and whether node reconciliation is pending. Jobs are retained in a bounded in-memory history for up to 15 minutes after completion. */
        get: operations["get_panel_api_clients_bulkDetach_id"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/bulkResetTraffic": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Zero up/down counters for many clients in one call. Loops the single-reset path so each client its quota had disabled is re-enabled across its attached inbounds and pushed to Xray/remote nodes; a client disabled by hand stays disabled. Returns the count of successfully reset clients. */
        post: operations["post_panel_api_clients_bulkResetTraffic"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List all client groups with their member counts and the host groups bound to each. Merges persisted groups (rows in client_groups, including empty placeholders) with the distinct group_name values currently set on clients. Sorted alphabetically (case-insensitive). */
        get: operations["get_panel_api_clients_groups"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups/{name}/hosts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Replace the host groups attached to a client group. Clients in this group receive the bound host groups instead of the inbound default host pool; other clients are unaffected. An empty array clears the bindings. Returns the saved host group IDs. */
        post: operations["post_panel_api_clients_groups_name_hosts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups/clientPage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Page through group candidates, members or subscription IDs. Pages are one-based with a fixed size of 100 and an exact total.
         * @description Add mode excludes current members. Remove mode selects current members. Links mode selects members with a subscription ID. Search matches email, comment and group. freeze=true returns only the matching count, a scope token and the maximum ID for an add or remove selection. For subsequent pages, send maxId and scopeSearch to mark rows inside the frozen filter.
         */
        get: operations["get_panel_api_clients_groups_clientPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups/subLinks/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Stream all subscription links for a group as tab-separated text. Each row has an email and regular link, followed by a JSON link when enabled. */
        get: operations["get_panel_api_clients_groups_subLinks_export"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups/{name}/emails": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return just the email list of clients that currently belong to the given group. Useful for fanning a single bulk action over an entire group without round-tripping the full client list. */
        get: operations["get_panel_api_clients_groups_name_emails"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create a new group, optionally with host rules bound to it. The group becomes selectable in client forms and the filter drawer even before any client is added to it. Host group IDs are validated before the group is created. Errors if a group with the same name already exists. */
        post: operations["post_panel_api_clients_groups_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups/rename": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Rename a group and optionally replace its host rules in one transaction. The new name is applied to the client_groups row AND propagated to every matching client (both clients.group_name and the client entry inside every owning inbound's settings JSON). Omit hostGroupIds to leave the bindings unchanged; send an empty array to clear them. Returns the number of clients whose label was updated. */
        post: operations["post_panel_api_clients_groups_rename"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Remove a group. Deletes the client_groups row and clears the group label from every matching client (both clients.group_name and the inbound settings JSON). The clients themselves are NOT deleted — use /bulkDel after filtering by group for that. Returns the count of clients whose label was cleared. */
        post: operations["post_panel_api_clients_groups_delete"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/groups/resetTraffic": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reset only the group-level traffic counter shown on the groups page. Snapshots the current up/down sum of the group's members as a baseline so the group total reads zero, while leaving each client's own counters (and their quotas) untouched. No Xray restart is triggered. Creates the client_groups row if the group exists only as a derived label. */
        post: operations["post_panel_api_clients_groups_resetTraffic"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/resetTraffic/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Zero out a single client’s up/down counters. Re-enables a client its quota had disabled across every attached inbound and pushes the change to Xray (or the remote node) so depleted users can connect again immediately; a client disabled by hand stays disabled. */
        post: operations["post_panel_api_clients_resetTraffic_email"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/updateTraffic/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Manually adjust a client’s upload + download counters. Useful for migrations from external accounting systems. */
        post: operations["post_panel_api_clients_updateTraffic_email"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/ips/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** List source IPs that have connected with the given client’s credentials. Returns an array of "ip (timestamp)" strings. */
        post: operations["post_panel_api_clients_ips_email"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/clearIps/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reset the recorded IP list for a client. */
        post: operations["post_panel_api_clients_clearIps_email"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/hwids/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** List registered HWID devices for a client with a short fingerprint and a blocked flag. Bans are scoped to the subscription ID shared by the client. Full hashes are not exposed. */
        post: operations["post_panel_api_clients_hwids_email"];
        /** Clear unblocked HWID registrations for a client so devices can register again. Blocked devices and their bans are preserved. */
        delete: operations["delete_panel_api_clients_hwids_email"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/hwids/{email}/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove a single unblocked HWID device by its id, freeing one slot under the HWID limit. A blocked device must be unblocked before it can be removed. */
        delete: operations["delete_panel_api_clients_hwids_email_id"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/hwids/{email}/{id}/block": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Block or unblock one device for the client subscription. Send an explicit boolean blocked value. A ban denies subscription bodies for that HWID even with limitHwid=0, does not consume a device slot, and survives clearing devices or changing the limit. It does not revoke copied credentials or identify requests with a different or missing HWID. */
        post: operations["post_panel_api_clients_hwids_email_id_block"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/onlines": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** List the emails of currently connected clients (last seen within the heartbeat window), deduped across every node. */
        post: operations["post_panel_api_clients_onlines"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/onlinesByGuid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Online client emails grouped by the panelGuid of the node that physically hosts each client. The local panel uses its own GUID; each node (at any depth in a chain) uses its GUID. An empty list means the node reported no online clients. An absent GUID means there is no usable report. */
        post: operations["post_panel_api_clients_onlinesByGuid"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/clientIpsByGuid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Per-client source IPs grouped by the panelGuid of the node that observed them. Lets the central panel attribute and enforce per-client IP limits using the real visitor IPs each node sees, instead of the address of the intermediate panel it syncs through. */
        post: operations["post_panel_api_clients_clientIpsByGuid"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/activeInbounds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Inbound tags that carried traffic within the heartbeat window, grouped by the hosting node's panelGuid. Use with onlinesByGuid to scope online counts. An empty list means no active tags, an absent GUID means there is no usable report, and null means a confirmed legacy node lacks the activity endpoint. The reserved NUL tag (U+0000) marks a partial report. Inbounds whose tags are absent remain unknown. */
        post: operations["post_panel_api_clients_activeInbounds"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/lastOnline": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Map of client email → last-seen unix timestamp. */
        post: operations["post_panel_api_clients_lastOnline"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/traffic/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Traffic counters for a client identified by email. */
        get: operations["get_panel_api_clients_traffic_email"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/usageHistory/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Usage and change history for one client, behind the edit modal's history button. lifetimeUp/lifetimeDown are every archived window plus the client's live counters; currentUp/currentDown are the still-open window. windows lists the closed cycles, newest first (reason: reset | renew | earlier): one is archived whenever a traffic reset or an auto-renewal zeroes the client's counters, the newest 100 are kept and older ones are folded into a single earlier row, so the lifetime total does not change. nodes is the per-node upload/download accumulated since the last reset. changes is the metadata change log, newest first, capped at the newest 200 rows: one row per changed field (subId, expiry, dataLimit, enable, limitIp, limitHwid, adTag, group, renewalPlan) and a name row for a rename; source is panel | tgbot | auto-renew. A renamed client keeps its history under the new email. The history belongs to the client: once the client is deleted, its history is removed within five minutes. Requires an admin token or a panel login session. */
        get: operations["get_panel_api_clients_usageHistory_email"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/subLinks/{subId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return every protocol URL (vless://, vmess://, trojan://, ss://, hysteria://, hy2://) for clients matching the subscription ID. Same result set as the configured subPath endpoint, but as a JSON array — no base64. When an inbound has streamSettings.externalProxy set, one URL is emitted per external proxy. Empty array when the subId has no enabled clients. */
        get: operations["get_panel_api_clients_subLinks_subId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/subscription/download/{subId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Render a client subscription payload through the panel origin using the active subscription server so browser downloads avoid cross-origin and mixed-content blocking; the format selector chooses the raw subscription, JSON, or Clash payload. */
        get: operations["get_panel_api_clients_subscription_download_subId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/happLink/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Generate a fresh Happ crypt5 link locally from the current client subscription URL when Happ link generation is enabled. The panel applies a resource limit of 8192 UTF-8 bytes to the source URL; this is not a Happ client maximum. Longer sources return success: false with msg: happ_source_too_long and obj: null. The source URL is not sent to a generation provider, and the result is not stored or reused. */
        post: operations["post_panel_api_clients_happLink_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/clients/links/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return every URL for one client across all attached inbounds, one per advertised endpoint: the managed hosts of the inbound, else its streamSettings.externalProxy entries, else its own address. Supported protocols: vmess, vless, trojan, shadowsocks, hysteria, mtproto. Protocols without a URL form (socks, http, mixed, wireguard, dokodemo, tunnel) contribute nothing. */
        get: operations["get_panel_api_clients_links_email"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List every configured node with its connection details, health, and last heartbeat patch. */
        get: operations["get_panel_api_nodes_list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read the local panel, unique fleet client counts and sampled remote host telemetry. */
        get: operations["get_panel_api_nodes_overview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/mtls/ca": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** This panel's node-auth CA certificate (public, PEM) to paste into a node's mTLS trust setting. Lazily mints the CA and the master client cert on first call. Pair with setting tlsVerifyMode=mtls on the node. */
        post: operations["post_panel_api_nodes_mtls_ca"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/mtls/trustCA": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The stored CA certificate bundle this panel trusts for incoming node-API client certificates. caCert is empty while none is trusted. */
        get: operations["get_panel_api_nodes_mtls_trustCA"];
        put?: never;
        /** Set the CA certificate this panel trusts for incoming node-API client certificates (this panel acting as a node). Paste the managing panel's CA (from nodes/mtls/ca). An empty caCert disables it. A non-empty value must be a PEM certificate. Applied on the next panel restart. */
        post: operations["post_panel_api_nodes_mtls_trustCA"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/mtls/reloadClient": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Validate the stored master mTLS client credential and invalidate cached transports. Each transport closes its old idle pool and rebuilds with the rotated certificate before its next request. */
        post: operations["post_panel_api_nodes_mtls_reloadClient"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fetch a single node by ID. */
        get: operations["get_panel_api_nodes_get_id"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/webCert/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fetch a node's own web TLS certificate/key file paths (proxied to the node). Used by the inbound form's "Set Cert from Panel" so a node-assigned inbound gets paths that exist on the node, not the central panel. */
        get: operations["get_panel_api_nodes_webCert_id"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/add": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Register a new remote node. Provide its URL, write-only apiToken, and optional remark / allowPrivateAddress flag. Responses expose hasApiToken only. */
        post: operations["post_panel_api_nodes_add"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/update/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Replace a node’s connection details. apiToken is write-only: omit it or send an empty string to keep the stored token; set clearApiToken=true to clear it. enable also keeps its value when omitted. Every other field left out is reset to its default, tlsVerifyMode, pinnedCertSha256, inboundSyncMode, inboundTags and outboundTag included, so send back what nodes/get returned. */
        post: operations["post_panel_api_nodes_update_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/del/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete a node. Inbounds bound to it are not auto-migrated. */
        post: operations["post_panel_api_nodes_del_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/setEnable/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Pause or resume traffic sync with this node. */
        post: operations["post_panel_api_nodes_setEnable_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Probe a node without saving it. Uses the body as connection details and returns the same heartbeat snapshot a registered node would have. */
        post: operations["post_panel_api_nodes_test"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/certFingerprint": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Connect to the node over HTTPS without verifying its certificate and return the leaf certificate's SHA-256 (base64). Used by the Add/Edit Node dialog to fetch and pin a self-signed certificate. Uses the same body as /test. */
        post: operations["post_panel_api_nodes_certFingerprint"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/inbounds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Use unsaved node connection details to list the remote inbounds available for selective import. */
        post: operations["post_panel_api_nodes_inbounds"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/probe/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Probe an existing node, updating its cached health state. */
        post: operations["post_panel_api_nodes_probe_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/restartXray/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restart Xray on one enabled, directly configured node. Active Xray connections are interrupted. Uses the node runtime and accepts admin, node-admin or node-sync credentials on the node. A stale heartbeat does not prevent the request. */
        post: operations["post_panel_api_nodes_restartXray_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/restartPanel/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Request a restart of the panel and subscription services on one enabled, directly configured node. Requires admin or node-admin credentials on the node; mTLS requires an explicit node-admin bearer token. Success acknowledges scheduling, before the three-second restart delay. A stale heartbeat does not prevent the request. Older nodes may reject node-admin access until upgraded. */
        post: operations["post_panel_api_nodes_restartPanel_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/updatePanel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Trigger the official panel self-updater on each given node (downloads the latest release and restarts). Only enabled, online nodes are updated; offline/disabled ones are reported as skipped. Prefer "channel": "preserve" (keep each node’s live installed track, stable or dev), "stable" (explicit stable override for this run), or "dev" (explicit dev-latest override for this run); "channel" cannot be combined with "dev" and requires panel v3.4.1+ or a dev+<commit> build on the target. For legacy callers that omit "channel", omitting "dev" or passing "dev": false/null preserves omission (each node follows its own saved setting), while "dev": true requests the dev channel. Returns a per-node result list. */
        post: operations["post_panel_api_nodes_updatePanel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/routing": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read the shared routing rules this panel keeps on its selected nodes. rules is the list as edited, including disabled rules and comments. hash names the enabled rules: a node is in sync when its routingHash equals it and its routingError is empty. */
        get: operations["get_panel_api_nodes_routing"];
        put?: never;
        /** Replace the shared routing rules and the set of nodes that must hold them. The node sync job delivers the enabled rules to every selected node, retries nodes that are offline or refuse them, and removes the rules from nodes that left the set. On a node the rules run right after its stats rule and before its own rules. A rule cannot use inboundTag, and its outboundTag or balancerTag must exist on each selected node. Delivery needs an admin or node-admin token on the node. Each node reports the outcome in routingHash and routingError. */
        post: operations["post_panel_api_nodes_routing"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/history/{id}/{metric}/{bucket}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Aggregated metric history for a node — same shape as /server/history, scoped to one node. */
        get: operations["get_panel_api_nodes_history_id_metric_bucket"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/nodes/pendingDeletes/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Read-only, keyset-paginated diagnostics for pending and quarantined client deletions on one directly enrolled node.
         * @description Read-only POST using a JSON body so sensitive client email cursors stay out of URLs and HTTP request logs, and stored cursors of any length round-trip within the existing 10 MiB global request body limit. Admin session (with normal CSRF protection) or admin API token only (Cache-Control: no-store). Reads only the local pending-delete queue without triggering node RPCs, Xray inventory probes, or queue mutations. Deployment-controlled reverse proxies must not log request bodies for this route.
         */
        post: operations["post_panel_api_nodes_pendingDeletes_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List every host across all inbounds, grouped by inbound then ordered by sort order. */
        get: operations["get_panel_api_hosts_list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/raw": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List every host row with its numeric id, for id-based pickers such as the per-client host rule override. */
        get: operations["get_panel_api_hosts_raw"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/get/{groupId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fetch a single host group by Group ID. */
        get: operations["get_panel_api_hosts_get_groupId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/byInbound/{inboundId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fetch one inbound's hosts, grouped by host group. */
        get: operations["get_panel_api_hosts_byInbound_inboundId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/tags": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Distinct, sorted set of tags used across all hosts. */
        get: operations["get_panel_api_hosts_tags"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/add": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create a host group on inbounds. */
        post: operations["post_panel_api_hosts_add"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/update/{groupId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Replace a host group’s content. */
        post: operations["post_panel_api_hosts_update_groupId"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/del/{groupId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete a host group. */
        post: operations["post_panel_api_hosts_del_groupId"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/setEnable/{groupId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Enable or disable a host group. */
        post: operations["post_panel_api_hosts_setEnable_groupId"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/reorder": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Set host group sort order by the position of each groupId in the array. IDs must be unique and refer to existing groups; omitted groups follow in their previous order. */
        post: operations["post_panel_api_hosts_reorder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/bulk/add": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add a host group to inbounds (same as /add). */
        post: operations["post_panel_api_hosts_bulk_add"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/bulk/setEnable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Enable or disable many host groups in one call. */
        post: operations["post_panel_api_hosts_bulk_setEnable"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/hosts/bulk/del": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete many host groups in one call. */
        post: operations["post_panel_api_hosts_bulk_del"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/realityWatch/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Status of every watched inbound: current target, spares, last check and the switch history. */
        get: operations["get_panel_api_realityWatch_list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/realityWatch/status/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Status of one REALITY inbound. */
        get: operations["get_panel_api_realityWatch_status_id"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/realityWatch/save/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Set the spare targets (host[:port], in order of preference, at most 10; the current target is dropped) and whether a dead target is replaced automatically. */
        post: operations["post_panel_api_realityWatch_save_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/realityWatch/switch/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Move the inbound to this target now and return its new status. Refused for a node inbound, or unless the target passes the server check and a real REALITY connection. Only target and serverNames change, plus any Hosts of this inbound that pin an old server name. */
        post: operations["post_panel_api_realityWatch_switch_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/realityWatch/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Check a target from this server and through a real REALITY connection; feasible is false with a reason when either fails. */
        post: operations["post_panel_api_realityWatch_test"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/backuptotgbot": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Send a fresh DB backup to every Telegram chat configured as an admin recipient. No body, no params. */
        post: operations["post_panel_api_backuptotgbot"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/mcp": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Always answers 405 Method Not Allowed. The MCP server is stateless and has no server-to-client event stream; MCP clients probe for one after initialize and take the 405 as "none offered". */
        get: operations["get_panel_api_mcp"];
        put?: never;
        /** Stateless streamable-HTTP MCP endpoint (JSON-RPC 2.0). Exposes panel tools for inbounds, clients, server, Xray, nodes, hosts and settings; each tool call runs the matching /panel/api route with the caller’s credentials. Off by default: answers 404 until the MCP server is enabled under Settings → Security → API Token. */
        post: operations["post_panel_api_mcp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/all": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Return every panel setting: web server, Telegram bot, subscription, security, LDAP. The full JSON blob that the Settings page edits. */
        post: operations["post_panel_api_setting_all"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/defaultSettings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Return the computed default settings based on the request host. Useful to preview what a fresh install would use. */
        post: operations["post_panel_api_setting_defaultSettings"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/factoryDefaults": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Return the shipped (factory) default value per browser-safe setting key, so clients can tell a stored value apart from the default it would fall back to. Per-install material (secret, panelGuid, mTLS keys) and credential fields are never included. */
        post: operations["post_panel_api_setting_factoryDefaults"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Persist every setting at once. The body mirrors the shape returned by /all. Invalid values (bad ports, missing cert pairs, etc.) are rejected before write. */
        post: operations["post_panel_api_setting_update"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/validateRegex": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Validate any regular expression with the backend Go RE2 compiler without saving it. */
        post: operations["post_panel_api_setting_validateRegex"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/updateUser": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Change the panel admin username and password. Requires the current credentials for verification. The session is refreshed with the new values on success. */
        post: operations["post_panel_api_setting_updateUser"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/restartPanel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Restart the entire 3x-ui process after a 3-second grace period. The connection drops immediately; the panel comes back online ~5-10 seconds later.
         * @description The answer names the listener that took the call (port, tls) and the one the restarted panel opens (nextPort, nextTls), with XUI_PORT and an unloadable certificate pair already applied. A client reaching the panel through a proxy or a port mapping compares port and tls with the address it used, and follows a change only where they match.
         */
        post: operations["post_panel_api_setting_restartPanel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/testSmtp": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Test SMTP connection with stage-by-stage reporting (connect, auth, send). Returns structured result with stage and message. */
        post: operations["post_panel_api_setting_testSmtp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/testTgBot": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Test Telegram bot connection by sending a test message to the configured chat. */
        post: operations["post_panel_api_setting_testTgBot"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/tgBotCapabilities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Report what the configured bot can do. Inline mode is a BotFather switch, so the panel warns when it is off. */
        post: operations["post_panel_api_setting_tgBotCapabilities"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/testDiscord": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Test Discord bot connection by sending a test embed to the configured channel. */
        post: operations["post_panel_api_setting_testDiscord"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/testWechat": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Send a text test notification using the saved WeChat destination. Supports WeCom group robots and compatible personal WeChat webhook gateways. Requires WeChat notifications to be enabled. */
        post: operations["post_panel_api_setting_testWechat"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/getDefaultJsonConfig": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return the built-in default Xray JSON config template that ships with this panel version. */
        get: operations["get_panel_api_setting_getDefaultJsonConfig"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/apiTokens": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List every API token, enabled or not. The token value is never returned — only metadata. */
        get: operations["get_panel_api_setting_apiTokens"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/apiTokens/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Mint a scoped API token. The server-generated plaintext is returned only once and stored as a hash. */
        post: operations["post_panel_api_setting_apiTokens_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/apiTokens/delete/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Permanently delete a token. Any caller using it stops authenticating immediately. */
        post: operations["post_panel_api_setting_apiTokens_delete_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/setting/apiTokens/setEnabled/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Toggle a token enabled/disabled without deleting it. Disabled tokens are rejected by checkAPIAuth on the next request. */
        post: operations["post_panel_api_setting_apiTokens_setEnabled_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Return the Xray config template (JSON string), available inbound tags, client reverse tags, and the configured outbound test URL in one response. */
        post: operations["post_panel_api_xray"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/getDefaultJsonConfig": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return the built-in default Xray config shipped with the panel (identical to /panel/api/setting/getDefaultJsonConfig). */
        get: operations["get_panel_api_xray_getDefaultJsonConfig"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/getOutboundsTraffic": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return traffic statistics for every outbound. Each outbound shows up/down/total counters. */
        get: operations["get_panel_api_xray_getOutboundsTraffic"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/getXrayResult": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return the most recent Xray process stdout/stderr output. Useful to check for startup errors or runtime warnings. */
        get: operations["get_panel_api_xray_getXrayResult"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Save the Xray JSON config template and optionally the outbound test URL. Both are sent as form fields. */
        post: operations["post_panel_api_xray_update"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/warp/{action}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Manage Cloudflare Warp integration. The action parameter selects the operation. */
        post: operations["post_panel_api_xray_warp_action"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/nord/{action}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Manage NordVPN integration. The action parameter selects the operation. */
        post: operations["post_panel_api_xray_nord_action"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/pia/{action}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Manage PIA WireGuard integration. The action parameter selects the operation. */
        post: operations["post_panel_api_xray_pia_action"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/openvpnPreflight": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Inspect and validate one managed OpenVPN profile without saving it or opening a tunnel. The report contains redacted findings. Save validates the profile again. */
        post: operations["post_panel_api_xray_openvpnPreflight"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/reconnectOpenVPN": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reconnect an applied, panel-managed OpenVPN outbound by tag. */
        post: operations["post_panel_api_xray_reconnectOpenVPN"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/openvpnStatus": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read sanitized runtime status by tag for applied local OpenVPN outbounds. */
        get: operations["get_panel_api_xray_openvpnStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/resetOutboundsTraffic": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reset traffic counters for a specific outbound by tag. */
        post: operations["post_panel_api_xray_resetOutboundsTraffic"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/parseOutboundLink": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Parse a share link into an outbound without saving it.
         * @description Accepts vmess://, vless://, trojan://, ss://, hysteria2:// (hy2://), wireguard:// (wg://), masque:// and AmneziaWG vpn:// links and returns the outbound object the Xray template stores. Outbound subscriptions and client external links are read by the same parser. Used by the outbound form’s link import, and by the client form to check external links before it saves anything.
         */
        post: operations["post_panel_api_xray_parseOutboundLink"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/testOutbound": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Test an outbound configuration. Sends the outbound JSON (required), optionally all outbounds (to resolve sockopt.dialerProxy dependencies), and a mode flag. */
        post: operations["post_panel_api_xray_testOutbound"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/testOutbounds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Test a batch of outbounds (max 50) through one shared temp xray instance. Returns an array of results in input order, each with the outbound tag, delay, HTTP status and a connect/TLS/TTFB timing breakdown. */
        post: operations["post_panel_api_xray_testOutbounds"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/balancerStatus": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Live state of routing balancers in the running core (RoutingService.GetBalancerInfo): current override and the targets the strategy prefers. Returns a map keyed by balancer tag. */
        post: operations["post_panel_api_xray_balancerStatus"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/balancerOverride": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Force a balancer in the running core to always pick one outbound (RoutingService.OverrideBalancerTarget). Applied live without a restart and kept across config saves; cleared when Xray restarts or the target outbound is removed. */
        post: operations["post_panel_api_xray_balancerOverride"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/masterRouting": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the routing rules that master panels sent to this panel, one entry per master. They run right after the stats rule and before the rules of the Xray template. */
        get: operations["get_panel_api_xray_masterRouting"];
        put?: never;
        /** Internal node protocol. Make this panel hold exactly the given routing rules for one master; an empty list removes them. The rules are stored only when every outboundTag or balancerTag exists here and the installed Xray accepts them; otherwise success is false and msg is the reason. Repeating the same rules changes nothing. Requires an admin or node-admin token. */
        post: operations["post_panel_api_xray_masterRouting"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/masterRouting/remove": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Remove the routing rules one master sent to this panel. A master that still selects this panel sends them again within a few minutes. */
        post: operations["post_panel_api_xray_masterRouting_remove"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/routeTest": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Ask the running core which outbound its router would pick for a synthetic connection (RoutingService.TestRoute). No traffic is sent. */
        post: operations["post_panel_api_xray_routeTest"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/geodata/files": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the geo databases (.dat files) in the Xray asset folder, with the layout detected from their contents, size, modification time and category count. A database that fails to parse is still listed, with the reason in "error". */
        get: operations["get_panel_api_xray_geodata_files"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/geodata/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One page of a database's categories, each with its entry count and the attributes its domains carry (e.g. "ads", "cn"). */
        get: operations["get_panel_api_xray_geodata_categories"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/geodata/entries": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One page of the rules inside a category — domain rules typed as domain/full/keyword/regexp for geosite databases, CIDRs for geoip ones. */
        get: operations["get_panel_api_xray_geodata_entries"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/geodata/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Check routing tokens against the databases on disk and return only the ones that do not resolve. Plain domains and CIDRs are ignored. Each issue carries a reason: syntax, fileMissing or categoryMissing. */
        post: operations["post_panel_api_xray_geodata_validate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/outbound-subs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List all outbound subscriptions (remote URLs that supply additional outbounds), newest first. */
        get: operations["get_panel_api_xray_outbound_subs"];
        put?: never;
        /** Create an outbound subscription. The URL is fetched, parsed into outbounds with stable tags, and merged additively into the running Xray config. */
        post: operations["post_panel_api_xray_outbound_subs"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/outbound-subs/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Update an existing outbound subscription by id. Accepts the same form fields as create. */
        post: operations["post_panel_api_xray_outbound_subs_id"];
        /** Delete an outbound subscription by id. */
        delete: operations["delete_panel_api_xray_outbound_subs_id"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/outbound-subs/{id}/del": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete an outbound subscription by id (POST alias of DELETE for clients that cannot send DELETE). */
        post: operations["post_panel_api_xray_outbound_subs_id_del"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/outbound-subs/{id}/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Force an immediate re-fetch of the subscription and return the parsed outbounds. Signals Xray to reload. */
        post: operations["post_panel_api_xray_outbound_subs_id_refresh"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/outbound-subs/{id}/move": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reorder a subscription one step up or down in priority (controls its position in the merged outbounds). */
        post: operations["post_panel_api_xray_outbound_subs_id_move"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/xray/outbound-subs/parse": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Preview a subscription URL: fetch and parse it into outbounds without persisting anything. */
        post: operations["post_panel_api_xray_outbound_subs_parse"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/sub-balancers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List all subscription balancers in sort order, with problems[] advisories.
         * @description Each balancer carries a problems[] array of diagnostic advisories: unknown_inbound, disabled_inbound, json_incapable_protocol, inbound_without_clients, hosts_excluded_from_json, no_members, invalid_observatory_destination, invalid_observatory_interval, invalid_observatory_sampling, invalid_observatory_timing. Advisories never change the emitted config — a balancer with no resolvable member is still omitted from the JSON subscription. sort_order asc, id asc.
         */
        get: operations["get_panel_api_sub_balancers"];
        put?: never;
        /** Create a subscription balancer. It appears in the JSON subscription of every client that sits on at least one selected inbound. */
        post: operations["post_panel_api_sub_balancers"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/sub-balancers/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Update a balancer by id. Accepts the same form fields as create (full-row update); omitting memberWeights or observatory clears their stored values, while omitting enabled keeps its current value. */
        post: operations["post_panel_api_sub_balancers_id"];
        /** Delete a balancer by id. */
        delete: operations["delete_panel_api_sub_balancers_id"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/panel/api/sub-balancers/{id}/del": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete a balancer by id (POST alias of DELETE for clients that cannot send DELETE). */
        post: operations["post_panel_api_sub_balancers_id_del"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{subPath}{subid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return base64-encoded subscription links for all enabled clients matching the subscription ID. When the request has an Accept: text/html header or ?html=1, renders a styled info page instead. With ?format=info, returns the page view-model as JSON (traffic, expiry, online status; no links) for live polling. The path prefix is configured by subPath. */
        get: operations["get_subPath_subid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        /** Return the same status and subscription metadata headers as GET without a response body. */
        head: operations["head_subPath_subid"];
        patch?: never;
        trace?: never;
    };
    "/{subPath}{subid}/hwid-status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Return aggregate HWID device-slot usage for the subscription: whether an HWID limit is active, the limit, how many devices are registered and how many slots remain. Read-only — it never registers a device, so asking does not consume a slot. Counters only: no HWID value, email or device metadata. The path prefix is configured by subPath.
         * @description Responds with the bare HwidSlotStatus object, not the <code>{success,msg,obj}</code> panel envelope, like the other subscription-server routes. With no HWID limit configured, <code>active</code> is false and every counter is 0.
         */
        get: operations["get_subPath_subid_hwid_status"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        /** Return the HWID device-slot status code and headers as GET without a response body. */
        head: operations["head_subPath_subid_hwid_status"];
        patch?: never;
        trace?: never;
    };
    "/{jsonPath}{subid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return subscription as a JSON array of proxy configs (one per enabled client). Only when JSON subscription is enabled in settings. The path prefix is configured by subJsonPath. */
        get: operations["get_jsonPath_subid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        /** Return the JSON subscription status and metadata headers without a body. Registered only when JSON subscriptions are enabled. */
        head: operations["head_jsonPath_subid"];
        patch?: never;
        trace?: never;
    };
    "/{clashPath}{subid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return subscription as a Clash/Mihomo-compatible YAML config, including configured global Clash routing rules. Only when Clash subscription is enabled in settings. The path prefix is configured by subClashPath. */
        get: operations["get_clashPath_subid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        /** Return the Clash subscription status and metadata headers without a body. Registered only when Clash subscriptions are enabled. */
        head: operations["head_clashPath_subid"];
        patch?: never;
        trace?: never;
    };
    "/ws": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Upgrade an HTTP connection to a WebSocket. Requires an authenticated session cookie (Bearer token auth is not supported here). Returns 101 Switching Protocols on success. The server then pushes JSON messages described below. */
        get: operations["get_ws"];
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
        AllSetting: {
            /** @description A client is reported for using more than this many MB within this many minutes; 0 turns it off. */
            clientTrafficAlertMB: number;
            clientTrafficAlertMinutes: number;
            datepicker: string;
            discordAdminIds: string;
            discordBotBackup: boolean;
            discordBotEnable: boolean;
            discordBotToken: string;
            discordChannelId: string;
            discordCpu: number;
            discordEnabledEvents: string;
            discordLang: string;
            discordMemory: number;
            discordRunTime: string;
            expireDiff: number;
            externalSubUserAgent: string;
            externalTrafficInformEnable: boolean;
            /** @example 5 */
            externalTrafficInformInterval: number;
            externalTrafficInformURI: string;
            happLinkEnable: boolean;
            /** @example id */
            inboundListOrder: string;
            ipLimitAllowlist: string;
            ldapAutoCreate: boolean;
            ldapAutoDelete: boolean;
            ldapBaseDN: string;
            ldapBindDN: string;
            ldapDefaultExpiryDays: number;
            ldapDefaultLimitIP: number;
            ldapDefaultTotalGB: number;
            ldapEnable: boolean;
            ldapFlagField: string;
            ldapHost: string;
            ldapInboundTags: string;
            ldapInsecureSkipVerify: boolean;
            ldapInvertFlag: boolean;
            ldapPassword: string;
            ldapPort: number;
            ldapSyncCron: string;
            ldapTruthyValues: string;
            ldapUseTLS: boolean;
            ldapUserAttr: string;
            ldapUserFilter: string;
            ldapVlessField: string;
            mcpEnable: boolean;
            /** @example eth0 */
            networkTrafficInterface: string;
            /**
             * @example legacy
             * @enum {string}
             */
            networkTrafficMode: "legacy" | "auto" | "manual";
            nodeDownThreshold: number;
            /** @example 4 */
            nodeTrafficFetchTimeout: number;
            outboundDownThreshold: number;
            pageSize: number;
            panelOutbound: string;
            postgresAutoMaintenanceEnabled?: boolean | null;
            postgresAutoMaintenanceTime?: string | null;
            /** @description 0 stops refreshing the detected public IP after the first success. */
            publicIpRefreshMinutes: number;
            publicIpv4Override: string;
            publicIpv6Detect: boolean;
            publicIpv6Override: string;
            realityScanCandidates: string;
            remarkTemplate: string;
            restartXrayOnClientDepleted?: boolean | null;
            restartXrayOnClientDisable: boolean;
            sessionMaxAge: number;
            smtpCpu: number;
            smtpEnable: boolean;
            smtpEnabledEvents: string;
            smtpEncryptionType: string;
            smtpFrom: string;
            smtpFromName: string;
            smtpHost: string;
            smtpMemory: number;
            smtpPassword: string;
            smtpPort: number;
            smtpTo: string;
            smtpUsername: string;
            subAnnounce: string;
            subCalendarExpireInclusive: boolean;
            subCertFile: string;
            subClashAutoDetect: boolean;
            subClashEnable: boolean;
            subClashEnableRouting: boolean;
            subClashPath: string;
            subClashRemoteDNS: boolean;
            subClashRules: string;
            subClashURI: string;
            subClashUserAgentRegex: string;
            subDomain: string;
            subEnable: boolean;
            subEnableRouting: boolean;
            subEncrypt: boolean;
            subExpiredTemplate: string;
            subHappAlwaysHwid: boolean;
            subHappAutoConnect: boolean;
            subHappAutoConnectType: string;
            /** @description Happ client customization settings (app-management / routing / UX). */
            subHappAutoDetect: boolean;
            subHappColorProfile: string;
            subHappExcludeApns: boolean;
            subHappExcludeRoutes: string;
            subHappFallbackUrl: string;
            subHappLocalProxyAuth: string;
            subHappNewUrl: string;
            subHappNoLimit: boolean;
            subHappNotificationExpire: boolean;
            subHappPerAppList: string;
            subHappPerAppMode: string;
            subHappPingType: string;
            subHappProviderId: string;
            subHappSubExpire: boolean;
            subHappSubExpireButtonLink: string;
            subHappSubInfoButtonLink: string;
            subHappSubInfoButtonText: string;
            subHappSubInfoColor: string;
            subHappSubInfoText: string;
            subHappTunMode: string;
            subHappTunType: string;
            subHideSettings: boolean;
            /** @example inbound-first */
            subHostSortMode: string;
            subHwidManualImportOnPage: boolean;
            subHwidRejectWithConfig: boolean;
            subIncyAnnounceUrl: string;
            /**
             * @description When true, the Incy app-management headers are sent to subscribers whose
             *     User-Agent identifies the Incy app. When false, none of them are sent.
             */
            subIncyAppAutoDetect: boolean;
            subIncyBannerBgColor: string;
            subIncyBannerButtonColor: string;
            subIncyBannerButtonText: string;
            subIncyBannerButtonUrl: string;
            subIncyBannerText: string;
            subIncyEnableRouting: boolean;
            subIncyFragmentInterval: string;
            subIncyFragmentLength: string;
            subIncyFragmentPackets: string;
            subIncyFragmentationEnable: string;
            subIncyHideCheck: string;
            subIncyHideUrl: string;
            subIncyNoLimitEnabled: string;
            subIncyNoisesDelay: string;
            subIncyNoisesEnable: string;
            subIncyNoisesPacket: string;
            subIncyNoisesType: string;
            subIncyPerAppEnable: string;
            subIncyPerAppList: string;
            subIncyPerAppMode: string;
            subIncyPremiumUrl: string;
            /**
             * @description Incy client customization settings (app-management). A "" value omits
             *     the header so the subscriber's own app setting is left alone.
             */
            subIncyProfileDescription: string;
            subIncyResolveDnsDomain: string;
            subIncyResolveDnsIp: string;
            subIncyResolveEnable: string;
            subIncyRoutingRules: string;
            subIncySortOrder: string;
            subIncySupportEmail: string;
            subInfoNodeEnable: boolean;
            subJsonAlwaysArray: boolean;
            subJsonAutoDetect: boolean;
            subJsonDns: string;
            subJsonDomainStrategy: string;
            subJsonEnable: boolean;
            subJsonFinalMask: string;
            subJsonMux: string;
            subJsonObservatory: string;
            subJsonPath: string;
            subJsonRoutingRules: string;
            subJsonRules: string;
            subJsonURI: string;
            subJsonUserAgentRegex: string;
            subKeyFile: string;
            subLeakAlertEnable?: boolean | null;
            subLeakAlertMaxIPs: number;
            subLeakAlertWindowHours: number;
            subListen: string;
            subPageEnable?: boolean | null;
            subPath: string;
            subPort: number;
            subProfileMode: string;
            subProfileUrl: string;
            subRateLimit: number;
            subRateLimitEnable: boolean;
            subRoutingRules: string;
            subShowIdentityOnAllLinks: boolean;
            subSupportUrl: string;
            subThemeDir: string;
            subTitle: string;
            subTrafficDepletedTemplate: string;
            subURI: string;
            subUpdates: number;
            tgBotAPIServer: string;
            tgBotBackup: boolean;
            tgBotChatId: string;
            tgBotEnable: boolean;
            tgBotProxy: string;
            tgBotToken: string;
            tgCpu: number;
            tgEnabledEvents: string;
            tgLang: string;
            tgMemory: number;
            tgRunTime: string;
            timeLocation: string;
            trafficDiff: number;
            trustedProxyCIDRs: string;
            twoFactorEnable: boolean;
            twoFactorToken: string;
            warpUpdateInterval: number;
            webBasePath: string;
            webCertFile: string;
            webDomain: string;
            webKeyFile: string;
            webListen: string;
            webPort: number;
            wechatCpu: number;
            wechatEnable: boolean;
            wechatEnabledEvents: string;
            wechatLang: string;
            wechatMemory: number;
            wechatMode: string;
            wechatReportEnable: boolean;
            wechatRunTime: string;
            wechatToken: string;
            wechatWebhookURL: string;
        };
        AllSettingView: {
            /** @description A client is reported for using more than this many MB within this many minutes; 0 turns it off. */
            clientTrafficAlertMB: number;
            clientTrafficAlertMinutes: number;
            datepicker: string;
            discordAdminIds: string;
            discordBotBackup: boolean;
            discordBotEnable: boolean;
            discordBotToken: string;
            discordChannelId: string;
            discordCpu: number;
            discordEnabledEvents: string;
            discordLang: string;
            discordMemory: number;
            discordRunTime: string;
            expireDiff: number;
            externalSubUserAgent: string;
            externalTrafficInformEnable: boolean;
            /** @example 5 */
            externalTrafficInformInterval: number;
            externalTrafficInformURI: string;
            happLinkEnable: boolean;
            hasApiToken: boolean;
            hasDiscordBotToken: boolean;
            hasLdapPassword: boolean;
            hasNordSecret: boolean;
            hasSmtpPassword: boolean;
            hasTgBotToken: boolean;
            hasTwoFactorToken: boolean;
            hasWarpSecret: boolean;
            hasWechatToken: boolean;
            hasWechatWebhookURL: boolean;
            /** @example id */
            inboundListOrder: string;
            ipLimitAllowlist: string;
            ldapAutoCreate: boolean;
            ldapAutoDelete: boolean;
            ldapBaseDN: string;
            ldapBindDN: string;
            ldapDefaultExpiryDays: number;
            ldapDefaultLimitIP: number;
            ldapDefaultTotalGB: number;
            ldapEnable: boolean;
            ldapFlagField: string;
            ldapHost: string;
            ldapInboundTags: string;
            ldapInsecureSkipVerify: boolean;
            ldapInvertFlag: boolean;
            ldapPassword: string;
            ldapPort: number;
            ldapSyncCron: string;
            ldapTruthyValues: string;
            ldapUseTLS: boolean;
            ldapUserAttr: string;
            ldapUserFilter: string;
            ldapVlessField: string;
            mcpEnable: boolean;
            /** @example eth0 */
            networkTrafficInterface: string;
            /**
             * @example legacy
             * @enum {string}
             */
            networkTrafficMode: "legacy" | "auto" | "manual";
            nodeDownThreshold: number;
            /** @example 4 */
            nodeTrafficFetchTimeout: number;
            outboundDownThreshold: number;
            pageSize: number;
            panelOutbound: string;
            postgresAutoMaintenanceEnabled?: boolean | null;
            /** @example disabled */
            postgresAutoMaintenanceStatus: string;
            postgresAutoMaintenanceTime?: string | null;
            /** @description 0 stops refreshing the detected public IP after the first success. */
            publicIpRefreshMinutes: number;
            publicIpv4Override: string;
            publicIpv6Detect: boolean;
            publicIpv6Override: string;
            realityScanCandidates: string;
            remarkTemplate: string;
            restartXrayOnClientDepleted?: boolean | null;
            restartXrayOnClientDisable: boolean;
            sessionMaxAge: number;
            smtpCpu: number;
            smtpEnable: boolean;
            smtpEnabledEvents: string;
            smtpEncryptionType: string;
            smtpFrom: string;
            smtpFromName: string;
            smtpHost: string;
            smtpMemory: number;
            smtpPassword: string;
            smtpPort: number;
            smtpTo: string;
            smtpUsername: string;
            subAnnounce: string;
            subCalendarExpireInclusive: boolean;
            subCertFile: string;
            subClashAutoDetect: boolean;
            subClashEnable: boolean;
            subClashEnableRouting: boolean;
            subClashPath: string;
            subClashRemoteDNS: boolean;
            subClashRules: string;
            subClashURI: string;
            subClashUserAgentRegex: string;
            subDomain: string;
            subEnable: boolean;
            subEnableRouting: boolean;
            subEncrypt: boolean;
            subExpiredTemplate: string;
            subHappAlwaysHwid: boolean;
            subHappAutoConnect: boolean;
            subHappAutoConnectType: string;
            /** @description Happ client customization settings (app-management / routing / UX). */
            subHappAutoDetect: boolean;
            subHappColorProfile: string;
            subHappExcludeApns: boolean;
            subHappExcludeRoutes: string;
            subHappFallbackUrl: string;
            subHappLocalProxyAuth: string;
            subHappNewUrl: string;
            subHappNoLimit: boolean;
            subHappNotificationExpire: boolean;
            subHappPerAppList: string;
            subHappPerAppMode: string;
            subHappPingType: string;
            subHappProviderId: string;
            subHappSubExpire: boolean;
            subHappSubExpireButtonLink: string;
            subHappSubInfoButtonLink: string;
            subHappSubInfoButtonText: string;
            subHappSubInfoColor: string;
            subHappSubInfoText: string;
            subHappTunMode: string;
            subHappTunType: string;
            subHideSettings: boolean;
            /** @example inbound-first */
            subHostSortMode: string;
            subHwidManualImportOnPage: boolean;
            subHwidRejectWithConfig: boolean;
            subIncyAnnounceUrl: string;
            /**
             * @description When true, the Incy app-management headers are sent to subscribers whose
             *     User-Agent identifies the Incy app. When false, none of them are sent.
             */
            subIncyAppAutoDetect: boolean;
            subIncyBannerBgColor: string;
            subIncyBannerButtonColor: string;
            subIncyBannerButtonText: string;
            subIncyBannerButtonUrl: string;
            subIncyBannerText: string;
            subIncyEnableRouting: boolean;
            subIncyFragmentInterval: string;
            subIncyFragmentLength: string;
            subIncyFragmentPackets: string;
            subIncyFragmentationEnable: string;
            subIncyHideCheck: string;
            subIncyHideUrl: string;
            subIncyNoLimitEnabled: string;
            subIncyNoisesDelay: string;
            subIncyNoisesEnable: string;
            subIncyNoisesPacket: string;
            subIncyNoisesType: string;
            subIncyPerAppEnable: string;
            subIncyPerAppList: string;
            subIncyPerAppMode: string;
            subIncyPremiumUrl: string;
            /**
             * @description Incy client customization settings (app-management). A "" value omits
             *     the header so the subscriber's own app setting is left alone.
             */
            subIncyProfileDescription: string;
            subIncyResolveDnsDomain: string;
            subIncyResolveDnsIp: string;
            subIncyResolveEnable: string;
            subIncyRoutingRules: string;
            subIncySortOrder: string;
            subIncySupportEmail: string;
            subInfoNodeEnable: boolean;
            subJsonAlwaysArray: boolean;
            subJsonAutoDetect: boolean;
            subJsonDns: string;
            subJsonDomainStrategy: string;
            subJsonEnable: boolean;
            subJsonFinalMask: string;
            subJsonMux: string;
            subJsonObservatory: string;
            subJsonPath: string;
            subJsonRoutingRules: string;
            subJsonRules: string;
            subJsonURI: string;
            subJsonUserAgentRegex: string;
            subKeyFile: string;
            subLeakAlertEnable?: boolean | null;
            subLeakAlertMaxIPs: number;
            subLeakAlertWindowHours: number;
            subListen: string;
            subPageEnable?: boolean | null;
            subPath: string;
            subPort: number;
            subProfileMode: string;
            subProfileUrl: string;
            subRateLimit: number;
            subRateLimitEnable: boolean;
            subRoutingRules: string;
            subShowIdentityOnAllLinks: boolean;
            subSupportUrl: string;
            subThemeDir: string;
            subTitle: string;
            subTrafficDepletedTemplate: string;
            subURI: string;
            subUpdates: number;
            tgBotAPIServer: string;
            tgBotBackup: boolean;
            tgBotChatId: string;
            tgBotEnable: boolean;
            tgBotProxy: string;
            tgBotToken: string;
            tgCpu: number;
            tgEnabledEvents: string;
            tgLang: string;
            tgMemory: number;
            tgRunTime: string;
            timeLocation: string;
            trafficDiff: number;
            trustedProxyCIDRs: string;
            twoFactorEnable: boolean;
            twoFactorToken: string;
            warpUpdateInterval: number;
            webBasePath: string;
            webCertFile: string;
            webDomain: string;
            webKeyFile: string;
            webListen: string;
            webPort: number;
            wechatCpu: number;
            wechatEnable: boolean;
            wechatEnabledEvents: string;
            wechatLang: string;
            wechatMemory: number;
            wechatMode: string;
            wechatReportEnable: boolean;
            wechatRunTime: string;
            wechatToken: string;
            wechatWebhookURL: string;
        };
        /**
         * @description AmneziaWGLogs is what the overview's AmneziaWG log view renders: the live
         *     per-peer activity of every running embedded interface, plus the panel's
         *     own recent AmneziaWG lifecycle log lines that explain a peer being absent
         *     from Peers at all.
         */
        AmneziaWGLogs: {
            /**
             * @example [
             *       "2025/01/01 12:00:00 amneziawg: started interface awg1 for inbound 1"
             *     ]
             */
            events: string[];
            peers: components["schemas"]["PeerActivity"][];
            /** @example true */
            running: boolean;
        };
        ApiToken: {
            /** Format: int64 */
            createdAt: number;
            enabled: boolean;
            /** Format: int64 */
            expiresAt: number;
            id: number;
            name: string;
            scope: string;
            /** @description SHA-256 hash; the plaintext is shown only once at creation */
            token: string;
        };
        ApiTokenView: {
            /**
             * Format: int64
             * @example 1736000000
             */
            createdAt: number;
            /** @example true */
            enabled: boolean;
            /**
             * Format: int64
             * @example 0
             */
            expiresAt: number;
            /** @example 2 */
            id: number;
            /** @example central-panel-a */
            name: string;
            /** @example admin */
            scope: string;
            /** @example new-token-string */
            token?: string;
        };
        AttachCandidate: {
            /** @example false */
            alreadyAttached: boolean;
            /** @example Example client */
            comment: string;
            /** @example alice@example.test */
            email: string;
            /** @example true */
            enable: boolean;
            /** @example staff */
            group: string;
            /** @example 1 */
            id: number;
            /** @example true */
            inScope: boolean;
        };
        AttachCandidatePage: {
            /**
             * Format: int64
             * @example 118
             */
            eligible: number;
            /**
             * @example [
             *       "staff"
             *     ]
             */
            groups: string[];
            items: components["schemas"]["AttachCandidate"][];
            maxId?: number;
            scopeToken?: string;
            /**
             * Format: int64
             * @example 120
             */
            total: number;
        };
        AttachJobStatus: {
            /** Format: date-time */
            ended: string;
            error?: string;
            result?: components["schemas"]["AttachSelectionResult"] | (never | null);
            /** @example false */
            running: boolean;
        };
        AttachSelectionResult: {
            /** @example 9997 */
            attached: number;
            /** @example 0 */
            errors: number;
            /** @example 0 */
            skipped: number;
        };
        /** @description Blocker is one unmet requirement. */
        Blocker: {
            /** @example tools */
            code: string;
            /** @example awg */
            detail?: string;
        };
        BulkAdjustReport: {
            /** @example carol */
            email: string;
            /** @example client not found */
            reason: string;
        };
        /**
         * @description BulkAdjustResult reports changed clients and per-client skip reasons.
         *     ExternalLinks contains row counts only for append requests.
         */
        BulkAdjustResult: {
            /** @example 2 */
            adjusted: number;
            deleteOutcome?: string;
            deletePendingReason?: string;
            externalLinks?: components["schemas"]["BulkExternalLinksResult"] | (never | null);
            /** @example true */
            nodePending?: boolean;
            nodeResults?: components["schemas"]["ClientNodeApplyOutcome"][];
            /** @example [] */
            skipped?: components["schemas"]["BulkAdjustReport"][];
            /** @example 0 */
            skippedCount?: number;
        };
        /** @description BulkAttachResult reports the outcome of a bulk attach across target inbounds. */
        BulkAttachResult: {
            attached: string[];
            deleteOutcome?: string;
            deletePendingReason?: string;
            errors: string[];
            /** @example true */
            nodePending?: boolean;
            nodeResults?: components["schemas"]["ClientNodeApplyOutcome"][];
            skipped: string[];
        };
        BulkCreateReport: {
            email: string;
            reason: string;
        };
        /** @description BulkCreateResult mirrors BulkAdjustResult for the create flow. */
        BulkCreateResult: {
            created: number;
            deleteOutcome?: string;
            deletePendingReason?: string;
            /** @example true */
            nodePending?: boolean;
            nodeResults?: components["schemas"]["ClientNodeApplyOutcome"][];
            skipped?: components["schemas"]["BulkCreateReport"][];
        };
        BulkDeleteReport: {
            email: string;
            reason: string;
        };
        /**
         * @description BulkDeleteResult counts committed final deletions. A skipped client can have
         *     had some of its original inbound links detached successfully.
         */
        BulkDeleteResult: {
            deleteOutcome?: string;
            deletePendingReason?: string;
            deleted: number;
            /** @example true */
            nodePending?: boolean;
            nodeResults?: components["schemas"]["ClientNodeApplyOutcome"][];
            skipped?: components["schemas"]["BulkDeleteReport"][];
            /** @example 0 */
            skippedCount?: number;
        };
        /** @description BulkDetachResult reports the outcome of a bulk detach across target inbounds. */
        BulkDetachResult: {
            deleteOutcome?: string;
            deletePendingReason?: string;
            detached: string[];
            errors: string[];
            /** @example true */
            nodePending?: boolean;
            nodeResults?: components["schemas"]["ClientNodeApplyOutcome"][];
            skipped: string[];
        };
        BulkExternalLinksResult: {
            /** @example 4 */
            added: number;
            /** @example 0 */
            errors: number;
            /** @example 0 */
            skipped: number;
        };
        BulkSetEnableReport: {
            email: string;
            reason: string;
        };
        BulkSetEnableResult: {
            changed: number;
            deleteOutcome?: string;
            deletePendingReason?: string;
            /** @example true */
            nodePending?: boolean;
            nodeResults?: components["schemas"]["ClientNodeApplyOutcome"][];
            skipped?: components["schemas"]["BulkSetEnableReport"][];
        };
        /** @description Client represents a client configuration for Xray inbounds with traffic limits and settings. */
        Client: {
            /** @example 0123456789abcdef0123456789abcdef */
            adTag?: string;
            allowedIPs?: string[];
            /**
             * @description AllowedIPsByInbound optionally overrides AllowedIPs on a per-inbound
             *     basis, keyed by inbound id. Lets one identity attached to both
             *     WireGuard and AmneziaWG carry two genuinely different addresses in a
             *     single Create/Update call instead of the shared AllowedIPs field
             *     being broadcast to every attached tunnel inbound. Absent/unset for a
             *     given inbound id falls back to the shared AllowedIPs exactly as
             *     before -- fully backward compatible for callers that never set this.
             */
            allowedIPsByInbound?: {
                [key: string]: string[];
            };
            /** @description Auth password (Hysteria) */
            auth?: string;
            /**
             * @description ClientHostRuleIds binds the client to these host rules, one link each; nil preserves, empty
             *     clears, and bindings with no usable host leave that inbound out of the subscription.
             * @example [
             *       1,
             *       2
             *     ]
             */
            clientHostRuleIds?: number[];
            /** @description Client comment */
            comment: string;
            /**
             * Format: int64
             * @description Creation timestamp
             */
            created_at?: number;
            /** @description Client email identifier */
            email: string;
            /** @description Whether the client is enabled */
            enable: boolean;
            /**
             * Format: int64
             * @description Expiration timestamp
             */
            expiryTime: number;
            /** @description Flow control (XTLS) */
            flow?: string;
            /** @description AmneziaWG port-forwarding spec, e.g. "80,443,8000-8100"; "" withdraws the forwards, omit to keep them */
            forwardedPorts?: string | null;
            /** @description Logical grouping label */
            group?: string;
            /** @description Unique client identifier */
            id?: string;
            /** @description Numeric values or AmneziaWG ranges; 0 disables, omission preserves. */
            keepAlive?: number | string;
            /** @description IP limit for this client */
            limitIp: number;
            /** @description Client password */
            password?: string;
            preSharedKey?: string;
            privateKey?: string;
            publicKey?: string;
            /** @description Reset period in days */
            reset: number;
            /** @description Calendar renewal day 1-31, 0 disables monthly renewal */
            resetDay: number;
            /** @description Max auto-renew count, 0 = unlimited */
            resetMax: number;
            /** @description Calendar weekday 1-7 (Mon-Sun), 0 disables weekly renewal */
            resetWeekday: number;
            /** @description VLESS simple reverse proxy settings */
            reverse?: components["schemas"]["ClientReverse"] | (never | null);
            /** @example ee1234567890abcdef1234567890abcd7777772e636c6f7564666c6172652e636f6d */
            secret?: string;
            /** @description Security method (e.g., "auto", "aes-128-gcm") */
            security: string;
            /** @description Subscription identifier */
            subId: string;
            /**
             * Format: int64
             * @description Telegram user ID for notifications
             */
            tgId: number;
            /**
             * Format: int64
             * @description Total traffic limit in GB
             */
            totalGB: number;
            /**
             * @description Per-client traffic reset cycle, independent of the inbound's own (#5497).
             * @enum {string}
             */
            trafficReset?: "never" | "hourly" | "daily" | "weekly" | "monthly";
            trafficResetDay?: number;
            /**
             * Format: int64
             * @description Last update timestamp
             */
            updated_at?: number;
            wgDeviceLimit?: number;
            wireguardDevices?: components["schemas"]["WireguardDevice"][];
        };
        /**
         * @description ClientChangeLog records one metadata change to a client: one row per
         *     changed field, newest read first in the client's usage history.
         */
        ClientChangeLog: {
            /**
             * Format: int64
             * @example 1735689600000
             */
            at: number;
            /** @example user1@example.com */
            email: string;
            /** @example dataLimit */
            field: string;
            /**
             * Format: int64
             * @example 14825
             */
            id: number;
            /** @example 21474836480 */
            newValue: string;
            /** @example 10737418240 */
            oldValue: string;
            /**
             * @description panel | tgbot | auto-renew
             * @example panel
             */
            source: string;
        };
        ClientEmailSuggestions: {
            /**
             * @example [
             *       "alice@example.com",
             *       "bob@example.com"
             *     ]
             */
            emails: string[];
        };
        ClientInbound: {
            clientId: number;
            /** Format: int64 */
            createdAt: number;
            flowOverride: string;
            inboundId: number;
        };
        ClientNodeApplyOutcome: {
            /** @example 7 */
            nodeId: number;
            /** @example timeout */
            reason?: string;
            /** @example pending */
            status: string;
        };
        ClientNodeApplyResponse: {
            deleteOutcome?: string;
            deletePendingReason?: string;
            /** @example true */
            nodePending?: boolean;
            nodeResults?: components["schemas"]["ClientNodeApplyOutcome"][];
        };
        /** @description ClientNodeUsage is one node's counters for a client since its last reset. */
        ClientNodeUsage: {
            /**
             * Format: int64
             * @example 2097152
             */
            down: number;
            /** @example 7 */
            nodeId: number;
            /** @example de-fra-1 */
            nodeName: string;
            /**
             * Format: int64
             * @example 1048576
             */
            up: number;
        };
        /**
         * @description ClientPageResponse is the shape returned by ListPaged. `Total` is the
         *     row count in the DB; `Filtered` is the count after Search/Filter/Protocol
         *     were applied, before pagination. The page contains at most PageSize items.
         *     Summary is computed across the full DB row set so dashboard counters
         *     on the clients page stay stable as the user paginates/filters.
         */
        ClientPageResponse: {
            /** @example 47 */
            filtered: number;
            /**
             * @example [
             *       "staff",
             *       "trial"
             *     ]
             */
            groups: string[];
            items: components["schemas"]["ClientSlim"][];
            /** @example 1 */
            page: number;
            /** @example 25 */
            pageSize: number;
            summary: components["schemas"]["ClientsSummary"];
            /** @example 2000 */
            total: number;
        };
        ClientRecord: {
            adTag: string;
            allowedIPs: string;
            auth: string;
            /**
             * @example [
             *       1,
             *       2
             *     ]
             */
            clientHostRuleIds?: number[];
            comment: string;
            /** Format: int64 */
            createdAt: number;
            email: string;
            enable: boolean;
            /** Format: int64 */
            expiryTime: number;
            flow: string;
            forwardedPorts: string;
            group: string;
            id: number;
            /** @description Numeric values or AmneziaWG ranges. */
            keepAlive: number | string;
            limitHwid: number;
            limitIp: number;
            password: string;
            preSharedKey: string;
            privateKey: string;
            publicKey: string;
            reset: number;
            resetDay: number;
            resetMax: number;
            resetWeekday: number;
            reverse: unknown;
            secret: string;
            security: string;
            subId: string;
            /** Format: int64 */
            tgId: number;
            /** Format: int64 */
            totalGB: number;
            trafficReset: string;
            trafficResetDay: number;
            /** Format: int64 */
            updatedAt: number;
            uuid: string;
            wgDeviceLimit: number;
            wireguardDevices: components["schemas"]["WireguardDevice"][];
        };
        ClientRenewalPreview: {
            /** @example true */
            canRenew: boolean;
            /** @example false */
            delayedStart: boolean;
            /** @example 2030-02-01T00:00:00Z */
            nextExpiry: string;
            /** @example 2030-01-01T00:00:00Z */
            renewAt: string;
            /** @example 1 */
            renewals: number;
            /** @example 2030-01-01T00:00:00Z */
            suggestedExpiry: string;
            /**
             * Format: int64
             * @example 1893456000000
             */
            suggestedExpiryTime: number;
            /** @example UTC */
            timeZone: string;
            /** @example 2029-12-31T23:59:59Z */
            validThrough: string;
        };
        ClientRenewalPreviewRequest: {
            /**
             * Format: int64
             * @example 1893456000000
             */
            expiryTime: number;
            /** @example 0 */
            reset: number;
            /** @example 0 */
            resetCount: number;
            /** @example 1 */
            resetDay: number;
            /** @example 0 */
            resetMax: number;
            /** @example 0 */
            resetWeekday: number;
        };
        ClientReverse: {
            tag: string;
        };
        /**
         * @description ClientSlim is the row-shape used by the clients page. It drops fields the
         *     table never reads (UUID, password, auth, flow, security, reverse, tgId)
         *     so the list payload stays compact even when the panel manages thousands
         *     of clients. Modals that need the full record still call /get/:email.
         */
        ClientSlim: {
            /** @example Primary device */
            comment?: string;
            /**
             * Format: int64
             * @example 1735000000000
             */
            createdAt: number;
            /** @example alice@example.com */
            email: string;
            /** @example true */
            enable: boolean;
            /**
             * Format: int64
             * @example 1735689600000
             */
            expiryTime: number;
            /** @example staff */
            group?: string;
            /**
             * @example [
             *       3,
             *       5
             *     ]
             */
            inboundIds: number[];
            /** @example 0 */
            limitHwid: number;
            /** @example 0 */
            limitIp: number;
            /** @example 0 */
            reset: number;
            /** @example 0 */
            resetDay: number;
            /** @example 0 */
            resetMax: number;
            /** @example 0 */
            resetWeekday: number;
            /** @example abcd1234 */
            subId: string;
            /**
             * Format: int64
             * @example 53687091200
             */
            totalGB: number;
            traffic?: components["schemas"]["ClientTraffic"] | (never | null);
            /**
             * Format: int64
             * @example 1735100000000
             */
            updatedAt: number;
        };
        ClientSubLinkIdentity: {
            /** @example alice@example.com */
            email: string;
            /** @example 1 */
            id: number;
            /** @example example-sub-id */
            subId: string;
        };
        /**
         * @description ClientTraffic represents traffic statistics and limits for a specific client.
         *     It tracks upload/download usage, expiry times, and online status for inbound clients.
         */
        ClientTraffic: {
            /**
             * Format: int64
             * @example 2097152
             */
            down: number;
            /** @example user1 */
            email: string;
            /** @example true */
            enable: boolean;
            /**
             * Format: int64
             * @example 1735689600000
             */
            expiryTime: number;
            /** @example 14825 */
            id: number;
            /** @example 1 */
            inboundId: number;
            /**
             * Format: int64
             * @example 1735680000000
             */
            lastOnline: number;
            /**
             * Format: int64
             * @example 1735680000000
             */
            lastSubFetch: number;
            /** @example 0 */
            reset: number;
            /**
             * @description ResetCount is how many have fired, so a prepaid plan stops on its own.
             * @example 0
             */
            resetCount: number;
            /**
             * @description ResetDay renews on that day of each calendar month instead of every
             *     Reset days; 0 disables monthly renewal.
             * @example 0
             */
            resetDay: number;
            /**
             * @description ResetMax caps how many times auto-renew may fire; 0 means no cap.
             * @example 0
             */
            resetMax: number;
            /**
             * @description ResetWeekday renews weekly at panel-local midnight: 1 Monday through 7 Sunday.
             * @example 0
             */
            resetWeekday: number;
            /** @example i7tvdpeffi0hvvf1 */
            subId: string;
            /**
             * Format: int64
             * @example 10737418240
             */
            total: number;
            /**
             * Format: int64
             * @example 1048576
             */
            up: number;
            /** @example e18c9a96-71bf-48d4-933f-8b9a46d4290c */
            uuid: string;
        };
        /**
         * @description ClientTrafficWindow is one closed traffic window of a client: usage zeroed at a
         *     reset or an auto-renewal; lifetime = SUM(rows) + live counters.
         */
        ClientTrafficWindow: {
            /**
             * Format: int64
             * @example 1735689600000
             */
            at: number;
            /**
             * Format: int64
             * @example 2097152
             */
            down: number;
            /** @example user1@example.com */
            email: string;
            /**
             * Format: int64
             * @example 14825
             */
            id: number;
            /**
             * @description reset | renew | earlier
             * @example reset
             */
            reason: string;
            /**
             * Format: int64
             * @example 1048576
             */
            up: number;
        };
        /** @description ClientUsageHistory is what the client editor's history button shows. */
        ClientUsageHistory: {
            changes: components["schemas"]["ClientChangeLog"][];
            /**
             * Format: int64
             * @example 2097152
             */
            currentDown: number;
            /**
             * Format: int64
             * @example 1048576
             */
            currentUp: number;
            /** @example user1@example.com */
            email: string;
            /**
             * Format: int64
             * @example 21474836480
             */
            lifetimeDown: number;
            /**
             * Format: int64
             * @example 10737418240
             */
            lifetimeUp: number;
            nodes: components["schemas"]["ClientNodeUsage"][];
            windows: components["schemas"]["ClientTrafficWindow"][];
        };
        /**
         * @description ClientsSummary collects per-bucket counts plus the matching email lists so
         *     the clients page can render the dashboard stat cards and their hover
         *     popovers without shipping the full client array. The counters are exact;
         *     the lists stop at clientSummaryEmailCap entries and only back the popovers.
         */
        ClientsSummary: {
            /** @example 1850 */
            active: number;
            /**
             * @example [
             *       "bob@example.com"
             *     ]
             */
            deactive: string[];
            /** @example 150 */
            deactiveCount: number;
            /** @example [] */
            depleted: string[];
            /** @example 0 */
            depletedCount: number;
            /** @example [] */
            expiring: string[];
            /** @example 0 */
            expiringCount: number;
            /**
             * @example [
             *       "alice@example.com"
             *     ]
             */
            online: string[];
            /** @example 1 */
            onlineCount: number;
            /** @example 2000 */
            total: number;
        };
        DetachCandidate: {
            comment: string;
            email: string;
            enable: boolean;
            id: number;
            inScope: boolean;
        };
        DetachCandidatePage: {
            /** Format: int64 */
            attached: number;
            items: components["schemas"]["DetachCandidate"][];
            /** Format: int64 */
            total: number;
        };
        DetachJobStatus: {
            error?: string;
            processed: number;
            result?: components["schemas"]["DetachSelectionResult"] | (never | null);
            running: boolean;
            total: number;
        };
        DetachScopeSummary: {
            scopeToken: string;
            total: number;
        };
        DetachSelectionResult: {
            detached: number;
            errors: number;
            nodePending?: boolean;
            skipped: number;
        };
        /** @description ExternalLinkInput is one row from the client form's Links tab. */
        ExternalLinkInput: {
            /** @example true */
            enable?: boolean | null;
            /**
             * Format: int64
             * @example 0
             */
            expiryTime?: number;
            /** @example link */
            kind?: string;
            namePrefix?: string;
            /** @example Backup */
            remark?: string;
            /** @example vless://uuid@example.com:443 */
            value: string;
        };
        /**
         * @description FallbackParentInfo carries everything the frontend needs to rewrite a
         *     child inbound's client link: where to connect (the master's address
         *     and port) and which path matched on the master's fallbacks array.
         *     The frontend already has the master inbound in its dbInbounds list,
         *     so we only ship identifiers + the match path here.
         */
        FallbackParentInfo: {
            masterId: number;
            path?: string;
        };
        /** @description GeoCategory is one code inside a database, such as geosite's "google". */
        GeoCategory: {
            /**
             * @example [
             *       "ads",
             *       "cn"
             *     ]
             */
            attributes: string[];
            /** @example google */
            code: string;
            /** @example 1284 */
            entries: number;
        };
        /** @description GeoCategoryPage is one page of categories plus the unpaged total. */
        GeoCategoryPage: {
            items: components["schemas"]["GeoCategory"][];
            /** @example 1043 */
            total: number;
        };
        /**
         * @description GeoEntry is a single rule inside a category: a domain rule for geosite
         *     databases, a CIDR for geoip ones.
         */
        GeoEntry: {
            /** @example domain */
            kind: string;
            /** @example google.com */
            value: string;
        };
        /** @description GeoEntryPage is one page of category entries plus the unpaged total. */
        GeoEntryPage: {
            items: components["schemas"]["GeoEntry"][];
            /** @example 1284 */
            total: number;
        };
        /** @description GeoFile describes one .dat database found in the asset directory. */
        GeoFile: {
            /** @example 1043 */
            categories: number;
            error?: string;
            /** @example site */
            kind: string;
            /**
             * Format: int64
             * @example 1769558400000
             */
            modifiedAt: number;
            /** @example geosite.dat */
            name: string;
            /**
             * Format: int64
             * @example 1467392
             */
            size: number;
        };
        /**
         * @description GeodataTokenIssue reports a routing token the running core would reject,
         *     or would silently match nothing against.
         */
        GeodataTokenIssue: {
            /** @example blabla */
            code?: string;
            /** @example geosite.dat */
            file?: string;
            /** @example categoryMissing */
            reason: string;
            /** @example geosite:blabla */
            token: string;
        };
        GroupClientPage: {
            items: components["schemas"]["GroupClientRow"][];
            maxId?: number;
            scopeToken?: string;
            /**
             * Format: int64
             * @example 120
             */
            total: number;
        };
        GroupClientRow: {
            /** @example Example client */
            comment: string;
            /** @example alice */
            email: string;
            /** @example true */
            enable: boolean;
            /** @example staff */
            group: string;
            /** @example 1 */
            id: number;
            /** @example true */
            inScope: boolean;
            /** @example example-sub-id */
            subId: string;
        };
        GroupClientSelection: {
            clientIds?: number[];
            excludedClientIds?: number[];
            /** @example allMatching */
            mode: string;
            scopeToken?: string;
            search?: string;
        };
        HappLinkResult: {
            /** @example happ://crypt5/example */
            encryptedLink: string;
        };
        /** @description HistoryOfSeeders tracks which database seeders have been executed to prevent re-running. */
        HistoryOfSeeders: {
            id: number;
            seederName: string;
        };
        Host: {
            /** @example cdn.example.com */
            address: string;
            allowInsecure: boolean;
            alpn: string[];
            cipherSuites: string;
            /** Format: int64 */
            createdAt: number;
            echConfigList: string;
            excludeFromSubTypes: string[];
            /**
             * @description FinalMask is a JSON object of xray finalmask masks (tcp/udp/quicParams),
             *     merged into this host's JSON-subscription stream. Empty = no override.
             */
            finalMask: string;
            fingerprint: string;
            groupId: string;
            hostHeader: string;
            /** @example 1 */
            id: number;
            /** @example 1 */
            inboundId: number;
            isDisabled: boolean;
            isHidden: boolean;
            keepSniBlank: boolean;
            /** @enum {string} */
            mihomoIpVersion: "dual" | "ipv4" | "ipv6" | "ipv4-prefer" | "ipv6-prefer";
            mihomoX25519: boolean;
            muxParams: unknown;
            nodeGuids?: string[];
            overrideSniFromAddress: boolean;
            path: string;
            pinnedPeerCertSha256: string[];
            /** @example 8443 */
            port: number;
            /** @example 1 */
            randomCount: number;
            /** @example cdn-front */
            remark: string;
            /**
             * @example same
             * @enum {string}
             */
            security: "same" | "tls" | "none" | "reality";
            serverDescription: string;
            shuffleHost: boolean;
            sni: string;
            sniSharedRandom: boolean;
            snis?: string[];
            sockoptParams: unknown;
            sortOrder: number;
            tags: string[];
            /** Format: int64 */
            updatedAt: number;
            verifyPeerCertByName: string;
            /**
             * @description Single VLESS route value (0-65535) baked into the subscription UUID's 3rd
             *     group (bytes 6-7), which xray reads via net.PortFromBytes(id[6:8]). Empty = none.
             * @example 443
             */
            vlessRoute: string;
        };
        HostGroup: {
            allowInsecure: boolean;
            alpn: string[];
            cipherSuites: string;
            echConfigList: string;
            excludeFromSubTypes: string[];
            finalMask: string;
            fingerprint: string;
            groupId: string;
            hostHeader: string;
            hosts: string[];
            inboundIds: number[];
            isDisabled: boolean;
            isHidden: boolean;
            keepSniBlank: boolean;
            /** @enum {string} */
            mihomoIpVersion: "dual" | "ipv4" | "ipv6" | "ipv4-prefer" | "ipv6-prefer";
            mihomoX25519: boolean;
            muxParams: string;
            nodeGuids: string[];
            overrideSniFromAddress: boolean;
            path: string;
            pinnedPeerCertSha256: string[];
            port: number;
            randomCount: number;
            remark: string;
            /** @enum {string} */
            security: "same" | "tls" | "none" | "reality";
            serverDescription: string;
            shuffleHost: boolean;
            sni: string;
            sniSharedRandom: boolean;
            snis: string[];
            sockoptParams: string;
            sortOrder: number;
            tags: string[];
            verifyPeerCertByName: string;
            vlessRoute: string;
        };
        /**
         * @description HwidSlotStatus is the aggregate device-slot view exposed to subscribers:
         *     counters only, no hwid value or hash, no email, no device metadata.
         */
        HwidSlotStatus: {
            /** @example true */
            active: boolean;
            /** @example false */
            full: boolean;
            /** @example 2 */
            limit: number;
            /** @example 1 */
            registered: number;
            /** @example 1 */
            remaining: number;
        };
        /** @description Inbound represents an Xray inbound configuration with traffic statistics and settings. */
        Inbound: {
            /** @description Client traffic statistics */
            clientStats: components["schemas"]["ClientTraffic"][];
            /** @example false */
            disableFlow: boolean;
            /**
             * Format: int64
             * @description Download traffic in bytes
             */
            down: number;
            /**
             * @description Whether the inbound is enabled
             * @example true
             */
            enable: boolean;
            /**
             * @description Whether to omit this inbound from subscription output while keeping it operational
             * @example false
             */
            excludeFromSub: boolean;
            /**
             * Format: int64
             * @description Expiration timestamp
             */
            expiryTime: number;
            /**
             * @description FallbackParent is populated by the API layer when this inbound is
             *     attached as a fallback child of a VLESS/Trojan TCP-TLS master.
             *     The frontend uses it to rewrite client-share links so they advertise
             *     the master's externally reachable endpoint instead of the child's
             *     loopback listen. Not persisted.
             */
            fallbackParent?: components["schemas"]["FallbackParentInfo"] | (never | null);
            /**
             * @description Unique identifier
             * @example 1
             */
            id: number;
            /**
             * Format: int64
             * @description Last traffic reset timestamp
             */
            lastTrafficResetTime: number;
            /** @description Xray configuration fields */
            listen: string;
            nodeId?: number | null;
            /**
             * @description OriginNodeGuid is the panelGuid of the node that physically hosts this
             *     inbound, propagated up across hops (#4983). Empty for an inbound that
             *     lives on this panel's own xray; set to the originating node's GUID when
             *     the inbound was synced from a node (kept as-is across further hops). Lets
             *     the master attribute a deeply nested inbound to the real node instead of
             *     the intermediate one it was fetched through.
             */
            originNodeGuid?: string;
            /** @example 443 */
            port: number;
            /**
             * @description Older snapshots omit this field.
             *     Keep client usage during scheduled inbound resets
             */
            preserveClientTraffic?: boolean | null;
            /**
             * @example vless
             * @enum {string}
             */
            protocol: "vmess" | "vless" | "trojan" | "shadowsocks" | "wireguard" | "hysteria" | "http" | "mixed" | "tunnel" | "tun" | "mtproto" | "amneziawg" | "tuic" | "masque";
            /**
             * @description Human-readable remark
             * @example VLESS-443
             */
            remark: string;
            settings: unknown;
            shareAddr: string;
            /** @enum {string} */
            shareAddrStrategy: "node" | "listen" | "custom";
            sniffing: unknown;
            streamSettings: unknown;
            /**
             * @description Sort order of this inbound's links in subscription output only (lower first; negatives allowed; 0/omitted → 1; ties by id)
             * @example 1
             */
            subSortIndex: number;
            /** @example in-443-tcp */
            tag: string;
            /**
             * Format: int64
             * @description Total traffic limit in bytes
             */
            total: number;
            /**
             * @description Traffic reset schedule
             * @enum {string}
             */
            trafficReset: "never" | "hourly" | "daily" | "weekly" | "monthly";
            /**
             * @description Day of month for monthly traffic resets
             * @example 1
             */
            trafficResetDay: number;
            /**
             * Format: int64
             * @description Upload traffic in bytes
             */
            up: number;
        };
        InboundBadgeClient: {
            comment: string;
            email: string;
        };
        InboundBadgePage: {
            available: boolean;
            hasMore: boolean;
            items: components["schemas"]["InboundBadgeClient"][];
            /** Format: int64 */
            observedAt: number;
            page: number;
            pageSize: number;
            revision: string;
            stale: boolean;
            total: number;
        };
        /** @description InboundClientIps stores IP addresses associated with inbound clients for access control. */
        InboundClientIps: {
            clientEmail: string;
            id: number;
            ips: unknown;
        };
        InboundFallback: {
            alpn: string;
            childId: number;
            dest: string;
            id: number;
            masterId: number;
            name: string;
            path: string;
            sortOrder: number;
            xver: number;
        };
        InboundInfoPage: {
            inbound?: components["schemas"]["Inbound"] | (never | null);
            /** @example 50 */
            peerOffset: number;
            /** @example 120 */
            totalPeers: number;
        };
        InboundMovePreview: {
            /** @example 80 */
            clientCount: number;
            /** @example 42 */
            inboundId: number;
            /** @example 443 */
            port: number;
            snapshotDigest: string;
            /** @example 192.0.2.1 */
            sourceAddress: string;
            /** @example Master */
            sourceName: string;
            /** @example 0 */
            sourceNodeId: number;
            /** @example 192.0.2.2 */
            targetAddress: string;
            /** @example Edge */
            targetName: string;
            /** @example 2 */
            targetNodeId: number;
            /** @example true */
            wasEnabled: boolean;
        };
        InboundMoveStatus: {
            inboundId: number;
            operationId: string;
            phase: string;
            sourceNodeId: number;
            step: string;
            targetNodeId: number;
        };
        InboundOption: {
            /**
             * @description AwgServer carries the full AmneziaWG server block (keys, subnet,
             *     obfuscation params) so the clients page can render a downloadable
             *     per-client .conf without a second round trip.
             */
            awgServer?: components["schemas"]["ServerSettings"] | (never | null);
            /** @example true */
            enable: boolean;
            /** @example 1 */
            id: number;
            listen?: string;
            mtprotoDomain?: string;
            network?: string;
            /**
             * @description Share-host resolution inputs, mirroring the subscription's
             *     resolveInboundAddress so the clients page renders a node-managed WireGuard
             *     Endpoint that points at the node, not the master panel. NodeAddress is the
             *     hosting node's externally reachable address (empty for this panel's own
             *     inbounds); Listen and ShareAddrStrategy/ShareAddr feed the same
             *     node→listen→custom fallback the share/QR links already use.
             */
            nodeAddress?: string;
            /**
             * @description Hosting node; nil for this panel's own inbounds. Lets the clients
             *     page map a node filter onto inbound IDs (#4997).
             */
            nodeId?: number | null;
            /** @example 443 */
            port: number;
            /** @example vless */
            protocol: string;
            /** @example VLESS-443 */
            remark: string;
            security?: string;
            shareAddr?: string;
            shareAddrStrategy?: string;
            ssMethod: string;
            /** @example in-443-tcp */
            tag: string;
            /** @example true */
            tlsFlowCapable: boolean;
            /** @description TlsServerName is a TLS inbound's serverName: the SNI its share links carry unless a host replaces it. */
            tlsServerName?: string;
            tuicServer?: components["schemas"]["TuicServerSettings"] | (never | null);
            /** @description WgClientAllowedIPs is the exported .conf's [Peer] AllowedIPs (#7343). */
            wgClientAllowedIPs?: string;
            wgDns?: string;
            wgMtu?: number;
            wgPublicKey?: string;
        };
        /** @description InboundSummaryCounts mirrors the current Inbounds rollup. Expiring is a subset of Active. */
        InboundSummaryCounts: {
            active: number;
            depleted: number;
            disabled: number;
            expiring: number;
            total: number;
        };
        InboundSummaryFallback: {
            masterId: number;
            path: string;
        };
        /** @description InboundSummaryFallbackDefaults provides the match fields used when selecting a child. */
        InboundSummaryFallbackDefaults: {
            alpn: string;
            name: string;
            path: string;
        };
        /**
         * @description InboundSummaryRow is independent of the full inbound settings model.
         *     Online is nil when an observation is not available or complete.
         */
        InboundSummaryRow: {
            counts: components["schemas"]["InboundSummaryCounts"];
            /** Format: int64 */
            down: number;
            enable: boolean;
            excludeFromSub: boolean;
            /** Format: int64 */
            expiryTime: number;
            fallbackDefaults?: components["schemas"]["InboundSummaryFallbackDefaults"] | (never | null);
            fallbackParent?: components["schemas"]["InboundSummaryFallback"] | (never | null);
            /** @example 1 */
            id: number;
            /** Format: int64 */
            lastTrafficResetTime: number;
            legacyFallbackMasterId?: number;
            listen: string;
            network: string;
            /** Format: int64 */
            nextRefreshAt?: number;
            nodeId?: number | null;
            /** Format: int64 */
            observedAt?: number;
            online?: number | null;
            onlineAttribution: string;
            originNodeGuid: string;
            port: number;
            protocol: string;
            /** @example VLESS-443 */
            remark: string;
            security: string;
            shareAddr: string;
            shareAddrStrategy: string;
            subSortIndex: number;
            tag: string;
            /** Format: int64 */
            total: number;
            trafficReset: string;
            trafficResetDay: number;
            udpSupported: boolean;
            /** Format: int64 */
            up: number;
        };
        /**
         * @description InboundTagChangeCheck reports advisory availability for a proposed tag and
         *     counts of local template references to the inbound's current tag (not a guaranteed rewrite).
         */
        InboundTagChangeCheck: {
            /**
             * @description LoopbackRefs counts local loopback outbounds currently referencing the inbound's current tag.
             * @example 1
             */
            loopbackRefs: number;
            reason: string;
            /**
             * @description RoutingRefs counts local routing rules currently referencing the inbound's current tag.
             * @example 2
             */
            routingRefs: number;
            /** @example false */
            unchanged: boolean;
            /** @example true */
            valid: boolean;
        };
        InboundTrafficSummary: {
            /**
             * Format: int64
             * @example 2097152
             */
            down: number;
            /** @example true */
            enable: boolean;
            /** @example 1 */
            id: number;
            /**
             * Format: int64
             * @example 10737418240
             */
            total: number;
            /**
             * Format: int64
             * @example 1048576
             */
            up: number;
        };
        LogEntry: {
            /**
             * Format: date-time
             * @example 2025-01-01T12:00:00Z
             */
            DateTime: string;
            /** @example alice@example.com */
            Email: string;
            /** @example 0 */
            Event: number;
            /** @example 192.0.2.10:54321 */
            FromAddress: string;
            /** @example inbound-443 */
            Inbound: string;
            /** @example direct */
            Outbound: string;
            /** @example example.com:443 */
            ToAddress: string;
        };
        MLDSA65Response: {
            /** @example mldsa65-seed */
            seed: string;
            /** @example mldsa65-verify */
            verify: string;
        };
        MLKEM768Response: {
            /** @example mlkem768-client */
            client: string;
            /** @example mlkem768-seed */
            seed: string;
        };
        /**
         * @description MasterRouting holds the routing rules one master panel sent to this panel;
         *     Rules is the JSON array merged ahead of this panel's own rules.
         */
        MasterRouting: {
            /** @example 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08 */
            hash: string;
            /** @example 6f0c2f0e-8a52-4b0e-9d5e-3f1c2a7b9e10 */
            masterGuid: string;
            /** @example [{"type":"field","domain":["geosite:category-ads-all"],"outboundTag":"blocked"}] */
            rules: string;
            /**
             * Format: int64
             * @example 1700000000000
             */
            updatedAt: number;
        };
        /** @description MasterRoutingAck is a node's answer to a routing push: the hash it now holds. */
        MasterRoutingAck: {
            /** @example 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08 */
            hash: string;
        };
        /**
         * @description MixedProxyAccount is one usable settings.accounts entry; Number is its 1-based position
         *     there, so a malformed entry skipped before it leaves the numbering of the editor intact.
         */
        MixedProxyAccount: {
            /** @example 1 */
            number: number;
            /** @example example@pass */
            pass: string;
            /** @example alice */
            user: string;
        };
        /**
         * @description MixedProxyEndpoint is one address the subscription advertises for the inbound, written
         *     host:port with an IPv6 host in brackets.
         */
        MixedProxyEndpoint: {
            /** @example proxy.example.com:8080 */
            address: string;
            links: components["schemas"]["MixedProxyLink"][];
        };
        /**
         * @description MixedProxyLink is one account's copy formats on an endpoint; Account 0 is the anonymous
         *     set of a noauth inbound. Plain is "" when a colon would make it ambiguous; behind TLS only HTTP is set.
         */
        MixedProxyLink: {
            /** @example 1 */
            account: number;
            /** @example http://alice:example%40pass@proxy.example.com:8080 */
            http: string;
            /** @example proxy.example.com:8080:alice:example@pass */
            plain: string;
            /** @example socks5://alice:example%40pass@proxy.example.com:8080 */
            socks5: string;
            /** @example socks5h://alice:example%40pass@proxy.example.com:8080 */
            socks5h: string;
            /** @example https://t.me/socks?server=proxy.example.com&port=8080&user=alice&pass=example%40pass */
            telegram: string;
        };
        /** @description MixedProxyLinks is what the inbound info window copies for a Mixed (SOCKS/HTTP) inbound. */
        MixedProxyLinks: {
            accounts: components["schemas"]["MixedProxyAccount"][];
            endpoints: components["schemas"]["MixedProxyEndpoint"][];
        };
        Msg: {
            msg: string;
            obj: unknown;
            success: boolean;
        };
        NetworkInterfaceOption: {
            /** @example eth0 */
            name: string;
            /** @example true */
            up: boolean;
        };
        NetworkInterfacesResponse: {
            /** @example eth0 */
            automatic: string;
            automaticError: string;
            interfaces: components["schemas"]["NetworkInterfaceOption"][];
        };
        NetworkTrafficSelection: {
            /** @example true */
            available: boolean;
            error: string;
            /** @example manual */
            mode: string;
            /** @example eth0 */
            name: string;
        };
        NewUUIDResponse: {
            /** @example 550e8400-e29b-41d4-a716-446655440000 */
            uuid: string;
        };
        /**
         * @description Node represents a remote 3x-ui panel registered with the central panel.
         *     The central panel polls each node's existing /panel/api/server/status
         *     endpoint over HTTP using the per-node ApiToken to populate the runtime
         *     status fields below.
         */
        Node: {
            /** @example 23 */
            activeCount: number;
            /** @example node1.example.com */
            address: string;
            allowPrivateAddress: boolean;
            /** @example / */
            basePath: string;
            /** @example 27 */
            clientCount: number;
            configDirty: boolean;
            /** Format: int64 */
            configDirtyAt: number;
            /** @example 23.5 */
            cpuPct: number;
            /**
             * Format: int64
             * @example 1700000000
             */
            createdAt: number;
            /** @example 1 */
            depletedCount: number;
            /** @example 3 */
            disabledCount: number;
            /** @example true */
            enable: boolean;
            /**
             * @description Guid is the remote panel's stable self-identifier (its panelGuid),
             *     learned from each heartbeat. It is the globally stable node identity used
             *     to attribute online clients/inbounds to the physical node across a chain
             *     of nodes (#4983); panel-local autoincrement ids don't survive a hop.
             *     Observed-state only — never user-edited.
             */
            guid: string;
            /** @example 1 */
            id: number;
            /** @example 5 */
            inboundCount: number;
            /** @enum {string} */
            inboundSyncMode: "all" | "selected";
            inboundTags: string[];
            lastError: string;
            /**
             * Format: int64
             * @description unix seconds, 0 = never
             * @example 1700000000
             */
            lastHeartbeat: number;
            /** @example 42 */
            latencyMs: number;
            /** @example 45.1 */
            memPct: number;
            /** @example de-fra-1 */
            name: string;
            /**
             * Format: int64
             * @example 2097152
             */
            netDown: number;
            /**
             * Format: int64
             * @example 1048576
             */
            netUp: number;
            /** @example 3 */
            onlineCount: number;
            /**
             * @description OnlineTotalCount also counts clients on inbounds this panel does not sync.
             * @example 7
             */
            onlineTotalCount: number;
            outboundTag: string;
            /** @example v3.x.x */
            panelVersion: string;
            /**
             * @description ParentGuid + Transitive are set only when a node is surfaced as part of a
             *     node tree (#4983): direct nodes carry the master panel's own GUID, a
             *     transitive sub-node carries its parent node's GUID. Transitive nodes are
             *     read-only projections (Id == 0, not persisted) — never edited or deployed.
             */
            parentGuid?: string;
            pinnedCertSha256: string;
            /** @example 2053 */
            port: number;
            remark: string;
            routingError: string;
            routingHash: string;
            /**
             * @example https
             * @enum {string}
             */
            scheme: "http" | "https";
            /**
             * @description SharedRouting is the operator's choice; RoutingHash is what the node last
             *     confirmed it holds, and RoutingError why the last delivery was refused.
             */
            sharedRouting: boolean;
            /**
             * @description Heartbeat-updated fields. UpdatedAt advances on every probe even when
             *     the row is otherwise unchanged so the UI's "last seen" tooltip is
             *     truthful without us having to read LastHeartbeat separately.
             *     online|offline|unknown
             * @example online
             */
            status: string;
            telemetry?: components["schemas"]["NodeTelemetry"] | (never | null);
            /** @enum {string} */
            tlsVerifyMode: "verify" | "skip" | "pin" | "mtls";
            transitive?: boolean;
            /** @description Nil on legacy rows and responses: zero remains a valid measured value. */
            unavailableMetrics?: string[];
            /**
             * Format: int64
             * @example 1700000000
             */
            updatedAt: number;
            /**
             * Format: int64
             * @example 86400
             */
            uptimeSecs: number;
            xrayError: string;
            /**
             * @description XrayState and XrayError are captured from the remote node's /panel/api/server/status
             *     during heartbeats. They let the central panel distinguish "panel API reachable"
             *     (status=online) from "Xray core itself has failed on the node" for monitoring.
             */
            xrayState: string;
            /** @example 25.10.31 */
            xrayVersion: string;
        };
        NodeClientTraffic: {
            /**
             * Format: int64
             * @description CounterEpoch changes when the counters start again from zero.
             * @example 1
             */
            counterEpoch?: number;
            /**
             * Format: int64
             * @example 2097152
             */
            down: number;
            /** @example user1 */
            email: string;
            /** @example true */
            enable: boolean;
            /**
             * Format: int64
             * @example 1735689600000
             */
            expiryTime: number;
            /** @example 14825 */
            id: number;
            /** @example 1 */
            inboundId: number;
            /**
             * Format: int64
             * @example 1735680000000
             */
            lastOnline: number;
            reset: number;
            resetCount: number;
            resetDay: number;
            resetMax: number;
            resetWeekday: number;
            /**
             * Format: int64
             * @example 10737418240
             */
            total: number;
            /**
             * Format: int64
             * @example 1048576
             */
            up: number;
        };
        NodeFleetCounts: {
            /** @example 90 */
            activeCount: number;
            /** @example 100 */
            clientCount: number;
            /** @example 2 */
            depletedCount: number;
            /** @example 8 */
            disabledCount: number;
            /** @example 8 */
            inboundCount: number;
            onlineComplete?: boolean | null;
            /** @example 20 */
            onlineCount: number;
        };
        NodeInboundTraffic: {
            /**
             * Format: int64
             * @description CounterEpoch changes when the counters start again from zero.
             * @example 1
             */
            counterEpoch?: number;
            /** Format: int64 */
            down: number;
            /** @example 1 */
            id: number;
            /** Format: int64 */
            up: number;
        };
        NodeMasterView: {
            counts: components["schemas"]["NodeFleetCounts"];
            /** @example v3.12.0 */
            panelVersion?: string;
            telemetry?: components["schemas"]["NodeTelemetry"] | (never | null);
            xrayError?: string;
            /** @example running */
            xrayState?: string;
            /** @example 26.1.1 */
            xrayVersion?: string;
        };
        /**
         * @description NodeMutationRequest is the node write/probe contract. ApiToken is accepted
         *     only as input. On update, nil means keep the stored token; replacement and
         *     clearing are explicit and mutually exclusive.
         */
        NodeMutationRequest: {
            address: string;
            allowPrivateAddress: boolean;
            apiToken?: string | null;
            basePath: string;
            clearApiToken?: boolean;
            /**
             * @description Enable left out means true for a new node and no change for a saved one.
             * @example true
             */
            enable?: boolean | null;
            id: number;
            /** @enum {string} */
            inboundSyncMode: "all" | "selected";
            inboundTags: string[];
            name: string;
            outboundTag: string;
            pinnedCertSha256: string;
            port: number;
            remark: string;
            /** @enum {string} */
            scheme: "http" | "https";
            /** @enum {string} */
            tlsVerifyMode: "verify" | "skip" | "pin" | "mtls";
        };
        /** @description NodeOnlineObservation is for display only. It carries no live identities. */
        NodeOnlineObservation: {
            /** @example fetch */
            failure?: string;
            /**
             * Format: int64
             * @example 1735689600000
             */
            observedAt?: number;
            /** @example fresh */
            status: string;
            /** @example 5 */
            synced: number;
            /** @example 9 */
            total: number;
        };
        NodeOverview: {
            fleet: components["schemas"]["NodeFleetCounts"];
            master: components["schemas"]["NodeMasterView"];
            nodes: (components["schemas"]["NodeView"] | (never | null))[];
        };
        NodePendingDeleteItem: {
            /** @example unbound */
            bindingStage: string;
            /** @example alice@example.test */
            email: string;
            /**
             * Format: int64
             * @example 1700000060000
             */
            lastAttemptAt?: number | null;
            /**
             * Format: int64
             * @example 1700000360000
             */
            nextRetryAfterAt?: number | null;
            /**
             * Format: int64
             * @example 1700000000000
             */
            queuedAt?: number | null;
            /** @example receiver_identity_mismatch */
            reason: string;
        };
        NodePendingDeleteReasonCounts: {
            /**
             * Format: int64
             * @example 0
             */
            boundPeerRequired: number;
            /**
             * Format: int64
             * @example 0
             */
            ordinary: number;
            /**
             * Format: int64
             * @example 1
             */
            originalIdentityUnavailable: number;
            /**
             * Format: int64
             * @example 0
             */
            other: number;
            /**
             * Format: int64
             * @example 2
             */
            receiverIdentityMismatch: number;
        };
        NodePendingDeletesPage: {
            /** @example false */
            hasMore: boolean;
            items: components["schemas"]["NodePendingDeleteItem"][];
            /** @example alice@example.test */
            nextCursor: string;
            /** @example 2 */
            nodeId: number;
            summary?: components["schemas"]["NodePendingDeletesSummary"] | (never | null);
        };
        NodePendingDeletesRequest: {
            /** @example alice@example.test */
            afterEmail?: string;
            /** @example true */
            includeSummary?: boolean | null;
            /** @example 50 */
            limit?: number | null;
        };
        NodePendingDeletesSummary: {
            countsByReason: components["schemas"]["NodePendingDeleteReasonCounts"];
            /**
             * Format: int64
             * @example 1700000300000
             */
            nextRetryAfterAt?: number | null;
            /**
             * Format: int64
             * @example 1700000000000
             */
            oldestQueuedAt?: number | null;
            /**
             * Format: int64
             * @example 3
             */
            quarantined: number;
            /**
             * Format: int64
             * @example 3
             */
            totalPending: number;
        };
        NodeSnapshotAttachment: {
            /** @example user1 */
            email: string;
            /** @example 1 */
            inboundId: number;
        };
        NodeSnapshotInboundRef: {
            /** @example 1 */
            id: number;
            /** @example 0000000000000000000000000000000000000000000000000000000000000001 */
            token: string;
        };
        NodeSnapshotStructure: {
            attachments: components["schemas"]["NodeSnapshotAttachment"][];
            inboundRefs?: components["schemas"]["NodeSnapshotInboundRef"][];
            inbounds: components["schemas"]["Inbound"][] | null;
        };
        /** @description NodeTelemetry describes one host sample. Nil metrics were not measured. */
        NodeTelemetry: {
            /** @example 12.5 */
            cpuPct?: number | null;
            /** @example 0.25 */
            load1?: number | null;
            /** @example 0.12 */
            load15?: number | null;
            /** @example 0.18 */
            load5?: number | null;
            /** @example 8 */
            logicalCores?: number | null;
            /**
             * Format: int64
             * @example 1073741824
             */
            memAvailableBytes?: number | null;
            /**
             * Format: int64
             * @example 4294967296
             */
            memTotalBytes?: number | null;
            /**
             * Format: int64
             * @example 2147483648
             */
            memUsedBytes?: number | null;
            /**
             * Format: int64
             * @example 2048
             */
            netDown?: number | null;
            /**
             * Format: int64
             * @example 1024
             */
            netUp?: number | null;
            /** @example 4 */
            physicalCores?: number | null;
            /** @example container */
            resourceScope?: string;
            /**
             * Format: int64
             * @example 125
             */
            sampleAgeMillis?: number | null;
            /**
             * Format: int64
             * @example 1700000000000
             */
            sampledAt: number;
            /** @example 75 */
            tcpCount?: number | null;
            /** @example 12 */
            udpCount?: number | null;
            /**
             * Format: int64
             * @example 3600
             */
            uptimeSecs?: number | null;
        };
        /** @description NodeTrafficSnapshotV1 carries complete counters every tick; only unchanged structure is omitted. */
        NodeTrafficSnapshotV1: {
            activeInboundTree: {
                [key: string]: string[];
            };
            clients: components["schemas"]["NodeClientTraffic"][];
            /**
             * Format: int64
             * @example 42
             */
            configSequence?: number;
            inboundTraffic: components["schemas"]["NodeInboundTraffic"][];
            lastOnlineMap: {
                [key: string]: number;
            };
            onlineEmails: string[];
            onlineTree: {
                [key: string]: string[];
            };
            /** @example 0000000000000000000000000000000000000000000000000000000000000001 */
            revision: string;
            structure?: components["schemas"]["NodeSnapshotStructure"] | (never | null);
            structureRevision?: string;
            /** @example 1 */
            version: number;
        };
        /**
         * @description NodeView is the browser/API read contract for nodes. Credentials are
         *     write-only: responses expose only whether a node has a token configured.
         */
        NodeView: {
            /** @example 20 */
            activeCount: number;
            /** @example node.example.com */
            address: string;
            /** @example false */
            allowPrivateAddress: boolean;
            /** @example / */
            basePath: string;
            /** @example 25 */
            clientCount: number;
            /** @example false */
            configDirty: boolean;
            /**
             * Format: int64
             * @example 0
             */
            configDirtyAt: number;
            /** @example 12.5 */
            cpuPct: number;
            /**
             * Format: int64
             * @example 1700000000
             */
            createdAt: number;
            /** @example 1 */
            depletedCount: number;
            /** @example 2 */
            disabledCount: number;
            /** @example true */
            enable: boolean;
            /** @example node-guid */
            guid: string;
            /** @example true */
            hasApiToken: boolean;
            /**
             * Format: int64
             * @example 1250
             */
            heartbeatAgeMillis?: number | null;
            /** @example 1 */
            id: number;
            /** @example 3 */
            inboundCount: number;
            /** @example all */
            inboundSyncMode: string;
            /**
             * @example [
             *       "in-443-tcp"
             *     ]
             */
            inboundTags: string[];
            lastError: string;
            /**
             * Format: int64
             * @example 1700000000
             */
            lastHeartbeat: number;
            /** @example 42 */
            latencyMs: number;
            /** @example 45.2 */
            memPct: number;
            /** @example edge-1 */
            name: string;
            /**
             * Format: int64
             * @example 1048576
             */
            netDown: number;
            /**
             * Format: int64
             * @example 2097152
             */
            netUp: number;
            /** @example 5 */
            onlineCount: number;
            onlineObservation?: components["schemas"]["NodeOnlineObservation"] | (never | null);
            /** @example 9 */
            onlineTotalCount: number;
            /** @example direct */
            outboundTag: string;
            /** @example v3.x.x */
            panelVersion: string;
            parentGuid?: string;
            pinnedCertSha256: string;
            /** @example 2053 */
            port: number;
            /** @example Primary edge */
            remark: string;
            routingError: string;
            routingHash: string;
            /** @example https */
            scheme: string;
            /** @example false */
            sharedRouting: boolean;
            /** @example online */
            status: string;
            telemetry?: components["schemas"]["NodeTelemetry"] | (never | null);
            /** @example verify */
            tlsVerifyMode: string;
            /** @example false */
            transitive?: boolean;
            unavailableMetrics?: string[];
            /**
             * Format: int64
             * @example 1700003600
             */
            updatedAt: number;
            /**
             * Format: int64
             * @example 86400
             */
            uptimeSecs: number;
            xrayError: string;
            /** @example running */
            xrayState: string;
            /** @example 25.10.31 */
            xrayVersion: string;
        };
        /** @description OpenVPNFinding is the redacted subset of the library's diagnostic metadata. */
        OpenVPNFinding: {
            capability: string;
            code?: string;
            directive?: string;
            line: number;
        };
        /**
         * @description OpenVPNPreflightReport contains only registry names, line numbers and stable codes.
         *     Terminal is the first strict validation failure, even if inspection also found it.
         */
        OpenVPNPreflightReport: {
            entries: components["schemas"]["OpenVPNFinding"][];
            inspected: boolean;
            terminal?: components["schemas"]["OpenVPNFinding"] | (never | null);
            truncated: boolean;
            validated: boolean;
        };
        /** @description OutboundTraffics tracks traffic statistics for Xray outbound connections. */
        OutboundTraffics: {
            /** Format: int64 */
            down: number;
            id: number;
            tag: string;
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            up: number;
        };
        /** @description PanelRestart describes the listener that took the restart call and the one that follows. */
        PanelRestart: {
            /** @example 2053 */
            nextPort: number;
            /** @example false */
            nextTls: boolean;
            /** @example 2053 */
            port: number;
            /** @example false */
            tls: boolean;
        };
        /**
         * @description PanelUpdateStatus reports the outcome of the most recently launched panel
         *     self-update. RunID lets the caller confirm this status belongs to the
         *     update it started rather than a stale result left over from an earlier
         *     run; State is one of "pending", "success", or "failed". RunID is a decimal
         *     string, not a JSON number: it's a formatted UnixNano timestamp, and
         *     JavaScript's number type can't represent that precisely (it exceeds
         *     Number.MAX_SAFE_INTEGER), which would let two different runs round to the
         *     same value on the wire and defeat the whole point of this field.
         */
        PanelUpdateStatus: {
            /** @example 0 */
            exitCode: number;
            /**
             * Format: int64
             * @example 1735689612
             */
            finishedAt: number;
            /** @example 1735689600123456789 */
            runId: string;
            /** @example success */
            state: string;
        };
        /**
         * @description PeerActivity is one peer's live embedded-Device-reported state, the
         *     counterpart of an Xray access-log entry: a tunnel logs no requests, only
         *     handshakes and bytes.
         */
        PeerActivity: {
            /** @example 10.8.1.2/32 */
            allowedIPs: string;
            /**
             * Format: int64
             * @example 4194304
             */
            down: number;
            /** @example peer@example.com */
            email: string;
            /** @example 203.0.113.9:51820 */
            endpoint: string;
            /**
             * Format: int64
             * @description Handshake is unix milliseconds, 0 when the peer has never connected.
             * @example 1735732800000
             */
            handshake: number;
            /** @example 1 */
            inboundId: number;
            /** @example awg1 */
            interface: string;
            /** @example true */
            online: boolean;
            /** @example inbound-51820 */
            tag: string;
            /**
             * Format: int64
             * @example 1048576
             */
            up: number;
        };
        ProbeResultUI: {
            /** @example 12.5 */
            cpuPct: number;
            error: string;
            /** @example 42 */
            latencyMs: number;
            /** @example 45.2 */
            memPct: number;
            /** @example v3.x.x */
            panelVersion: string;
            /** @example online */
            status: string;
            unavailableMetrics?: string[];
            /**
             * Format: int64
             * @example 86400
             */
            uptimeSecs: number;
            xrayError: string;
            /**
             * @description XrayState/XrayError are populated on successful probes even when the node's
             *     Xray core is not healthy. The UI uses them for a distinct "panel ok, xray failed" indicator.
             */
            xrayState: string;
            /** @example 25.10.31 */
            xrayVersion: string;
        };
        /** @description Readiness is the host's ability to run any kernel-mode inbound at all. */
        Readiness: {
            /**
             * @example [
             *       {
             *         "code": "tools",
             *         "detail": "awg"
             *       }
             *     ]
             */
            blockers: components["schemas"]["Blocker"][];
            /** @example sudo /usr/local/x-ui/x-ui install-awg-kernel */
            installCommand: string;
            /** @example false */
            ready: boolean;
        };
        RealityScanResult: {
            /** @example h2 */
            alpn: string;
            /**
             * @description CertChainBytes is the sum of DER lengths of the presented peer chain.
             *     xray-core ML-DSA-65 REALITY needs >= 3500 bytes (constant lives in xray-core).
             * @example 3427
             */
            certChainBytes: number;
            /**
             * @description CertChainValid ignores the name: a trusted chain presented for other names
             *     still has serverNames the panel can offer instead of the failing SNI.
             * @example true
             */
            certChainValid: boolean;
            /** @example Google Trust Services */
            certIssuer: string;
            /** @example cloudflare.com */
            certSubject: string;
            /** @example true */
            certValid: boolean;
            /** @example X25519 */
            curveID: string;
            /** @example true */
            feasible: boolean;
            /** @example true */
            h2: boolean;
            /** @example www.cloudflare.com */
            host: string;
            /** @example 104.16.124.96 */
            ip: string;
            /** @example 180 */
            latencyMs: number;
            /** @example 2026-08-01T00:00:00Z */
            notAfter: string;
            /** @example 443 */
            port: number;
            /**
             * @description PrivateTarget marks a target that resolves to a loopback/private/link-local
             *     address: blocked before the probe unless the caller opted in, then flagged.
             * @example false
             */
            privateTarget: boolean;
            reason: string;
            serverNames: string[];
            /** @example www.cloudflare.com:443 */
            target: string;
            /** @example true */
            tls13: boolean;
            /** @example 1.3 */
            tlsVersion: string;
            /** @example true */
            x25519: boolean;
        };
        /**
         * @description RealityWatchEntry is what the admin sets per inbound: spare targets (host:port) in order
         *     of preference, and whether a dead target is replaced without asking.
         */
        RealityWatchEntry: {
            /** @example true */
            auto: boolean;
            /**
             * @example [
             *       "www.example.com:443"
             *     ]
             */
            spares: string[];
        };
        /** @description RealityWatchEvent is one switch (To set) or a failed attempt to find a working spare. */
        RealityWatchEvent: {
            /**
             * Format: int64
             * @example 1793000000
             */
            at: number;
            /** @example old.example.com:443 */
            from: string;
            /** @example TLS handshake failed: EOF */
            reason: string;
            /** @example www.example.com:443 */
            to: string;
        };
        RealityWatchStatus: {
            /** @example true */
            auto: boolean;
            /**
             * Format: int64
             * @example 1793000000
             */
            checkedAt: number;
            events: components["schemas"]["RealityWatchEvent"][];
            /** @example 0 */
            fails: number;
            /** @example 3 */
            inboundId: number;
            /** @example 180 */
            latencyMs: number;
            /** @example true */
            ok: boolean;
            reason: string;
            /**
             * @example [
             *       "old.example.com"
             *     ]
             */
            serverNames: string[];
            /**
             * @example [
             *       "www.example.com:443"
             *     ]
             */
            spares: string[];
            /** @example old.example.com:443 */
            target: string;
        };
        RemoteInboundOption: {
            /** @example 7 */
            id: number;
            /** @example 127.0.0.1 */
            listen: string;
            /**
             * @description OriginNodeGuid is the panelGuid of the server the inbound runs on; empty from older builds.
             * @example node-guid
             */
            originNodeGuid?: string;
            /** @example 443 */
            port: number;
            /** @example vless */
            protocol: string;
            /** @example VLESS-443 */
            remark: string;
            /** @example in-443 */
            tag: string;
        };
        /**
         * @description ServerSettings is the "server" block of an AmneziaWG inbound's Settings
         *     JSON: the interface-level configuration shared by every client/peer. The
         *     listen port is deliberately not duplicated here — it lives on the inbound
         *     row itself (Inbound.Port), like every other protocol.
         */
        ServerSettings: {
            /**
             * @description ClientAllowedIPs is the export-only [Peer] AllowedIPs of client configs
             *     (#7072); blank keeps the full tunnel. Never touches server-side peers.
             */
            clientAllowedIPs?: string;
            contentPaddingAddition?: string;
            disableCookies: boolean;
            /**
             * @description ExternalInterface, IPv6Enabled, and IPv6ExternalInterface are live
             *     again as of Phase 3.5 -- see the matching fields on Instance for what
             *     they gate (internal/amneziawgnet's IPv6-address-alias mechanism).
             *     IPv6Subnet was never actually vestigial either: InstanceFromInbound
             *     already consumes it (via serverAddressV6) to build the server's own
             *     tunnel address, same as always. Only RouteThroughXray, below, remains
             *     genuinely vestigial as of the hard cutover to the embedded path
             *     (internal/amneziawgnet) -- read from existing stored settings for
             *     backward compatibility, but not acted on by anything.
             */
            externalInterface?: string;
            h1: string;
            h2: string;
            h3: string;
            h4: string;
            /**
             * @description HeaderProtectionKey and ContentPaddingAddition are AmneziaWG 3.0
             *     fields, flat and top-level for the same tools/openapigen reason as
             *     the block above; Obfuscation() below folds them back into
             *     Obfuscation31's own identically named fields.
             *     HeaderProtectionKey is a base64 32-byte key; empty (the default)
             *     disables AWG 3.0 header protection. A non-empty value requires
             *     every one of S1-S4 above to be >= 12 -- ValidateObfuscation
             *     enforces this at save time, not just at IpcSet time.
             *     ContentPaddingAddition is a "low-high" range or bare integer, the
             *     same grammar and uint32 cap as H1-H4.
             */
            headerProtectionKey?: string;
            i1?: string;
            i2?: string;
            i3?: string;
            i4?: string;
            i5?: string;
            ipv6Enabled?: boolean;
            ipv6ExternalInterface?: string;
            ipv6Subnet?: string;
            /**
             * @description Obfuscation31's fields, repeated flat (not embedded) rather than
             *     nested under their own key: encoding/json would happily inline an
             *     embedded Obfuscation31 the same way, but the frontend's Go->Zod/TS
             *     generator (tools/openapigen) does not — it emits a genuinely nested
             *     `obfuscation31` object, which would silently diverge from the real
             *     wire JSON. See Obfuscation() below for the manager-facing conversion.
             */
            jc: number;
            jmax: number;
            jmin: number;
            keepaliveTimeout?: string;
            /**
             * @description KernelMode runs this inbound on the AmneziaWG kernel module (internal/amneziawgkern)
             *     instead of the embedded amneziawg-go + gVisor stack.
             */
            kernelMode?: boolean;
            maxHandshakeAttempts?: string;
            mtu?: number;
            /**
             * @description PrimaryDNS/SecondaryDNS seed client configs' DNS line. Blank is
             *     meaningful, so no omitempty: a dropped key resurrects frontend defaults.
             */
            primaryDns: string;
            privateKey: string;
            publicKey: string;
            /**
             * @description RandomTrailers/DisableCookies mirror Instance's identically named
             *     AmneziaWG 3.1 fields -- see that type's own doc comment for the real
             *     protocol/interop details. Both real bool fields (not omitempty):
             *     buildUAPIConfig always emits both lines explicitly so the
             *     reconfigure-in-place diff correctly notices a true->false edit, not
             *     just false->true.
             */
            randomTrailers: boolean;
            rejectAfterTime?: string;
            /**
             * @description RekeyAfterTime/RekeyTimeout/RejectAfterTime/KeepaliveTimeout/
             *     MaxHandshakeAttempts mirror Instance's identically named fields --
             *     see that type's own doc comment for the grammar/width/real-default
             *     details. Flat and top-level for the same tools/openapigen reason as
             *     the rest of this struct.
             */
            rekeyAfterTime?: string;
            rekeyTimeout?: string;
            routeThroughXray?: boolean;
            s1: number;
            s2: number;
            s3: number;
            s4: number;
            secondaryDns: string;
            subnetCidr: number;
            subnetIp: string;
        };
        /** @description Setting stores key-value configuration settings for the 3x-ui panel. */
        Setting: {
            id: number;
            key: string;
            value: string;
        };
        /**
         * @description SharedRouting is the rule list this panel keeps on the nodes it selects. Hash names
         *     the enabled rules and is what a node's routingHash is compared with.
         */
        SharedRouting: {
            /** @example 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08 */
            hash: string;
            /**
             * @example [
             *       1,
             *       2
             *     ]
             */
            nodeIds: number[];
            /**
             * @example [
             *       {
             *         "comment": "Block ads",
             *         "domain": [
             *           "geosite:category-ads-all"
             *         ],
             *         "outboundTag": "blocked",
             *         "type": "field"
             *       }
             *     ]
             */
            rules: unknown;
        };
        /** @description Sponsor is one paid placement published in the repo's sponsors.json. */
        Sponsor: {
            /** @example true */
            enable?: boolean | null;
            /**
             * Format: date-time
             * @example 2026-10-01T00:00:00Z
             */
            from?: string | null;
            /** @example acme-2026-10 */
            id: string;
            /** @example https://acme.example/?utm_source=3x-ui */
            link: string;
            /** @example /sponsors/logo/acme.png */
            logo?: string;
            /** @example Acme VPS */
            name: string;
            slots: string[];
            text: {
                [key: string]: string;
            };
            title: {
                [key: string]: string;
            };
            /**
             * Format: date-time
             * @example 2026-11-01T00:00:00Z
             */
            until: string;
        };
        /** @description SponsorList is the active sponsor set plus the contact link for new sponsors. */
        SponsorList: {
            /** @example https://t.me/example */
            contact?: string;
            sponsors: components["schemas"]["Sponsor"][];
        };
        /**
         * @description Status represents comprehensive system and application status information.
         *     It includes CPU, memory, disk, network statistics, and Xray process status.
         */
        Status: {
            /**
             * @description AmneziaWG gates the overview's AmneziaWG log view: Configured stays true
             *     while an inbound exists but its embedded interface isn't up yet, which
             *     is exactly when that view's event lines are worth reading.
             */
            amneziawg: unknown;
            appStats: unknown;
            cpu: number;
            cpuCores: number;
            cpuSpeedMhz: number;
            disk: unknown;
            diskIO: unknown;
            diskTraffic: unknown;
            loads: number[];
            logicalPro: number;
            mem: unknown;
            netIO: unknown;
            netTraffic: unknown;
            networkInterface?: components["schemas"]["NetworkTrafficSelection"] | (never | null);
            panelGuid: string;
            panelVersion: string;
            publicIP: unknown;
            resourceScope?: string;
            /**
             * Format: int64
             * @example 125
             */
            sampleAgeMillis?: number | null;
            swap: unknown;
            tcpCount: number;
            udpCount: number;
            unavailableMetrics?: string[];
            /** Format: int64 */
            uptime: number;
            xray: unknown;
        };
        /**
         * @description SubBalancer is one extra JSON-subscription config document whose members are
         *     the selected inbounds' proxy outbounds. SortOrder shares SubSortIndex semantics.
         */
        SubBalancer: {
            /**
             * Format: int64
             * @example 1710000000000
             */
            createdAt: number;
            /**
             * @description No gorm default:true — a bool default makes an explicit false at insert
             *     collapse back to the column default (zero value is skipped).
             * @example true
             */
            enabled: boolean;
            /** @example 1 */
            id: number;
            /**
             * @example [
             *       1,
             *       3
             *     ]
             */
            inboundIds: number[];
            /**
             * @description inboundId -> leastLoad weight; absent entries mean 1.0. Only meaningful
             *     with Strategy "leastLoad" — xray ignores costs on every other strategy.
             */
            memberWeights?: {
                [key: string]: number;
            };
            /**
             * @description Per-balancer probe override for leastPing/leastLoad; nil uses the panel
             *     subJsonObservatory setting, and an empty member keeps the panel value.
             * @example {
             *       "destination": "https://www.gstatic.com/generate_204",
             *       "interval": "2m",
             *       "sampling": 3
             *     }
             */
            observatory?: components["schemas"]["SubBalancerObservatory"] | (never | null);
            /** @example auto-fastest */
            remark: string;
            /** @example 1 */
            sortOrder: number;
            /**
             * @example random
             * @enum {string}
             */
            strategy: "leastLoad" | "leastPing" | "random" | "roundRobin";
            /**
             * Format: int64
             * @example 1710000000000
             */
            updatedAt: number;
        };
        /**
         * @description SubBalancerObservatory overrides the burst observatory probe of one
         *     leastPing/leastLoad balancer: interval >= 60s, sampling 1-1000, http(s) URL.
         */
        SubBalancerObservatory: {
            /** @example https://www.gstatic.com/generate_204 */
            destination?: string;
            /** @example 2m */
            interval?: string;
            /** @example 3 */
            sampling?: number;
        };
        /**
         * @description SubBalancerProblem is one reason a balancer cannot emit what an operator expects.
         *     Advisories never change the emitted config, and per-client losses are out of scope.
         */
        SubBalancerProblem: {
            /** @example unknown_inbound */
            code: string;
            /** @example amneziawg */
            detail?: string;
            /**
             * @example [
             *       7,
             *       9
             *     ]
             */
            inboundIds?: number[];
        };
        /**
         * @description SubBalancerWithProblems embeds the row by value so it marshals flat; Problems is
         *     always non-nil so the response shape is stable.
         */
        SubBalancerWithProblems: {
            /**
             * Format: int64
             * @example 1710000000000
             */
            createdAt: number;
            /**
             * @description No gorm default:true — a bool default makes an explicit false at insert
             *     collapse back to the column default (zero value is skipped).
             * @example true
             */
            enabled: boolean;
            /** @example 1 */
            id: number;
            /**
             * @example [
             *       1,
             *       3
             *     ]
             */
            inboundIds: number[];
            /**
             * @description inboundId -> leastLoad weight; absent entries mean 1.0. Only meaningful
             *     with Strategy "leastLoad" — xray ignores costs on every other strategy.
             */
            memberWeights?: {
                [key: string]: number;
            };
            /**
             * @description Per-balancer probe override for leastPing/leastLoad; nil uses the panel
             *     subJsonObservatory setting, and an empty member keeps the panel value.
             * @example {
             *       "destination": "https://www.gstatic.com/generate_204",
             *       "interval": "2m",
             *       "sampling": 3
             *     }
             */
            observatory?: components["schemas"]["SubBalancerObservatory"] | (never | null);
            problems: components["schemas"]["SubBalancerProblem"][];
            /** @example auto-fastest */
            remark: string;
            /** @example 1 */
            sortOrder: number;
            /**
             * @example random
             * @enum {string}
             */
            strategy: "leastLoad" | "leastPing" | "random" | "roundRobin";
            /**
             * Format: int64
             * @example 1710000000000
             */
            updatedAt: number;
        };
        /** @description TgBotCapabilities is the browser-safe shape of the bot's own capabilities. */
        TgBotCapabilities: {
            /**
             * @description GroupPrivacy off means the bot reads every group message; when it is on,
             *     a bare /start in a group is invisible to the bot.
             * @example false
             */
            groupPrivacy: boolean;
            /** @example true */
            inlineEnabled: boolean;
            /** @example true */
            running: boolean;
            /** @example xui_bot */
            username: string;
        };
        /**
         * @description Traffic represents network traffic statistics for Xray connections.
         *     It tracks upload and download bytes for inbound or outbound traffic.
         */
        Traffic: {
            /**
             * Format: int64
             * @example 2097152
             */
            Down: number;
            /** @example true */
            IsInbound: boolean;
            /** @example false */
            IsOutbound: boolean;
            /** @example inbound-443 */
            Tag: string;
            /**
             * Format: int64
             * @example 1048576
             */
            Up: number;
        };
        TuicClientSettings: {
            email: string;
            password: string;
            uuid: string;
        };
        TuicServerSettings: {
            alpn: string[];
            authentication_timeout: number;
            certificate: string;
            congestion_control: string;
            log_level: string;
            max_idle_time: number;
            max_udp_relay_packet_size: number;
            private_key: string;
            sni?: string;
            udp_relay_mode: string;
            zero_rtt_handshake: boolean;
        };
        /** @description User represents a user account in the 3x-ui panel. */
        User: {
            id: number;
            password: string;
            username: string;
        };
        /**
         * @description WireguardDevice is an additional peer sharing its client's quota and lifecycle.
         *     The original client credentials remain the primary device for compatibility.
         */
        WireguardDevice: {
            allowedIPs: string[];
            enable: boolean;
            id: string;
            name: string;
            preSharedKey?: string;
            privateKey: string;
            publicKey: string;
        };
        /** @description subscriptionPayload carries the rendered body back to the browser. */
        subscriptionPayload: {
            /** @example c3Vic2NyaXB0aW9u */
            content: string;
        };
        /** @description Single stored Inbound returned by GET /panel/api/inbounds/trafficSnapshot in structurePart mode (up/down zeroed, clientStats always null or empty). */
        NodeSnapshotInboundPart: {
            /** @description Always null (or empty) on structurePart responses; never carries client stats. */
            clientStats: components["schemas"]["ClientTraffic"][] | null;
            /** @example false */
            disableFlow: boolean;
            /**
             * Format: int64
             * @description Download traffic in bytes
             */
            down: number;
            /**
             * @description Whether the inbound is enabled
             * @example true
             */
            enable: boolean;
            /**
             * @description Whether to omit this inbound from subscription output while keeping it operational
             * @example false
             */
            excludeFromSub: boolean;
            /**
             * Format: int64
             * @description Expiration timestamp
             */
            expiryTime: number;
            /**
             * @description FallbackParent is populated by the API layer when this inbound is
             *     attached as a fallback child of a VLESS/Trojan TCP-TLS master.
             *     The frontend uses it to rewrite client-share links so they advertise
             *     the master's externally reachable endpoint instead of the child's
             *     loopback listen. Not persisted.
             */
            fallbackParent?: components["schemas"]["FallbackParentInfo"] | (never | null);
            /**
             * @description Unique identifier
             * @example 1
             */
            id: number;
            /**
             * Format: int64
             * @description Last traffic reset timestamp
             */
            lastTrafficResetTime: number;
            /** @description Xray configuration fields */
            listen: string;
            nodeId?: number | null;
            /**
             * @description OriginNodeGuid is the panelGuid of the node that physically hosts this
             *     inbound, propagated up across hops (#4983). Empty for an inbound that
             *     lives on this panel's own xray; set to the originating node's GUID when
             *     the inbound was synced from a node (kept as-is across further hops). Lets
             *     the master attribute a deeply nested inbound to the real node instead of
             *     the intermediate one it was fetched through.
             */
            originNodeGuid?: string;
            /** @example 443 */
            port: number;
            /**
             * @description Older snapshots omit this field.
             *     Keep client usage during scheduled inbound resets
             */
            preserveClientTraffic?: boolean | null;
            /**
             * @example vless
             * @enum {string}
             */
            protocol: "vmess" | "vless" | "trojan" | "shadowsocks" | "wireguard" | "hysteria" | "http" | "mixed" | "tunnel" | "tun" | "mtproto" | "amneziawg" | "tuic" | "masque";
            /**
             * @description Human-readable remark
             * @example VLESS-443
             */
            remark: string;
            settings: unknown;
            shareAddr: string;
            /** @enum {string} */
            shareAddrStrategy: "node" | "listen" | "custom";
            sniffing: unknown;
            streamSettings: unknown;
            /**
             * @description Sort order of this inbound's links in subscription output only (lower first; negatives allowed; 0/omitted → 1; ties by id)
             * @example 1
             */
            subSortIndex: number;
            /** @example in-443-tcp */
            tag: string;
            /**
             * Format: int64
             * @description Total traffic limit in bytes
             */
            total: number;
            /**
             * @description Traffic reset schedule
             * @enum {string}
             */
            trafficReset: "never" | "hourly" | "daily" | "weekly" | "monthly";
            /**
             * @description Day of month for monthly traffic resets
             * @example 1
             */
            trafficResetDay: number;
            /**
             * Format: int64
             * @description Upload traffic in bytes
             */
            up: number;
        };
        WebSocketEnvelope: {
            /** @enum {string} */
            type: "status" | "traffic" | "client_stats" | "inbounds" | "outbounds" | "nodes" | "notification" | "xray_state" | "invalidate";
            /** @description Shape is selected by type; see x-websocket-events on GET /ws. */
            payload: unknown;
            /**
             * Format: int64
             * @description Server emission time in Unix milliseconds.
             */
            time: number;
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
    post_login: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "username": "admin",
                 *       "password": "admin",
                 *       "twoFactorCode": "123456"
                 *     }
                 */
                "application/json": {
                    /** @description Panel admin username. */
                    username: string;
                    /** @description Panel admin password. */
                    password: string;
                    /** @description OTP code when 2FA is enabled. Omit otherwise. */
                    twoFactorCode?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "msg": "Logged in successfully"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
            /** @description Error response */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": false,
                     *       "msg": "Wrong username or password"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                    };
                };
            };
        };
    };
    post_logout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_csrf_token: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": "csrf-token-string"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_sponsors: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "contact": "https://t.me/example",
                     *         "sponsors": [
                     *           {
                     *             "enable": true,
                     *             "from": "2026-10-01T00:00:00Z",
                     *             "id": "acme-2026-10",
                     *             "link": "https://acme.example/?utm_source=3x-ui",
                     *             "logo": "/sponsors/logo/acme.png",
                     *             "name": "Acme VPS",
                     *             "slots": [
                     *               ""
                     *             ],
                     *             "text": {},
                     *             "title": {},
                     *             "until": "2026-11-01T00:00:00Z"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["SponsorList"];
                    };
                };
            };
        };
    };
    post_getTwoFactorEnable: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": false
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "clientStats": [
                     *             {
                     *               "down": 2097152,
                     *               "email": "user1",
                     *               "enable": true,
                     *               "expiryTime": 1735689600000,
                     *               "id": 14825,
                     *               "inboundId": 1,
                     *               "lastOnline": 1735680000000,
                     *               "lastSubFetch": 1735680000000,
                     *               "reset": 0,
                     *               "resetCount": 0,
                     *               "resetDay": 0,
                     *               "resetMax": 0,
                     *               "resetWeekday": 0,
                     *               "subId": "i7tvdpeffi0hvvf1",
                     *               "total": 10737418240,
                     *               "up": 1048576,
                     *               "uuid": "e18c9a96-71bf-48d4-933f-8b9a46d4290c"
                     *             }
                     *           ],
                     *           "disableFlow": false,
                     *           "down": 0,
                     *           "enable": true,
                     *           "excludeFromSub": false,
                     *           "expiryTime": 0,
                     *           "fallbackParent": null,
                     *           "id": 1,
                     *           "lastTrafficResetTime": 0,
                     *           "listen": "",
                     *           "nodeId": null,
                     *           "originNodeGuid": "",
                     *           "port": 443,
                     *           "preserveClientTraffic": null,
                     *           "protocol": "vless",
                     *           "remark": "VLESS-443",
                     *           "settings": null,
                     *           "shareAddr": "",
                     *           "shareAddrStrategy": "node",
                     *           "sniffing": null,
                     *           "streamSettings": null,
                     *           "subSortIndex": 1,
                     *           "tag": "in-443-tcp",
                     *           "total": 0,
                     *           "trafficReset": "never",
                     *           "trafficResetDay": 1,
                     *           "up": 0
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["Inbound"][];
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_move_id_preview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    destinationId: number;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "clientCount": 80,
                     *         "inboundId": 42,
                     *         "port": 443,
                     *         "snapshotDigest": "",
                     *         "sourceAddress": "192.0.2.1",
                     *         "sourceName": "Master",
                     *         "sourceNodeId": 0,
                     *         "targetAddress": "192.0.2.2",
                     *         "targetName": "Edge",
                     *         "targetNodeId": 2,
                     *         "wasEnabled": true
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["InboundMovePreview"];
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_move_id_reserve: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    destinationId: number;
                    snapshotDigest: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "inboundId": 0,
                     *         "operationId": "",
                     *         "phase": "",
                     *         "sourceNodeId": 0,
                     *         "step": "",
                     *         "targetNodeId": 0
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["InboundMoveStatus"];
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_move_id_status: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "inboundId": 0,
                     *         "operationId": "",
                     *         "phase": "",
                     *         "sourceNodeId": 0,
                     *         "step": "",
                     *         "targetNodeId": 0
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["InboundMoveStatus"];
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_move_operation_operation_start: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                operation: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_move_operation_operation_cancel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                operation: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_move_operation_operation_recover: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                operation: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_move_enroll_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_inboundMovePeer_identity: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inboundMovePeer_enroll: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inboundMovePeer_preflight: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inboundMovePeer_reserve: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inboundMovePeer_apply: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inboundMovePeer_status: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inboundMovePeer_recoveryStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_trafficSnapshot: {
        parameters: {
            query?: {
                /** @description Snapshot mode: opaque revision of the last validated complete catalog. Omit when no catalog is cached. */
                revision?: string;
                /** @description Snapshot mode: structure cache token returned by a compatible peer. Send 0 to request the token with a full catalog. */
                structureRevision?: string;
                /** @description Snapshot mode: set to 1 to omit the duplicate top-level lastOnlineMap. */
                omitLastOnline?: "1";
                /** @description Snapshot mode: set to parts-v1 on capable peers to receive inboundRefs instead of inline inbound settings. */
                structureMode?: "parts-v1";
                /** @description Part mode (mutually exclusive with snapshot params): positive inbound ID from structure.inboundRefs. Requires partToken. */
                structurePart?: number;
                /** @description Part mode (mutually exclusive with snapshot params): 64-char lowercase hex token issued in structure.inboundRefs for structurePart. */
                partToken?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Snapshot envelope (`NodeTrafficSnapshotV1`) in snapshot mode, or single stored inbound (`NodeSnapshotInboundPart`, `clientStats: null`, no nonempty stats) in part mode. */
            200: {
                headers: {
                    /** @description Set to `no-store` on structure part responses. */
                    "Cache-Control"?: string;
                    /** @description Echoes the validated `partToken` on structure part responses. */
                    "X-3x-Snapshot-Part-Token"?: string;
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "msg": "",
                     *       "obj": {
                     *         "version": 1,
                     *         "revision": "0000000000000000000000000000000000000000000000000000000000000001",
                     *         "structure": {
                     *           "inbounds": [],
                     *           "attachments": []
                     *         },
                     *         "inboundTraffic": [],
                     *         "clients": [],
                     *         "onlineEmails": [],
                     *         "onlineTree": {},
                     *         "activeInboundTree": {},
                     *         "lastOnlineMap": {}
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["NodeTrafficSnapshotV1"] | components["schemas"]["NodeSnapshotInboundPart"];
                    };
                };
            };
            /** @description Invalid structureMode, malformed structurePart/partToken, or mixed snapshot and part parameters. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @example false */
                        success?: boolean;
                        msg?: string;
                    };
                };
            };
            /** @description Requested structurePart token is stale (`code: "SNAPSHOT_PART_STALE"`). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @example false */
                        success?: boolean;
                        /** @example SNAPSHOT_PART_STALE */
                        code?: string;
                        msg?: string;
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_list_slim: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "id": 1,
                     *           "remark": "VLESS-443",
                     *           "settings": {
                     *             "clients": [
                     *               {
                     *                 "email": "alice",
                     *                 "enable": true
                     *               }
                     *             ],
                     *             "decryption": "none"
                     *           },
                     *           "clientStats": []
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_summary: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "counts": {
                     *             "active": 0,
                     *             "depleted": 0,
                     *             "disabled": 0,
                     *             "expiring": 0,
                     *             "total": 0
                     *           },
                     *           "down": 0,
                     *           "enable": false,
                     *           "excludeFromSub": false,
                     *           "expiryTime": 0,
                     *           "fallbackDefaults": null,
                     *           "fallbackParent": null,
                     *           "id": 1,
                     *           "lastTrafficResetTime": 0,
                     *           "legacyFallbackMasterId": 0,
                     *           "listen": "",
                     *           "network": "",
                     *           "nextRefreshAt": 0,
                     *           "nodeId": null,
                     *           "observedAt": 0,
                     *           "online": null,
                     *           "onlineAttribution": "",
                     *           "originNodeGuid": "",
                     *           "port": 0,
                     *           "protocol": "",
                     *           "remark": "VLESS-443",
                     *           "security": "",
                     *           "shareAddr": "",
                     *           "shareAddrStrategy": "",
                     *           "subSortIndex": 0,
                     *           "tag": "",
                     *           "total": 0,
                     *           "trafficReset": "",
                     *           "trafficResetDay": 0,
                     *           "udpSupported": false,
                     *           "up": 0
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["InboundSummaryRow"][];
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_catalog: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "id": 7,
                     *           "listen": "127.0.0.1",
                     *           "originNodeGuid": "node-guid",
                     *           "port": 443,
                     *           "protocol": "vless",
                     *           "remark": "VLESS-443",
                     *           "tag": "in-443"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["RemoteInboundOption"][];
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_options: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "awgServer": null,
                     *           "enable": true,
                     *           "id": 1,
                     *           "listen": "",
                     *           "mtprotoDomain": "",
                     *           "network": "",
                     *           "nodeAddress": "",
                     *           "nodeId": null,
                     *           "port": 443,
                     *           "protocol": "vless",
                     *           "remark": "VLESS-443",
                     *           "security": "",
                     *           "shareAddr": "",
                     *           "shareAddrStrategy": "",
                     *           "ssMethod": "",
                     *           "tag": "in-443-tcp",
                     *           "tlsFlowCapable": true,
                     *           "tlsServerName": "",
                     *           "tuicServer": null,
                     *           "wgClientAllowedIPs": "",
                     *           "wgDns": "",
                     *           "wgMtu": 0,
                     *           "wgPublicKey": ""
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["InboundOption"][];
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_amneziawgKernelReadiness: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "blockers": [
                     *           {
                     *             "code": "tools",
                     *             "detail": "awg"
                     *           }
                     *         ],
                     *         "installCommand": "sudo /usr/local/x-ui/x-ui install-awg-kernel",
                     *         "ready": false
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["Readiness"];
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_allLinks: {
        parameters: {
            query?: {
                /** @description Only this inbound of the authenticated user. Used by the per-inbound "Export links" action. */
                inboundId?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         "vless://uuid@host:443?security=reality&...#Germany-alice",
                     *         "vmess://eyJ2IjoyLC..."
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: string[] | null;
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_get_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_id_info: {
        parameters: {
            query?: {
                page?: number;
            };
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "inbound": null,
                     *         "peerOffset": 50,
                     *         "totalPeers": 120
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["InboundInfoPage"];
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_id_clients: {
        parameters: {
            query?: {
                /** @description all, active, disabled, depleted, expiring, or online. */
                category?: string;
                page?: number;
                /** @description Maximum 100. */
                pageSize?: number;
                /** @description Opaque revision from page 1 of the same inbound, category, and page size. */
                revision?: string;
            };
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "available": false,
                     *         "hasMore": false,
                     *         "items": [
                     *           {
                     *             "comment": "",
                     *             "email": ""
                     *           }
                     *         ],
                     *         "observedAt": 0,
                     *         "page": 0,
                     *         "pageSize": 0,
                     *         "revision": "",
                     *         "stale": false,
                     *         "total": 0
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["InboundBadgePage"];
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_id_mixedLinks: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "accounts": [
                     *           {
                     *             "number": 1,
                     *             "pass": "example@pass",
                     *             "user": "alice"
                     *           }
                     *         ],
                     *         "endpoints": [
                     *           {
                     *             "address": "proxy.example.com:8080",
                     *             "links": [
                     *               {
                     *                 "account": 1,
                     *                 "http": "http://alice:example%40pass@proxy.example.com:8080",
                     *                 "plain": "proxy.example.com:8080:alice:example@pass",
                     *                 "socks5": "socks5://alice:example%40pass@proxy.example.com:8080",
                     *                 "socks5h": "socks5h://alice:example%40pass@proxy.example.com:8080",
                     *                 "telegram": "https://t.me/socks?server=proxy.example.com&port=8080&user=alice&pass=example%40pass"
                     *               }
                     *             ]
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["MixedProxyLinks"];
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_id_peerExport: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Ordered peer pages from one inbound snapshot. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/x-ndjson": string;
                };
            };
            /** @description Invalid inbound or no tunnel peers available for export. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    post_panel_api_inbounds_add: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "enable": true,
                 *       "remark": "VLESS-443",
                 *       "listen": "",
                 *       "port": 443,
                 *       "protocol": "vless",
                 *       "expiryTime": 0,
                 *       "total": 0,
                 *       "settings": {
                 *         "clients": [
                 *           {
                 *             "id": "...",
                 *             "email": "user1"
                 *           }
                 *         ],
                 *         "decryption": "none"
                 *       },
                 *       "streamSettings": {
                 *         "network": "tcp",
                 *         "security": "reality",
                 *         "realitySettings": {
                 *           "show": false,
                 *           "dest": "..."
                 *         }
                 *       },
                 *       "sniffing": {
                 *         "enabled": true,
                 *         "destOverride": [
                 *           "http",
                 *           "tls"
                 *         ]
                 *       }
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
            /** @description Error response */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": false,
                     *       "msg": "Port 443 is already in use"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_del_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_bulkDel: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "ids": [
                 *         1,
                 *         2,
                 *         3
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleted": 2,
                     *         "skipped": [
                     *           {
                     *             "id": 3,
                     *             "reason": "..."
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_update_id: {
        parameters: {
            query?: {
                /** @description Explicit destructive opt-in. Deletes only this inbound’s managed fallback rows, in the same transaction as the update, when the target configuration cannot host fallbacks. Absent or false keeps legacy behavior; node-sync pushes ignore it. */
                clearFallbacks?: boolean;
            };
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "enable": true,
                 *       "remark": "VLESS-443",
                 *       "listen": "",
                 *       "port": 443,
                 *       "protocol": "vless",
                 *       "expiryTime": 0,
                 *       "total": 0,
                 *       "settings": {
                 *         "clients": [
                 *           {
                 *             "id": "...",
                 *             "email": "user1"
                 *           }
                 *         ],
                 *         "decryption": "none"
                 *       },
                 *       "streamSettings": {
                 *         "network": "tcp",
                 *         "security": "reality",
                 *         "realitySettings": {
                 *           "show": false,
                 *           "dest": "..."
                 *         }
                 *       },
                 *       "sniffing": {
                 *         "enabled": true,
                 *         "destOverride": [
                 *           "http",
                 *           "tls"
                 *         ]
                 *       }
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_checkTag: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "inboundId": 1,
                 *       "newTag": "in-8443-tcp"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "unchanged": false,
                     *         "valid": true,
                     *         "reason": "",
                     *         "routingRefs": 2,
                     *         "loopbackRefs": 1
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_setEnable_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "enable": false
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_id_guardedRemark: {
        parameters: {
            query?: never;
            header: {
                /** @description Required on a master push. */
                "X-3x-Master-Push": "1";
            };
            path: {
                /** @description Inbound ID on the receiver. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Expected receiver inbound tag. */
                    tag: string;
                    /** @description Desired remark. Omit or pass an empty string to clear it. */
                    remark?: string;
                    /** @description Pending client emails on this receiver. Send one to 64 repeated form values. */
                    deleteFenceEmail: string[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_id_subSortIndex: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "subSortIndex": 2
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_id_resetTraffic: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_id_delAllClients: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleted": 12
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_resetAllTraffics: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_import: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description JSON-encoded inbound payload. */
                    data: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_pushClientTraffics: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "masterGuid": "9f6c2d-…",
                 *       "traffics": [
                 *         {
                 *           "email": "alice",
                 *           "up": 1048576,
                 *           "down": 2097152,
                 *           "resetCount": 2
                 *         }
                 *       ],
                 *       "judgesByEpoch": true
                 *     }
                 */
                "application/json": {
                    /** @description Stable GUID of the pushing master panel. */
                    masterGuid: string;
                    /** @description Client traffic rows; only email/up/down are read, and resetCount with judgesByEpoch. */
                    traffics: Record<string, never>[];
                    /** @description The master tells a renewal the node made itself by counterEpoch. Only then does the node take over a higher resetCount of a prepaid plan. */
                    judgesByEpoch: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_inbounds_id_fallbacks: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Master inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "id": 1,
                     *           "masterId": 10,
                     *           "childId": 11,
                     *           "name": "",
                     *           "alpn": "",
                     *           "path": "/vlws",
                     *           "dest": "",
                     *           "xver": 2,
                     *           "sortOrder": 0
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_inbounds_id_fallbacks: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Master inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "fallbacks": [
                 *         {
                 *           "childId": 11,
                 *           "path": "/vlws",
                 *           "xver": 2
                 *         },
                 *         {
                 *           "childId": 12,
                 *           "alpn": "h2",
                 *           "dest": "8443"
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description Array of {childId, name, alpn, path, dest, xver, sortOrder} entries. Leave dest empty to auto-resolve from the child inbound's listen+port; set it (e.g. "8443", "127.0.0.1:8443", "/dev/shm/x.sock") to override. */
                    fallbacks: Record<string, never>[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "msg": "Inbound updated"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_openapi_json: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_status: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "amneziawg": null,
                     *         "appStats": null,
                     *         "cpu": 0,
                     *         "cpuCores": 0,
                     *         "cpuSpeedMhz": 0,
                     *         "disk": null,
                     *         "diskIO": null,
                     *         "diskTraffic": null,
                     *         "loads": [
                     *           0
                     *         ],
                     *         "logicalPro": 0,
                     *         "mem": null,
                     *         "netIO": null,
                     *         "netTraffic": null,
                     *         "networkInterface": null,
                     *         "panelGuid": "",
                     *         "panelVersion": "",
                     *         "publicIP": null,
                     *         "resourceScope": "",
                     *         "sampleAgeMillis": 125,
                     *         "swap": null,
                     *         "tcpCount": 0,
                     *         "udpCount": 0,
                     *         "unavailableMetrics": [
                     *           ""
                     *         ],
                     *         "uptime": 0,
                     *         "xray": null
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["Status"];
                    };
                };
            };
        };
    };
    get_panel_api_server_fail2banStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "enabled": true,
                     *         "installed": true,
                     *         "usable": true,
                     *         "windows": false
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_networkInterfaces: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "automatic": "eth0",
                     *         "automaticError": "",
                     *         "interfaces": [
                     *           {
                     *             "name": "eth0",
                     *             "up": true
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["NetworkInterfacesResponse"];
                    };
                };
            };
        };
    };
    get_panel_api_server_cpuHistory_bucket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Bucket size in seconds. Allowed: 2, 5, 30, 60, 180, 360, 720, 1440, 2880, 10080. */
                bucket: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_history_metric_bucket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description cpu | mem | swap | netUp | netDown | pktUp | pktDown | diskRead | diskWrite | diskUsage | tcpCount | udpCount | online | load1 | load5 | load15. */
                metric: string;
                /** @description Bucket size in seconds. Allowed: 2, 5, 30, 60, 180, 360, 720, 1440, 2880, 10080. */
                bucket: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "t": 1700000000,
                     *           "v": 12.5
                     *         },
                     *         {
                     *           "t": 1700000002,
                     *           "v": 13.1
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_overviewHistory_bucket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Bucket size in seconds. Allowed: 2, 5, 30, 60, 180, 360, 720, 1440, 2880, 10080. */
                bucket: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_xrayMetricsState: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_xrayMetricsHistory_metric_bucket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description xrAlloc | xrSys | xrHeapObjects | xrNumGC | xrPauseNs. */
                metric: string;
                /** @description Bucket size in seconds. Allowed: 2, 5, 30, 60, 180, 360, 720, 1440, 2880, 10080. */
                bucket: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_xrayObservatory: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_xrayObservatoryHistory_tag_bucket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Outbound tag from the observatory config. */
                tag: string;
                /** @description Bucket size in seconds. Allowed: 2, 5, 30, 60, 180, 360, 720, 1440, 2880, 10080. */
                bucket: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_getXrayVersion: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         "v25.10.31",
                     *         "v25.9.15",
                     *         "v25.8.1"
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_getPanelUpdateInfo: {
        parameters: {
            query?: {
                /** @description Optional channel selector: "stable" or "dev". Omit to use this panel’s configured channel. */
                channel?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_getUpdateStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "exitCode": 0,
                     *         "finishedAt": 1735689612,
                     *         "runId": "1735689600123456789",
                     *         "state": "success"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["PanelUpdateStatus"];
                    };
                };
            };
        };
    };
    get_panel_api_server_getConfigJson: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_getDb: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_getMigration: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_getNewUUID: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "uuid": "550e8400-e29b-41d4-a716-446655440000"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["NewUUIDResponse"];
                    };
                };
            };
        };
    };
    get_panel_api_server_getWebCertFiles: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "webCertFile": "/root/cert/example.com/fullchain.pem",
                     *         "webKeyFile": "/root/cert/example.com/privkey.pem"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_descendants: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "guid": "c3d4-...",
                     *           "parentGuid": "a1b2-...",
                     *           "name": "Node3",
                     *           "address": "10.0.0.3",
                     *           "status": "online"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_getNewX25519Cert: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "privateKey": "uN9qLfV3zH8w...",
                     *         "publicKey": "5v8xPqR2sM7k..."
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_server_getNewmldsa65: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "seed": "mldsa65-seed",
                     *         "verify": "mldsa65-verify"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["MLDSA65Response"];
                    };
                };
            };
        };
    };
    get_panel_api_server_getNewmlkem768: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "client": "mlkem768-client",
                     *         "seed": "mlkem768-seed"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["MLKEM768Response"];
                    };
                };
            };
        };
    };
    get_panel_api_server_getNewVlessEnc: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "auths": [
                     *           {
                     *             "id": 0,
                     *             "label": "Auth #0",
                     *             "encryption": "aes-256-gcm",
                     *             "decryption": ""
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_stopXrayService: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
            /** @description Error response */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": false,
                     *       "msg": "Xray is not running"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                    };
                };
            };
        };
    };
    post_panel_api_server_restartXrayService: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
            /** @description Error response */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": false,
                     *       "msg": "Xray config is invalid: ..."
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                    };
                };
            };
        };
    };
    post_panel_api_server_dropDepletedSessions: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "guid": "receiver-panel-guid",
                 *       "emails": [
                 *         "depleted@example.test"
                 *       ]
                 *     }
                 */
                "application/json": {
                    guid: string;
                    emails: string[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_installXray_version: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Xray tag (e.g. v25.10.31) or "latest". */
                version: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_updatePanel: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Override this run's channel. Omit to use the panel's configured channel. */
                    dev?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "runId": "1735689600123456789"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_setUpdateChannel: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description true = dev channel, false = stable. */
                    dev: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_updateGeofile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_updateGeofile_fileName: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Filename of the data file to refresh. */
                fileName: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_logs_count: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Number of trailing log lines. */
                count: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Minimum log level filter. */
                    level?: string;
                    /** @description Read system logs instead of the panel log. */
                    syslog?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         "2025/01/01 12:00:00 [INFO] Server started",
                     *         "2025/01/01 12:00:01 [INFO] Xray is running"
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: string[] | null;
                    };
                };
            };
        };
    };
    post_panel_api_server_xraylogs_count: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Number of trailing log lines. */
                count: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Keyword filter — only lines containing this string. */
                    filter?: string;
                    /** @description "true" to include direct (freedom) traffic lines. */
                    showDirect?: string;
                    /** @description "true" to include blocked (blackhole) traffic lines. */
                    showBlocked?: string;
                    /** @description "true" to include proxy traffic lines. */
                    showProxy?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "DateTime": "2025-01-01T12:00:00Z",
                     *           "Email": "alice@example.com",
                     *           "Event": 0,
                     *           "FromAddress": "192.0.2.10:54321",
                     *           "Inbound": "inbound-443",
                     *           "Outbound": "direct",
                     *           "ToAddress": "example.com:443"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["LogEntry"][] | null;
                    };
                };
            };
        };
    };
    post_panel_api_server_amneziawglogs_count: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Maximum peer rows and event lines to return. */
                count: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Keyword filter — only rows/lines containing this string. */
                    filter?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "events": [
                     *           "2025/01/01 12:00:00 amneziawg: started interface awg1 for inbound 1"
                     *         ],
                     *         "peers": [
                     *           {
                     *             "allowedIPs": "10.8.1.2/32",
                     *             "down": 4194304,
                     *             "email": "peer@example.com",
                     *             "endpoint": "203.0.113.9:51820",
                     *             "handshake": 1735732800000,
                     *             "inboundId": 1,
                     *             "interface": "awg1",
                     *             "online": true,
                     *             "tag": "inbound-51820",
                     *             "up": 1048576
                     *           }
                     *         ],
                     *         "running": true
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["AmneziaWGLogs"];
                    };
                };
            };
        };
    };
    post_panel_api_server_importDB: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description Database backup or migration file to upload.
                     */
                    db: string;
                    /**
                     * @description Keep this machine's addresses, certificates, node identity, and network traffic interface selection. Default true.
                     * @default true
                     */
                    keepHostSettings?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_getNewEchCert: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Server Name Indication to generate the ECH config for. */
                    sni: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_getCertHash: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Path to a certificate file on the server. Takes precedence over certContent. */
                    certFile: string;
                    /** @description Inline PEM (or DER) certificate content, used when certFile is empty. */
                    certContent?: string;
                } | {
                    /** @description Path to a certificate file on the server. Takes precedence over certContent. */
                    certFile?: string;
                    /** @description Inline PEM (or DER) certificate content, used when certFile is empty. */
                    certContent: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         "e8e2d3..."
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_getRemoteCertHash: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Remote server to dial as host or host:port (default port 443), e.g. cloudflare-dns.com. */
                    server: string;
                    /** @description SNI the handshake sends (an outbound serverName), so a server that picks its certificate by SNI returns the one clients will pin. Defaults to the server host. */
                    sni?: string;
                    /** @description Ping a private/internal/loopback server (LAN, Docker service name). Default false (SSRF guard blocks it and the error response sets obj.privateTarget=true). */
                    allowPrivate?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         "e8e2d3..."
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_server_scanRealityTarget: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Candidate target as host or host:port (default port 443), e.g. www.cloudflare.com:443. */
                    target: string;
                    /** @description SNI the handshake sends and the certificate is verified against (the inbound serverNames). Defaults to the target host, which a fronting proxy answers with its default certificate. */
                    sni?: string;
                    /** @description PROXY protocol version the target expects (matches the inbound xver). 0 = none. */
                    xver?: number;
                    /** @description Probe a private/internal/loopback target (LAN, Docker service name). Default false (SSRF guard blocks it and the response sets privateTarget=true). */
                    allowPrivate?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "alpn": "h2",
                     *         "certChainBytes": 3427,
                     *         "certChainValid": true,
                     *         "certIssuer": "Google Trust Services",
                     *         "certSubject": "cloudflare.com",
                     *         "certValid": true,
                     *         "curveID": "X25519",
                     *         "feasible": true,
                     *         "h2": true,
                     *         "host": "www.cloudflare.com",
                     *         "ip": "104.16.124.96",
                     *         "latencyMs": 180,
                     *         "notAfter": "2026-08-01T00:00:00Z",
                     *         "port": 443,
                     *         "privateTarget": false,
                     *         "reason": "",
                     *         "serverNames": [
                     *           ""
                     *         ],
                     *         "target": "www.cloudflare.com:443",
                     *         "tls13": true,
                     *         "tlsVersion": "1.3",
                     *         "x25519": true
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["RealityScanResult"];
                    };
                };
            };
        };
    };
    post_panel_api_server_scanRealityTargets: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Optional comma-separated tokens: domain[:port], IP[:port], or CIDR (e.g. 104.16.0.0/24). When omitted, the realityScanCandidates setting is probed (the built-in seed list if that setting is empty). */
                    targets?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "alpn": "h2",
                     *           "certChainBytes": 3427,
                     *           "certChainValid": true,
                     *           "certIssuer": "Google Trust Services",
                     *           "certSubject": "cloudflare.com",
                     *           "certValid": true,
                     *           "curveID": "X25519",
                     *           "feasible": true,
                     *           "h2": true,
                     *           "host": "www.cloudflare.com",
                     *           "ip": "104.16.124.96",
                     *           "latencyMs": 180,
                     *           "notAfter": "2026-08-01T00:00:00Z",
                     *           "port": 443,
                     *           "privateTarget": false,
                     *           "reason": "",
                     *           "serverNames": [
                     *             ""
                     *           ],
                     *           "target": "www.cloudflare.com:443",
                     *           "tls13": true,
                     *           "tlsVersion": "1.3",
                     *           "x25519": true
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["RealityScanResult"][];
                    };
                };
            };
        };
    };
    get_panel_api_server_clientIps: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "clientEmail": "",
                     *           "id": 0,
                     *           "ips": null
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["InboundClientIps"][];
                    };
                };
            };
        };
    };
    post_panel_api_server_clientIps: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    clientEmail: string;
                    ips: {
                        ip: string;
                        timestamp: number;
                    }[] | null;
                }[];
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "id": 1,
                     *           "email": "alice@example.com",
                     *           "subId": "abcd1234",
                     *           "uuid": "...",
                     *           "totalGB": 53687091200,
                     *           "expiryTime": 1735689600000,
                     *           "enable": true,
                     *           "reverse": null,
                     *           "inboundIds": [
                     *             3,
                     *             5
                     *           ],
                     *           "traffic": {
                     *             "up": 1024,
                     *             "down": 4096,
                     *             "enable": true
                     *           }
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_attachCandidates: {
        parameters: {
            query?: {
                /** @description Restrict candidates to clients on this inbound. */
                sourceId?: number;
                /** @description Comma-separated target IDs. Required for freeze and if no source ID is specified. */
                inboundIds?: string;
                /** @description 1-indexed page, defaults to 1. */
                page?: number;
                /** @description Match email and either comment (with a source) or group. */
                search?: string;
                /** @description Filter by exact group when there is no source. */
                group?: string;
                /** @description Freeze the eligible IDs matching search and group, independently of page. */
                freeze?: boolean;
                /** @description Search a frozen selection was taken under; rows outside it report inScope false. */
                scopeSearch?: string;
                /** @description Group a frozen selection was taken under; rows outside it report inScope false. */
                scopeGroup?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "eligible": 118,
                     *         "groups": [
                     *           "staff"
                     *         ],
                     *         "items": [
                     *           {
                     *             "alreadyAttached": false,
                     *             "comment": "Example client",
                     *             "email": "alice@example.test",
                     *             "enable": true,
                     *             "group": "staff",
                     *             "id": 1,
                     *             "inScope": true
                     *           }
                     *         ],
                     *         "maxId": 0,
                     *         "scopeToken": "",
                     *         "total": 120
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["AttachCandidatePage"];
                    };
                };
            };
        };
    };
    get_panel_api_clients_userSuggestions: {
        parameters: {
            query?: {
                /** @description Optional case-insensitive substring. Percent and underscore are literal. */
                search?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "emails": [
                     *           "alice@example.com",
                     *           "bob@example.com"
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientEmailSuggestions"];
                    };
                };
            };
        };
    };
    get_panel_api_clients_list_paged: {
        parameters: {
            query?: {
                /** @description 1-indexed page number. Defaults to 1. */
                page?: number;
                /** @description Rows per page. Defaults to 25, capped at 200. */
                pageSize?: number;
                /** @description Case-insensitive substring match on email, subId, comment, UUID, password, auth or Telegram ID. */
                search?: string;
                /** @description CSV status buckets: online, active, deactive, depleted or expiring. Values are ORed. */
                filter?: string;
                /** @description CSV inbound protocols: vmess, vless, trojan, shadowsocks, wireguard, hysteria, http, mixed, tunnel, tun, mtproto or amneziawg. Values are ORed. */
                protocol?: string;
                /** @description CSV positive inbound IDs. Values are ORed; invalid or non-positive IDs are ignored. */
                inbound?: string;
                /** @description Sort key. An omitted or unknown value falls back to client ID ascending. */
                sort?: "enable" | "email" | "inboundIds" | "traffic" | "remaining" | "expiryTime" | "createdAt" | "updatedAt" | "lastOnline";
                /** @description Sort direction. Only descend selects descending order; otherwise ascending. */
                order?: "ascend" | "descend";
                /** @description Inclusive minimum expiry time in Unix milliseconds. Zero or negative means unset. */
                expiryFrom?: number;
                /** @description Inclusive maximum expiry time in Unix milliseconds. Zero or negative means unbounded. */
                expiryTo?: number;
                /** @description Inclusive minimum combined upload and download usage in bytes. Zero means unset. */
                usageFrom?: number;
                /** @description Inclusive maximum combined upload and download usage in bytes. Zero means unbounded. */
                usageTo?: number;
                /** @description on selects clients with an interval or calendar-day reset; off selects clients without either. */
                autoRenew?: "on" | "off";
                /** @description yes selects clients with a non-zero Telegram ID; no selects clients without one. */
                hasTgId?: "yes" | "no";
                /** @description yes selects clients with a non-blank comment; no selects clients without one. */
                hasComment?: "yes" | "no";
                /** @description CSV group names, matched case-insensitively after trimming. Values are ORed. */
                group?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "filtered": 47,
                     *         "groups": [
                     *           "staff",
                     *           "trial"
                     *         ],
                     *         "items": [
                     *           {
                     *             "comment": "Primary device",
                     *             "createdAt": 1735000000000,
                     *             "email": "alice@example.com",
                     *             "enable": true,
                     *             "expiryTime": 1735689600000,
                     *             "group": "staff",
                     *             "inboundIds": [
                     *               3,
                     *               5
                     *             ],
                     *             "limitHwid": 0,
                     *             "limitIp": 0,
                     *             "reset": 0,
                     *             "resetDay": 0,
                     *             "resetMax": 0,
                     *             "resetWeekday": 0,
                     *             "subId": "abcd1234",
                     *             "totalGB": 53687091200,
                     *             "traffic": null,
                     *             "updatedAt": 1735100000000
                     *           }
                     *         ],
                     *         "page": 1,
                     *         "pageSize": 25,
                     *         "summary": {
                     *           "active": 1850,
                     *           "deactive": [
                     *             "bob@example.com"
                     *           ],
                     *           "deactiveCount": 150,
                     *           "depleted": [],
                     *           "depletedCount": 0,
                     *           "expiring": [],
                     *           "expiringCount": 0,
                     *           "online": [
                     *             "alice@example.com"
                     *           ],
                     *           "onlineCount": 1,
                     *           "total": 2000
                     *         },
                     *         "total": 2000
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientPageResponse"];
                    };
                };
            };
        };
    };
    get_panel_api_clients_get_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email (unique identifier). */
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_get: {
        parameters: {
            query: {
                /** @description Client email (unique identifier). */
                email: string;
                /** @description Internal node push. Resolve the record ID for the expected client identity. */
                deleteBinding?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_get_subId_subId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Exact subscription ID (URL-encoded). */
                subId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: {
                            client?: components["schemas"]["ClientRecord"];
                            inboundIds?: number[];
                            externalLinks?: Record<string, never>[];
                            /** Format: int64 */
                            usedTraffic?: number;
                            tunnelAllowedIPs?: {
                                [key: string]: string;
                            };
                        }[] | null;
                    };
                };
            };
        };
    };
    get_panel_api_clients_get_tgId_tgId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Telegram user ID (numeric). */
                tgId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_subLinks_lookup: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "emails": [
                 *         "alice@example.com",
                 *         "bob@example.com"
                 *       ]
                 *     }
                 */
                "application/json": {
                    emails: string[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "email": "alice@example.com",
                     *           "id": 1,
                     *           "subId": "example-sub-id"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientSubLinkIdentity"][];
                    };
                };
            };
        };
    };
    post_panel_api_clients_add: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "client": {
                 *         "email": "alice@example.com",
                 *         "totalGB": 53687091200,
                 *         "expiryTime": 1735689600000,
                 *         "tgId": 0,
                 *         "limitIp": 0,
                 *         "limitHwid": 0,
                 *         "enable": true
                 *       },
                 *       "inboundIds": [
                 *         3,
                 *         5
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description Client fields: email, subId, id (uuid), password, auth, flow, totalGB, expiryTime, limitIp, limitHwid, tgId (numeric Telegram user ID, 0 = none), comment, enable. Protocol-specific: secret and adTag (mtproto), privateKey, publicKey, preSharedKey, allowedIPs and keepAlive (WireGuard). */
                    client: Record<string, never>;
                    /** @description Inbound IDs to attach the client to. At least one required. */
                    inboundIds: number[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientNodeApplyResponse"] | (never | null);
                    };
                };
            };
        };
    };
    post_panel_api_clients_renewalPreview: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Current cutoff in Unix milliseconds; 0 unlimited, negative first-use duration. */
                    expiryTime: number;
                    /** @description Fixed interval in days; 0 disabled. */
                    reset: number;
                    /** @description Monthly calendar day 1-31; 0 disabled. */
                    resetDay: number;
                    /** @description Weekly calendar day 1-7 (Monday-Sunday); 0 disabled. */
                    resetWeekday: number;
                    /** @description Maximum renewals; 0 unlimited. */
                    resetMax: number;
                    /** @description Renewals already consumed; defaults to 0. */
                    resetCount: number;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "canRenew": true,
                     *         "delayedStart": false,
                     *         "nextExpiry": "2030-02-01T00:00:00Z",
                     *         "renewAt": "2030-01-01T00:00:00Z",
                     *         "renewals": 1,
                     *         "suggestedExpiry": "2030-01-01T00:00:00Z",
                     *         "suggestedExpiryTime": 1893456000000,
                     *         "timeZone": "UTC",
                     *         "validThrough": "2029-12-31T23:59:59Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientRenewalPreview"];
                    };
                };
            };
        };
    };
    post_panel_api_clients_update_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Current client email (unique identifier). */
                email: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "email": "alice@example.com",
                 *       "totalGB": 107374182400,
                 *       "expiryTime": 1767225600000,
                 *       "limitHwid": 2,
                 *       "tgId": 123456789,
                 *       "enable": true
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientNodeApplyResponse"] | (never | null);
                    };
                };
            };
        };
    };
    post_panel_api_clients_update: {
        parameters: {
            query: {
                /** @description Current client email (unique identifier). */
                email: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "email": "alice@example.com",
                 *       "totalGB": 107374182400,
                 *       "expiryTime": 1767225600000,
                 *       "limitHwid": 2,
                 *       "tgId": 123456789,
                 *       "enable": true
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientNodeApplyResponse"] | (never | null);
                    };
                };
            };
        };
    };
    post_panel_api_clients_del_email: {
        parameters: {
            query?: {
                /** @description Internal node sync. Pass 1 to request runtime convergence status. */
                deleteOutcome?: number;
                /** @description Pass 1 to retain the xray_client_traffic row after deletion. */
                keepTraffic?: number;
            };
            header?: never;
            path: {
                /** @description Client email (unique identifier). */
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientNodeApplyResponse"] | (never | null);
                    };
                };
            };
        };
    };
    post_panel_api_clients_del: {
        parameters: {
            query: {
                /** @description Client email (unique identifier). */
                email: string;
                /** @description Internal node sync. Pass 1 to request runtime convergence status. */
                deleteOutcome?: number;
                /** @description Pass 1 to retain the xray_client_traffic row after deletion. */
                keepTraffic?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientNodeApplyResponse"] | (never | null);
                    };
                };
            };
        };
    };
    delete_panel_api_clients_del: {
        parameters: {
            query: {
                /** @description Client email. */
                email: string;
                /** @description Expected client identity digest. */
                identity: string;
                /** @description The previously bound node record ID. */
                recordId: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientNodeApplyResponse"] | (never | null);
                    };
                };
            };
        };
    };
    post_panel_api_clients_retireReplica: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "email": "alice@example.com",
                 *       "identity": "<sha256-hex>",
                 *       "masterGuid": "<master-panel-guid>"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "retireOutcome": "applied",
                     *         "nodePending": false
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_email_attach: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email (unique identifier). */
                email: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "inboundIds": [
                 *         7,
                 *         9
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description Inbound IDs to attach. */
                    inboundIds: number[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientNodeApplyResponse"] | (never | null);
                    };
                };
            };
        };
    };
    post_panel_api_clients_email_detach: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email (unique identifier). */
                email: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "inboundIds": [
                 *         5
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description Inbound IDs to detach. */
                    inboundIds: number[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientNodeApplyResponse"] | (never | null);
                    };
                };
            };
        };
    };
    post_panel_api_clients_email_externalLinks: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email (unique identifier). */
                email: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "externalLinks": [
                 *         {
                 *           "kind": "link",
                 *           "value": "vless://uuid@host:443?...#srv",
                 *           "remark": "DE",
                 *           "enable": true,
                 *           "expiryTime": 0
                 *         },
                 *         {
                 *           "kind": "subscription",
                 *           "value": "https://provider.example/sub/abc",
                 *           "remark": "Provider",
                 *           "enable": false,
                 *           "expiryTime": 1767225600000,
                 *           "namePrefix": "[zjh] "
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description Full replacement list; the server replaces all rows. Each row supports { kind, value, remark, enable, expiryTime, namePrefix }. kind=link: value must be a supported share link such as vless://, vmess://, trojan://, ss://, hysteria2://, or wireguard://, and remark overrides the exported node name. kind=subscription: value must be an http(s) subscription URL, and namePrefix is prepended to fetched node names. Omit enable to default true; enable=false or an expired expiryTime keeps the row saved but excludes it from generated subscriptions. expiryTime is a unix millisecond timestamp where 0 means no link-specific expiry; the owning client's enabled state and expiry still apply. A negative value is rejected. Rows are matched by kind+value across saves, so id is ignored on write. lastFetchAt and lastFetchError are read-only status fields returned by GET. */
                    externalLinks: Record<string, never>[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_wireguardDevices: {
        parameters: {
            query: {
                /** @description Client email. */
                email: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "limit": 5,
                     *         "inbounds": [
                     *           {
                     *             "inboundId": 3,
                     *             "devices": [
                     *               {
                     *                 "id": "primary",
                     *                 "name": "",
                     *                 "enable": true,
                     *                 "privateKey": "...",
                     *                 "publicKey": "...",
                     *                 "allowedIPs": [
                     *                   "10.0.0.2/32"
                     *                 ]
                     *               },
                     *               {
                     *                 "id": "e3550bd1-0ba0-48b2-8a91-e57263a23d9d",
                     *                 "name": "Phone",
                     *                 "enable": true,
                     *                 "privateKey": "...",
                     *                 "publicKey": "...",
                     *                 "allowedIPs": [
                     *                   "10.0.0.3/32"
                     *                 ]
                     *               }
                     *             ]
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_wireguardDevices: {
        parameters: {
            query: {
                /** @description Client email. */
                email: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "Phone"
                 *     }
                 */
                "application/json": {
                    /** @description Device name with 1 to 64 characters on one line. */
                    name: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "limit": 5,
                     *         "inbounds": [
                     *           {
                     *             "inboundId": 3,
                     *             "devices": [
                     *               {
                     *                 "id": "primary",
                     *                 "name": "",
                     *                 "enable": true,
                     *                 "privateKey": "...",
                     *                 "publicKey": "...",
                     *                 "allowedIPs": [
                     *                   "10.0.0.2/32"
                     *                 ]
                     *               },
                     *               {
                     *                 "id": "e3550bd1-0ba0-48b2-8a91-e57263a23d9d",
                     *                 "name": "Phone",
                     *                 "enable": true,
                     *                 "privateKey": "...",
                     *                 "publicKey": "...",
                     *                 "allowedIPs": [
                     *                   "10.0.0.3/32"
                     *                 ]
                     *               }
                     *             ]
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    put_panel_api_clients_wireguardDevices_limit: {
        parameters: {
            query: {
                /** @description Client email. */
                email: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "limit": 5
                 *     }
                 */
                "application/json": {
                    /**
                     * @description Maximum device count including primary.
                     * @default 5
                     */
                    limit: number;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "limit": 5,
                     *         "inbounds": [
                     *           {
                     *             "inboundId": 3,
                     *             "devices": [
                     *               {
                     *                 "id": "primary",
                     *                 "name": "",
                     *                 "enable": true,
                     *                 "privateKey": "...",
                     *                 "publicKey": "...",
                     *                 "allowedIPs": [
                     *                   "10.0.0.2/32"
                     *                 ]
                     *               },
                     *               {
                     *                 "id": "e3550bd1-0ba0-48b2-8a91-e57263a23d9d",
                     *                 "name": "Phone",
                     *                 "enable": true,
                     *                 "privateKey": "...",
                     *                 "publicKey": "...",
                     *                 "allowedIPs": [
                     *                   "10.0.0.3/32"
                     *                 ]
                     *               }
                     *             ]
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    delete_panel_api_clients_wireguardDevices_deviceId: {
        parameters: {
            query: {
                /** @description Client email. */
                email: string;
            };
            header?: never;
            path: {
                /** @description Additional device UUID. */
                deviceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "limit": 5,
                     *         "inbounds": [
                     *           {
                     *             "inboundId": 3,
                     *             "devices": [
                     *               {
                     *                 "id": "primary",
                     *                 "name": "",
                     *                 "enable": true,
                     *                 "privateKey": "...",
                     *                 "publicKey": "...",
                     *                 "allowedIPs": [
                     *                   "10.0.0.2/32"
                     *                 ]
                     *               },
                     *               {
                     *                 "id": "e3550bd1-0ba0-48b2-8a91-e57263a23d9d",
                     *                 "name": "Phone",
                     *                 "enable": true,
                     *                 "privateKey": "...",
                     *                 "publicKey": "...",
                     *                 "allowedIPs": [
                     *                   "10.0.0.3/32"
                     *                 ]
                     *               }
                     *             ]
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    patch_panel_api_clients_wireguardDevices_deviceId: {
        parameters: {
            query: {
                /** @description Client email. */
                email: string;
            };
            header?: never;
            path: {
                /** @description Additional device UUID. */
                deviceId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                /**
                 * @example {
                 *       "name": "Work phone",
                 *       "enable": true
                 *     }
                 */
                "application/json": {
                    /** @description New device name. */
                    name?: string;
                    /** @description Whether the device can connect. */
                    enable?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "limit": 5,
                     *         "inbounds": [
                     *           {
                     *             "inboundId": 3,
                     *             "devices": [
                     *               {
                     *                 "id": "primary",
                     *                 "name": "",
                     *                 "enable": true,
                     *                 "privateKey": "...",
                     *                 "publicKey": "...",
                     *                 "allowedIPs": [
                     *                   "10.0.0.2/32"
                     *                 ]
                     *               },
                     *               {
                     *                 "id": "e3550bd1-0ba0-48b2-8a91-e57263a23d9d",
                     *                 "name": "Phone",
                     *                 "enable": true,
                     *                 "privateKey": "...",
                     *                 "publicKey": "...",
                     *                 "allowedIPs": [
                     *                   "10.0.0.3/32"
                     *                 ]
                     *               }
                     *             ]
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_resetAllTraffics: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_delDepleted: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleted": 0
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_delOrphans: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleted": 0
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_unattachedAudit: {
        parameters: {
            query?: {
                /** @description Keyset cursor returning unattached clients with id greater than afterId. */
                afterId?: number;
                /** @description Maximum items to return per page (default 200, max 1000). */
                limit?: number;
                /** @description Include aggregate classification counts and retirement diagnostics (defaults to true when afterId is 0, false on subsequent pages). */
                includeSummary?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "items": [],
                     *         "nextCursor": 0,
                     *         "hasMore": false,
                     *         "summary": {
                     *           "totalUnattached": 0,
                     *           "enabledCount": 0,
                     *           "withTrafficCount": 0,
                     *           "countsByClass": {
                     *             "confirmed_managed_replica": 0,
                     *             "sync_orphan_marked": 0,
                     *             "explicit_local_or_import": 0,
                     *             "unknown_historical": 0
                     *           },
                     *           "countsByReason": {},
                     *           "formerPeerTracked": 0,
                     *           "pendingReplicaRetirements": 0,
                     *           "quarantinedRetirementsByReason": {}
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_export: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "client": {
                     *             "email": "alice@example.com",
                     *             "id": "...",
                     *             "totalGB": 53687091200,
                     *             "expiryTime": 0,
                     *             "limitHwid": 2,
                     *             "enable": true,
                     *             "subId": "..."
                     *           },
                     *           "inboundIds": [
                     *             7,
                     *             9
                     *           ],
                     *           "traffic": {
                     *             "up": 1048576,
                     *             "down": 2097152,
                     *             "resetCount": 0,
                     *             "lastOnline": 1735680000000
                     *           }
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_import: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "data": "[{\"client\":{\"email\":\"alice@example.com\",\"enable\":true},\"inboundIds\":[7]}]"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "created": 2,
                     *         "skipped": [
                     *           {
                     *             "email": "alice@example.com",
                     *             "reason": "email already in use: alice@example.com"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_bulkAdjust: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "emails": [
                 *         "alice",
                 *         "bob"
                 *       ],
                 *       "externalLinks": [
                 *         {
                 *           "kind": "link",
                 *           "value": "vless://uuid@example.com:443",
                 *           "remark": "Backup",
                 *           "enable": true,
                 *           "expiryTime": 0
                 *         },
                 *         {
                 *           "kind": "subscription",
                 *           "value": "https://provider.example/sub",
                 *           "namePrefix": "[provider] ",
                 *           "enable": true,
                 *           "expiryTime": 0
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": {
                    emails?: string[];
                    group?: string;
                    scopeToken?: string;
                    addDays?: number;
                    addBytes?: number;
                    flow?: string;
                    limitHwid?: number;
                    adTag?: string;
                    externalLinks?: components["schemas"]["ExternalLinkInput"][];
                } & (unknown | unknown);
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "adjusted": 2,
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "externalLinks": null,
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ],
                     *         "skipped": [],
                     *         "skippedCount": 0
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["BulkAdjustResult"];
                    };
                };
            };
        };
    };
    post_panel_api_clients_bulkEnable: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "emails": [
                 *         "alice",
                 *         "bob"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "changed": 0,
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ],
                     *         "skipped": [
                     *           {
                     *             "email": "",
                     *             "reason": ""
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["BulkSetEnableResult"];
                    };
                };
            };
        };
    };
    post_panel_api_clients_bulkDisable: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "emails": [
                 *         "alice",
                 *         "bob"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "changed": 0,
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ],
                     *         "skipped": [
                     *           {
                     *             "email": "",
                     *             "reason": ""
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["BulkSetEnableResult"];
                    };
                };
            };
        };
    };
    post_panel_api_clients_bulkDel: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "emails": [
                 *         "alice",
                 *         "bob"
                 *       ],
                 *       "keepTraffic": false
                 *     }
                 */
                "application/json": {
                    emails?: string[];
                    group?: string;
                    scopeToken?: string;
                    keepTraffic?: boolean;
                } & (unknown | unknown);
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "deleted": 0,
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ],
                     *         "skipped": [
                     *           {
                     *             "email": "",
                     *             "reason": ""
                     *           }
                     *         ],
                     *         "skippedCount": 0
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["BulkDeleteResult"];
                    };
                };
            };
        };
    };
    post_panel_api_clients_bulkCreate: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example [
                 *       {
                 *         "client": {
                 *           "email": "alice@example.com",
                 *           "totalGB": 53687091200,
                 *           "limitHwid": 2
                 *         },
                 *         "inboundIds": [
                 *           7
                 *         ],
                 *         "subIdPrefix": "team"
                 *       },
                 *       {
                 *         "client": {
                 *           "email": "bob@example.com",
                 *           "totalGB": 53687091200,
                 *           "limitHwid": 0
                 *         },
                 *         "inboundIds": [
                 *           7,
                 *           9
                 *         ],
                 *         "subIdPrefix": "team"
                 *       }
                 *     ]
                 */
                "application/json": {
                    client: {
                        email: string;
                        subId?: string;
                        totalGB?: number;
                        expiryTime?: number;
                        limitHwid?: number;
                        enable?: boolean;
                    };
                    inboundIds: number[];
                    /** @description Optional readable prefix. The panel adds a random suffix. */
                    subIdPrefix?: string;
                }[];
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "created": 0,
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ],
                     *         "skipped": [
                     *           {
                     *             "email": "",
                     *             "reason": ""
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["BulkCreateResult"];
                    };
                };
            };
        };
    };
    post_panel_api_clients_groups_bulkAdd: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "group": "customer-a",
                 *       "inboundId": 7
                 *     }
                 */
                "application/json": {
                    group: string;
                    emails?: string[];
                    inboundId?: number;
                    selection?: components["schemas"]["GroupClientSelection"];
                } & (unknown | unknown | unknown);
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "affected": 2
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_groups_bulkRemove: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "emails": [
                 *         "alice",
                 *         "bob"
                 *       ]
                 *     }
                 */
                "application/json": {
                    group?: string;
                    emails?: string[];
                    selection?: components["schemas"]["GroupClientSelection"];
                } & (unknown | unknown);
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "affected": 2
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_bulkAttach: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "emails": [
                 *         "alice",
                 *         "bob"
                 *       ],
                 *       "inboundIds": [
                 *         7,
                 *         9
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description Emails of existing clients to attach. Omit when using selection. */
                    emails?: string[];
                    /** @description Either {mode: "explicit", clientIds, sourceId?} or {mode: "allMatching", scopeToken, excludedClientIds?, search?, group?, sourceId?}. */
                    selection?: Record<string, never>;
                    /** @description Target inbound IDs to attach every client to. */
                    inboundIds: number[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "attached": [
                     *           ""
                     *         ],
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "errors": [
                     *           ""
                     *         ],
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ],
                     *         "skipped": [
                     *           ""
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["BulkAttachResult"];
                    };
                };
            };
        };
    };
    get_panel_api_clients_bulkAttach_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Job ID returned by the scoped bulkAttach request. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "ended": "2025-01-01T00:00:00Z",
                     *         "error": "",
                     *         "result": null,
                     *         "running": false
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["AttachJobStatus"];
                    };
                };
            };
        };
    };
    get_panel_api_clients_detachCandidates: {
        parameters: {
            query: {
                /** @description Source inbound ID. */
                inboundId: number;
                /** @description 1-indexed page, defaults to 1. */
                page?: number;
                /** @description Email or comment substring. */
                search?: string;
                /** @description Token from the freeze endpoint. */
                scopeToken?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "attached": 0,
                     *         "items": [
                     *           {
                     *             "comment": "",
                     *             "email": "",
                     *             "enable": false,
                     *             "id": 0,
                     *             "inScope": false
                     *           }
                     *         ],
                     *         "total": 0
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["DetachCandidatePage"];
                    };
                };
            };
        };
    };
    post_panel_api_clients_detachCandidates_freeze: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "inboundId": 7
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "scopeToken": "",
                     *         "total": 0
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["DetachScopeSummary"];
                    };
                };
            };
        };
    };
    post_panel_api_clients_bulkDetach: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "emails": [
                 *         "alice",
                 *         "bob"
                 *       ],
                 *       "inboundIds": [
                 *         7,
                 *         9
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description Emails of existing clients to detach. Use either emails or selection. */
                    emails?: string[];
                    /** @description Explicit IDs or a frozen scope with exclusions. */
                    selection?: Record<string, never>;
                    /** @description UUID required for scoped requests. Retries are idempotent while job history is retained. */
                    requestId?: string;
                    /** @description Inbound IDs to detach the clients from. */
                    inboundIds: number[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "deleteOutcome": "",
                     *         "deletePendingReason": "",
                     *         "detached": [
                     *           ""
                     *         ],
                     *         "errors": [
                     *           ""
                     *         ],
                     *         "nodePending": true,
                     *         "nodeResults": [
                     *           {
                     *             "nodeId": 7,
                     *             "reason": "timeout",
                     *             "status": "pending"
                     *           }
                     *         ],
                     *         "skipped": [
                     *           ""
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["BulkDetachResult"];
                    };
                };
            };
        };
    };
    get_panel_api_clients_bulkDetach_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Job ID returned by bulkDetach. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "error": "",
                     *         "processed": 0,
                     *         "result": null,
                     *         "running": false,
                     *         "total": 0
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["DetachJobStatus"];
                    };
                };
            };
        };
    };
    post_panel_api_clients_bulkResetTraffic: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "emails": [
                 *         "alice",
                 *         "bob"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "affected": 2
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_groups: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "id": 1,
                     *           "name": "customer-a",
                     *           "clientCount": 5,
                     *           "hostGroupIds": [
                     *             "cdn-front"
                     *           ]
                     *         },
                     *         {
                     *           "id": 2,
                     *           "name": "internal",
                     *           "clientCount": 0,
                     *           "hostGroupIds": []
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_groups_name_hosts: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Group name (URL-encoded). */
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "hostGroupIds": [
                 *         "cdn-front"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "hostGroupIds": [
                     *           "cdn-front"
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_groups_clientPage: {
        parameters: {
            query: {
                /** @description Group name. */
                group: string;
                mode: "add" | "remove" | "links";
                page?: number;
                search?: string;
                freeze?: boolean;
                scopeSearch?: string;
                maxId?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "items": [
                     *           {
                     *             "comment": "Example client",
                     *             "email": "alice",
                     *             "enable": true,
                     *             "group": "staff",
                     *             "id": 1,
                     *             "inScope": true,
                     *             "subId": "example-sub-id"
                     *           }
                     *         ],
                     *         "maxId": 0,
                     *         "scopeToken": "",
                     *         "total": 120
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["GroupClientPage"];
                    };
                };
            };
        };
    };
    get_panel_api_clients_groups_subLinks_export: {
        parameters: {
            query: {
                /** @description Group name. */
                group: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Complete subscription link export. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description Missing group or subscriptions disabled. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    get_panel_api_clients_groups_name_emails: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Group name (URL-encoded). */
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         "alice",
                     *         "bob",
                     *         "carol"
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_groups_create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "customer-a",
                 *       "hostGroupIds": [
                 *         "cdn-front"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "name": "customer-a"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_groups_rename: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "oldName": "customer-a",
                 *       "newName": "tier-1",
                 *       "hostGroupIds": [
                 *         "cdn-front"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "affected": 5
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_groups_delete: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "customer-a"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "affected": 5
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_groups_resetTraffic: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "customer-a"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "name": "customer-a"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_resetTraffic_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email. */
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_updateTraffic_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email. */
                email: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "upload": 1073741824,
                 *       "download": 5368709120
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_ips_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email. */
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_clearIps_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email. */
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_hwids_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email. */
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "id": 1,
                     *           "blocked": false,
                     *           "firstSeen": 1735000000000,
                     *           "lastSeen": 1735100000000,
                     *           "userAgent": "Happ/1.0",
                     *           "deviceOs": "android",
                     *           "osVersion": "15",
                     *           "deviceModel": "Pixel 9",
                     *           "fingerprint": "6ad17c93e821"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    delete_panel_api_clients_hwids_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email. */
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    delete_panel_api_clients_hwids_email_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email. */
                email: string;
                /** @description Device id, from the list endpoint. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_hwids_email_id_block: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email. */
                email: string;
                /** @description Device id, from the list endpoint. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "blocked": true
                 *     }
                 */
                "application/json": {
                    /** @description true to block the device, false to unblock it. */
                    blocked: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "msg": "Updated successfully."
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_onlines: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         "user1",
                     *         "user2"
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_onlinesByGuid: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "a1b2-...": [
                     *           "user1"
                     *         ],
                     *         "c3d4-...": [
                     *           "user1",
                     *           "user2"
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_clientIpsByGuid: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "a1b2-...": {
                     *           "user1": [
                     *             {
                     *               "ip": "1.2.3.4",
                     *               "timestamp": 1700000000
                     *             }
                     *           ]
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_activeInbounds: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "a1b2-...": [
                     *           "in-443-tcp",
                     *           "in-8443-tcp"
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_clients_lastOnline: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "user1": 1700000000,
                     *         "user2": 1699999000
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_traffic_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email (unique across the panel). */
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "down": 2097152,
                     *         "email": "user1",
                     *         "enable": true,
                     *         "expiryTime": 1735689600000,
                     *         "id": 14825,
                     *         "inboundId": 1,
                     *         "lastOnline": 1735680000000,
                     *         "lastSubFetch": 1735680000000,
                     *         "reset": 0,
                     *         "resetCount": 0,
                     *         "resetDay": 0,
                     *         "resetMax": 0,
                     *         "resetWeekday": 0,
                     *         "subId": "i7tvdpeffi0hvvf1",
                     *         "total": 10737418240,
                     *         "up": 1048576,
                     *         "uuid": "e18c9a96-71bf-48d4-933f-8b9a46d4290c"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientTraffic"];
                    };
                };
            };
        };
    };
    get_panel_api_clients_usageHistory_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email (unique across the panel). */
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "changes": [
                     *           {
                     *             "at": 1735689600000,
                     *             "email": "user1@example.com",
                     *             "field": "dataLimit",
                     *             "id": 14825,
                     *             "newValue": "21474836480",
                     *             "oldValue": "10737418240",
                     *             "source": "panel"
                     *           }
                     *         ],
                     *         "currentDown": 2097152,
                     *         "currentUp": 1048576,
                     *         "email": "user1@example.com",
                     *         "lifetimeDown": 21474836480,
                     *         "lifetimeUp": 10737418240,
                     *         "nodes": [
                     *           {
                     *             "down": 2097152,
                     *             "nodeId": 7,
                     *             "nodeName": "de-fra-1",
                     *             "up": 1048576
                     *           }
                     *         ],
                     *         "windows": [
                     *           {
                     *             "at": 1735689600000,
                     *             "down": 2097152,
                     *             "email": "user1@example.com",
                     *             "id": 14825,
                     *             "reason": "reset",
                     *             "up": 1048576
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ClientUsageHistory"];
                    };
                };
            };
        };
    };
    get_panel_api_clients_subLinks_subId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Subscription ID, taken from the client's subId field. */
                subId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         "vless://uuid@host:443?security=reality&...#user1",
                     *         "vmess://eyJ2IjoyLC..."
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_clients_subscription_download_subId: {
        parameters: {
            query?: {
                /** @description Payload format: standard raw subscription (base64 when subEncrypt is on), JSON, or Clash/Mihomo YAML. */
                format?: "standard" | "json" | "clash";
            };
            header?: never;
            path: {
                /** @description Subscription ID (client subId), used as one path segment at the configured subscription endpoint. */
                subId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "content": "c3Vic2NyaXB0aW9u"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["subscriptionPayload"];
                    };
                };
            };
        };
    };
    post_panel_api_clients_happLink_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Stable client record ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "encryptedLink": "happ://crypt5/example"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["HappLinkResult"];
                    };
                };
            };
        };
    };
    get_panel_api_clients_links_email: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client email (unique identifier). */
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         "vless://uuid@host:443?...#user1"
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_nodes_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "activeCount": 20,
                     *           "address": "node.example.com",
                     *           "allowPrivateAddress": false,
                     *           "basePath": "/",
                     *           "clientCount": 25,
                     *           "configDirty": false,
                     *           "configDirtyAt": 0,
                     *           "cpuPct": 12.5,
                     *           "createdAt": 1700000000,
                     *           "depletedCount": 1,
                     *           "disabledCount": 2,
                     *           "enable": true,
                     *           "guid": "node-guid",
                     *           "hasApiToken": true,
                     *           "heartbeatAgeMillis": 1250,
                     *           "id": 1,
                     *           "inboundCount": 3,
                     *           "inboundSyncMode": "all",
                     *           "inboundTags": [
                     *             "in-443-tcp"
                     *           ],
                     *           "lastError": "",
                     *           "lastHeartbeat": 1700000000,
                     *           "latencyMs": 42,
                     *           "memPct": 45.2,
                     *           "name": "edge-1",
                     *           "netDown": 1048576,
                     *           "netUp": 2097152,
                     *           "onlineCount": 5,
                     *           "onlineObservation": null,
                     *           "onlineTotalCount": 9,
                     *           "outboundTag": "direct",
                     *           "panelVersion": "v3.x.x",
                     *           "parentGuid": "",
                     *           "pinnedCertSha256": "",
                     *           "port": 2053,
                     *           "remark": "Primary edge",
                     *           "routingError": "",
                     *           "routingHash": "",
                     *           "scheme": "https",
                     *           "sharedRouting": false,
                     *           "status": "online",
                     *           "telemetry": null,
                     *           "tlsVerifyMode": "verify",
                     *           "transitive": false,
                     *           "unavailableMetrics": [
                     *             ""
                     *           ],
                     *           "updatedAt": 1700003600,
                     *           "uptimeSecs": 86400,
                     *           "xrayError": "",
                     *           "xrayState": "running",
                     *           "xrayVersion": "25.10.31"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["NodeView"][];
                    };
                };
            };
        };
    };
    get_panel_api_nodes_overview: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "fleet": {
                     *           "activeCount": 90,
                     *           "clientCount": 100,
                     *           "depletedCount": 2,
                     *           "disabledCount": 8,
                     *           "inboundCount": 8,
                     *           "onlineComplete": null,
                     *           "onlineCount": 20
                     *         },
                     *         "master": {
                     *           "counts": {
                     *             "activeCount": 90,
                     *             "clientCount": 100,
                     *             "depletedCount": 2,
                     *             "disabledCount": 8,
                     *             "inboundCount": 8,
                     *             "onlineComplete": null,
                     *             "onlineCount": 20
                     *           },
                     *           "panelVersion": "v3.12.0",
                     *           "telemetry": null,
                     *           "xrayError": "",
                     *           "xrayState": "running",
                     *           "xrayVersion": "26.1.1"
                     *         },
                     *         "nodes": [
                     *           null
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["NodeOverview"];
                    };
                };
            };
        };
    };
    post_panel_api_nodes_mtls_ca: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "caCert": "-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----\n"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_nodes_mtls_trustCA: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "caCert": "-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----\n"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_mtls_trustCA: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "caCert": "-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----\n"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_mtls_reloadClient: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_nodes_get_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Node ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "activeCount": 20,
                     *         "address": "node.example.com",
                     *         "allowPrivateAddress": false,
                     *         "basePath": "/",
                     *         "clientCount": 25,
                     *         "configDirty": false,
                     *         "configDirtyAt": 0,
                     *         "cpuPct": 12.5,
                     *         "createdAt": 1700000000,
                     *         "depletedCount": 1,
                     *         "disabledCount": 2,
                     *         "enable": true,
                     *         "guid": "node-guid",
                     *         "hasApiToken": true,
                     *         "heartbeatAgeMillis": 1250,
                     *         "id": 1,
                     *         "inboundCount": 3,
                     *         "inboundSyncMode": "all",
                     *         "inboundTags": [
                     *           "in-443-tcp"
                     *         ],
                     *         "lastError": "",
                     *         "lastHeartbeat": 1700000000,
                     *         "latencyMs": 42,
                     *         "memPct": 45.2,
                     *         "name": "edge-1",
                     *         "netDown": 1048576,
                     *         "netUp": 2097152,
                     *         "onlineCount": 5,
                     *         "onlineObservation": null,
                     *         "onlineTotalCount": 9,
                     *         "outboundTag": "direct",
                     *         "panelVersion": "v3.x.x",
                     *         "parentGuid": "",
                     *         "pinnedCertSha256": "",
                     *         "port": 2053,
                     *         "remark": "Primary edge",
                     *         "routingError": "",
                     *         "routingHash": "",
                     *         "scheme": "https",
                     *         "sharedRouting": false,
                     *         "status": "online",
                     *         "telemetry": null,
                     *         "tlsVerifyMode": "verify",
                     *         "transitive": false,
                     *         "unavailableMetrics": [
                     *           ""
                     *         ],
                     *         "updatedAt": 1700003600,
                     *         "uptimeSecs": 86400,
                     *         "xrayError": "",
                     *         "xrayState": "running",
                     *         "xrayVersion": "25.10.31"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["NodeView"];
                    };
                };
            };
        };
    };
    get_panel_api_nodes_webCert_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Node ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "webCertFile": "/root/cert/example.com/fullchain.pem",
                     *         "webKeyFile": "/root/cert/example.com/privkey.pem"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_add: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "de-fra-1",
                 *       "remark": "",
                 *       "scheme": "https",
                 *       "address": "node1.example.com",
                 *       "port": 2053,
                 *       "basePath": "/",
                 *       "apiToken": "abcdef...",
                 *       "clearApiToken": false,
                 *       "enable": true,
                 *       "allowPrivateAddress": false,
                 *       "tlsVerifyMode": "verify",
                 *       "pinnedCertSha256": "",
                 *       "inboundSyncMode": "all",
                 *       "inboundTags": [],
                 *       "outboundTag": ""
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "activeCount": 20,
                     *         "address": "node.example.com",
                     *         "allowPrivateAddress": false,
                     *         "basePath": "/",
                     *         "clientCount": 25,
                     *         "configDirty": false,
                     *         "configDirtyAt": 0,
                     *         "cpuPct": 12.5,
                     *         "createdAt": 1700000000,
                     *         "depletedCount": 1,
                     *         "disabledCount": 2,
                     *         "enable": true,
                     *         "guid": "node-guid",
                     *         "hasApiToken": true,
                     *         "heartbeatAgeMillis": 1250,
                     *         "id": 1,
                     *         "inboundCount": 3,
                     *         "inboundSyncMode": "all",
                     *         "inboundTags": [
                     *           "in-443-tcp"
                     *         ],
                     *         "lastError": "",
                     *         "lastHeartbeat": 1700000000,
                     *         "latencyMs": 42,
                     *         "memPct": 45.2,
                     *         "name": "edge-1",
                     *         "netDown": 1048576,
                     *         "netUp": 2097152,
                     *         "onlineCount": 5,
                     *         "onlineObservation": null,
                     *         "onlineTotalCount": 9,
                     *         "outboundTag": "direct",
                     *         "panelVersion": "v3.x.x",
                     *         "parentGuid": "",
                     *         "pinnedCertSha256": "",
                     *         "port": 2053,
                     *         "remark": "Primary edge",
                     *         "routingError": "",
                     *         "routingHash": "",
                     *         "scheme": "https",
                     *         "sharedRouting": false,
                     *         "status": "online",
                     *         "telemetry": null,
                     *         "tlsVerifyMode": "verify",
                     *         "transitive": false,
                     *         "unavailableMetrics": [
                     *           ""
                     *         ],
                     *         "updatedAt": 1700003600,
                     *         "uptimeSecs": 86400,
                     *         "xrayError": "",
                     *         "xrayState": "running",
                     *         "xrayVersion": "25.10.31"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["NodeView"];
                    };
                };
            };
        };
    };
    post_panel_api_nodes_update_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Node ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "de-fra-1",
                 *       "remark": "",
                 *       "scheme": "https",
                 *       "address": "node1.example.com",
                 *       "port": 2053,
                 *       "basePath": "/",
                 *       "apiToken": "",
                 *       "clearApiToken": false,
                 *       "enable": true,
                 *       "allowPrivateAddress": false,
                 *       "tlsVerifyMode": "verify",
                 *       "pinnedCertSha256": "",
                 *       "inboundSyncMode": "all",
                 *       "inboundTags": [],
                 *       "outboundTag": ""
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_del_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Node ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_setEnable_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Node ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "enable": true
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_test: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "de-fra-1",
                 *       "scheme": "https",
                 *       "address": "node1.example.com",
                 *       "port": 2053,
                 *       "basePath": "/",
                 *       "apiToken": "abcdef..."
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "cpuPct": 12.5,
                     *         "error": "",
                     *         "latencyMs": 42,
                     *         "memPct": 45.2,
                     *         "panelVersion": "v3.x.x",
                     *         "status": "online",
                     *         "unavailableMetrics": [
                     *           ""
                     *         ],
                     *         "uptimeSecs": 86400,
                     *         "xrayError": "",
                     *         "xrayState": "",
                     *         "xrayVersion": "25.10.31"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ProbeResultUI"];
                    };
                };
            };
        };
    };
    post_panel_api_nodes_certFingerprint: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "de-fra-1",
                 *       "scheme": "https",
                 *       "address": "node1.example.com",
                 *       "port": 2053,
                 *       "basePath": "/"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": "k3b1...base64-sha256...="
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_inbounds: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "de-fra-1",
                 *       "scheme": "https",
                 *       "address": "node1.example.com",
                 *       "port": 2053,
                 *       "basePath": "/",
                 *       "apiToken": "abcdef..."
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "tag": "inbound-443",
                     *           "remark": "VLESS",
                     *           "protocol": "vless",
                     *           "port": 443
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_probe_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Node ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_restartXray_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Node ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_restartPanel_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Node ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_updatePanel: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "ids": [
                 *         1,
                 *         2,
                 *         3
                 *       ],
                 *       "channel": "preserve"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "id": 1,
                     *           "name": "de-1",
                     *           "ok": true
                     *         },
                     *         {
                     *           "id": 2,
                     *           "name": "fr-1",
                     *           "ok": false,
                     *           "error": "node is offline"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_nodes_routing: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "hash": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
                     *         "nodeIds": [
                     *           1,
                     *           2
                     *         ],
                     *         "rules": [
                     *           {
                     *             "comment": "Block ads",
                     *             "domain": [
                     *               "geosite:category-ads-all"
                     *             ],
                     *             "outboundTag": "blocked",
                     *             "type": "field"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["SharedRouting"];
                    };
                };
            };
        };
    };
    post_panel_api_nodes_routing: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "rules": [
                 *         {
                 *           "type": "field",
                 *           "comment": "Block ads",
                 *           "domain": [
                 *             "geosite:category-ads-all"
                 *           ],
                 *           "outboundTag": "blocked"
                 *         }
                 *       ],
                 *       "nodeIds": [
                 *         1,
                 *         2
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description Xray routing rules. At most 200 rules and 256 KiB. A rule with "enabled": false is kept here but not sent. */
                    rules: Record<string, never>[];
                    /** @description IDs of the nodes that must hold the rules. Nodes left out lose them. */
                    nodeIds: number[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "hash": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
                     *         "nodeIds": [
                     *           1,
                     *           2
                     *         ],
                     *         "rules": [
                     *           {
                     *             "comment": "Block ads",
                     *             "domain": [
                     *               "geosite:category-ads-all"
                     *             ],
                     *             "outboundTag": "blocked",
                     *             "type": "field"
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["SharedRouting"];
                    };
                };
            };
        };
    };
    get_panel_api_nodes_history_id_metric_bucket: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Node ID. */
                id: number;
                /** @description cpu | mem | netUp | netDown. */
                metric: string;
                /** @description Bucket size in seconds. Allowed: 2, 5, 30, 60, 180, 360, 720, 1440, 2880, 10080. */
                bucket: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_nodes_pendingDeletes_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Directly enrolled node ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "limit": 50,
                 *       "includeSummary": true
                 *     }
                 */
                "application/json": {
                    /** @description Exclusive exact-email keyset cursor returned by the previous page (nextCursor). */
                    afterEmail?: string;
                    /**
                     * @description Maximum rows per page (1-100, default 50).
                     * @default 50
                     */
                    limit?: number;
                    /** @description Include aggregate counts by reason, oldest known queue timestamp, and earliest nominal retry eligibility (defaults to true on the first page and false on subsequent pages). */
                    includeSummary?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "hasMore": false,
                     *         "items": [
                     *           {
                     *             "bindingStage": "unbound",
                     *             "email": "alice@example.test",
                     *             "lastAttemptAt": 1700000060000,
                     *             "nextRetryAfterAt": 1700000360000,
                     *             "queuedAt": 1700000000000,
                     *             "reason": "receiver_identity_mismatch"
                     *           }
                     *         ],
                     *         "nextCursor": "alice@example.test",
                     *         "nodeId": 2,
                     *         "summary": null
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["NodePendingDeletesPage"];
                    };
                };
            };
        };
    };
    get_panel_api_hosts_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "allowInsecure": false,
                     *           "alpn": [
                     *             ""
                     *           ],
                     *           "cipherSuites": "",
                     *           "echConfigList": "",
                     *           "excludeFromSubTypes": [
                     *             ""
                     *           ],
                     *           "finalMask": "",
                     *           "fingerprint": "",
                     *           "groupId": "",
                     *           "hostHeader": "",
                     *           "hosts": [
                     *             ""
                     *           ],
                     *           "inboundIds": [
                     *             0
                     *           ],
                     *           "isDisabled": false,
                     *           "isHidden": false,
                     *           "keepSniBlank": false,
                     *           "mihomoIpVersion": "dual",
                     *           "mihomoX25519": false,
                     *           "muxParams": "",
                     *           "nodeGuids": [
                     *             ""
                     *           ],
                     *           "overrideSniFromAddress": false,
                     *           "path": "",
                     *           "pinnedPeerCertSha256": [
                     *             ""
                     *           ],
                     *           "port": 0,
                     *           "randomCount": 1,
                     *           "remark": "",
                     *           "security": "same",
                     *           "serverDescription": "",
                     *           "shuffleHost": false,
                     *           "sni": "",
                     *           "sniSharedRandom": false,
                     *           "snis": [
                     *             ""
                     *           ],
                     *           "sockoptParams": "",
                     *           "sortOrder": 0,
                     *           "tags": [
                     *             ""
                     *           ],
                     *           "verifyPeerCertByName": "",
                     *           "vlessRoute": ""
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["HostGroup"][];
                    };
                };
            };
        };
    };
    get_panel_api_hosts_raw: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "address": "cdn.example.com",
                     *           "allowInsecure": false,
                     *           "alpn": [
                     *             ""
                     *           ],
                     *           "cipherSuites": "",
                     *           "createdAt": 0,
                     *           "echConfigList": "",
                     *           "excludeFromSubTypes": [
                     *             ""
                     *           ],
                     *           "finalMask": "",
                     *           "fingerprint": "",
                     *           "groupId": "",
                     *           "hostHeader": "",
                     *           "id": 1,
                     *           "inboundId": 1,
                     *           "isDisabled": false,
                     *           "isHidden": false,
                     *           "keepSniBlank": false,
                     *           "mihomoIpVersion": "dual",
                     *           "mihomoX25519": false,
                     *           "muxParams": null,
                     *           "nodeGuids": [
                     *             ""
                     *           ],
                     *           "overrideSniFromAddress": false,
                     *           "path": "",
                     *           "pinnedPeerCertSha256": [
                     *             ""
                     *           ],
                     *           "port": 8443,
                     *           "randomCount": 1,
                     *           "remark": "cdn-front",
                     *           "security": "same",
                     *           "serverDescription": "",
                     *           "shuffleHost": false,
                     *           "sni": "",
                     *           "sniSharedRandom": false,
                     *           "snis": [
                     *             ""
                     *           ],
                     *           "sockoptParams": null,
                     *           "sortOrder": 0,
                     *           "tags": [
                     *             ""
                     *           ],
                     *           "updatedAt": 0,
                     *           "verifyPeerCertByName": "",
                     *           "vlessRoute": "443"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["Host"][];
                    };
                };
            };
        };
    };
    get_panel_api_hosts_get_groupId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Host Group ID. */
                groupId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "allowInsecure": false,
                     *         "alpn": [
                     *           ""
                     *         ],
                     *         "cipherSuites": "",
                     *         "echConfigList": "",
                     *         "excludeFromSubTypes": [
                     *           ""
                     *         ],
                     *         "finalMask": "",
                     *         "fingerprint": "",
                     *         "groupId": "",
                     *         "hostHeader": "",
                     *         "hosts": [
                     *           ""
                     *         ],
                     *         "inboundIds": [
                     *           0
                     *         ],
                     *         "isDisabled": false,
                     *         "isHidden": false,
                     *         "keepSniBlank": false,
                     *         "mihomoIpVersion": "dual",
                     *         "mihomoX25519": false,
                     *         "muxParams": "",
                     *         "nodeGuids": [
                     *           ""
                     *         ],
                     *         "overrideSniFromAddress": false,
                     *         "path": "",
                     *         "pinnedPeerCertSha256": [
                     *           ""
                     *         ],
                     *         "port": 0,
                     *         "randomCount": 1,
                     *         "remark": "",
                     *         "security": "same",
                     *         "serverDescription": "",
                     *         "shuffleHost": false,
                     *         "sni": "",
                     *         "sniSharedRandom": false,
                     *         "snis": [
                     *           ""
                     *         ],
                     *         "sockoptParams": "",
                     *         "sortOrder": 0,
                     *         "tags": [
                     *           ""
                     *         ],
                     *         "verifyPeerCertByName": "",
                     *         "vlessRoute": ""
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["HostGroup"];
                    };
                };
            };
        };
    };
    get_panel_api_hosts_byInbound_inboundId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                inboundId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "allowInsecure": false,
                     *           "alpn": [
                     *             ""
                     *           ],
                     *           "cipherSuites": "",
                     *           "echConfigList": "",
                     *           "excludeFromSubTypes": [
                     *             ""
                     *           ],
                     *           "finalMask": "",
                     *           "fingerprint": "",
                     *           "groupId": "",
                     *           "hostHeader": "",
                     *           "hosts": [
                     *             ""
                     *           ],
                     *           "inboundIds": [
                     *             0
                     *           ],
                     *           "isDisabled": false,
                     *           "isHidden": false,
                     *           "keepSniBlank": false,
                     *           "mihomoIpVersion": "dual",
                     *           "mihomoX25519": false,
                     *           "muxParams": "",
                     *           "nodeGuids": [
                     *             ""
                     *           ],
                     *           "overrideSniFromAddress": false,
                     *           "path": "",
                     *           "pinnedPeerCertSha256": [
                     *             ""
                     *           ],
                     *           "port": 0,
                     *           "randomCount": 1,
                     *           "remark": "",
                     *           "security": "same",
                     *           "serverDescription": "",
                     *           "shuffleHost": false,
                     *           "sni": "",
                     *           "sniSharedRandom": false,
                     *           "snis": [
                     *             ""
                     *           ],
                     *           "sockoptParams": "",
                     *           "sortOrder": 0,
                     *           "tags": [
                     *             ""
                     *           ],
                     *           "verifyPeerCertByName": "",
                     *           "vlessRoute": ""
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["HostGroup"][];
                    };
                };
            };
        };
    };
    get_panel_api_hosts_tags: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         "CDN",
                     *         "EU",
                     *         "FAST"
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_hosts_add: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "inboundIds": [
                 *         1
                 *       ],
                 *       "remark": "cdn-front",
                 *       "hosts": [
                 *         "cdn.example.com"
                 *       ],
                 *       "port": 8443,
                 *       "security": "same",
                 *       "tags": [
                 *         "CDN"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "address": "cdn.example.com",
                     *           "allowInsecure": false,
                     *           "alpn": [
                     *             ""
                     *           ],
                     *           "cipherSuites": "",
                     *           "createdAt": 0,
                     *           "echConfigList": "",
                     *           "excludeFromSubTypes": [
                     *             ""
                     *           ],
                     *           "finalMask": "",
                     *           "fingerprint": "",
                     *           "groupId": "",
                     *           "hostHeader": "",
                     *           "id": 1,
                     *           "inboundId": 1,
                     *           "isDisabled": false,
                     *           "isHidden": false,
                     *           "keepSniBlank": false,
                     *           "mihomoIpVersion": "dual",
                     *           "mihomoX25519": false,
                     *           "muxParams": null,
                     *           "nodeGuids": [
                     *             ""
                     *           ],
                     *           "overrideSniFromAddress": false,
                     *           "path": "",
                     *           "pinnedPeerCertSha256": [
                     *             ""
                     *           ],
                     *           "port": 8443,
                     *           "randomCount": 1,
                     *           "remark": "cdn-front",
                     *           "security": "same",
                     *           "serverDescription": "",
                     *           "shuffleHost": false,
                     *           "sni": "",
                     *           "sniSharedRandom": false,
                     *           "snis": [
                     *             ""
                     *           ],
                     *           "sockoptParams": null,
                     *           "sortOrder": 0,
                     *           "tags": [
                     *             ""
                     *           ],
                     *           "updatedAt": 0,
                     *           "verifyPeerCertByName": "",
                     *           "vlessRoute": "443"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["Host"][];
                    };
                };
            };
        };
    };
    post_panel_api_hosts_update_groupId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Host Group ID. */
                groupId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "inboundIds": [
                 *         1
                 *       ],
                 *       "remark": "cdn-front",
                 *       "hosts": [
                 *         "cdn.example.com"
                 *       ],
                 *       "port": 8443,
                 *       "security": "same",
                 *       "tags": [
                 *         "CDN"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "address": "cdn.example.com",
                     *           "allowInsecure": false,
                     *           "alpn": [
                     *             ""
                     *           ],
                     *           "cipherSuites": "",
                     *           "createdAt": 0,
                     *           "echConfigList": "",
                     *           "excludeFromSubTypes": [
                     *             ""
                     *           ],
                     *           "finalMask": "",
                     *           "fingerprint": "",
                     *           "groupId": "",
                     *           "hostHeader": "",
                     *           "id": 1,
                     *           "inboundId": 1,
                     *           "isDisabled": false,
                     *           "isHidden": false,
                     *           "keepSniBlank": false,
                     *           "mihomoIpVersion": "dual",
                     *           "mihomoX25519": false,
                     *           "muxParams": null,
                     *           "nodeGuids": [
                     *             ""
                     *           ],
                     *           "overrideSniFromAddress": false,
                     *           "path": "",
                     *           "pinnedPeerCertSha256": [
                     *             ""
                     *           ],
                     *           "port": 8443,
                     *           "randomCount": 1,
                     *           "remark": "cdn-front",
                     *           "security": "same",
                     *           "serverDescription": "",
                     *           "shuffleHost": false,
                     *           "sni": "",
                     *           "sniSharedRandom": false,
                     *           "snis": [
                     *             ""
                     *           ],
                     *           "sockoptParams": null,
                     *           "sortOrder": 0,
                     *           "tags": [
                     *             ""
                     *           ],
                     *           "updatedAt": 0,
                     *           "verifyPeerCertByName": "",
                     *           "vlessRoute": "443"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["Host"][];
                    };
                };
            };
        };
    };
    post_panel_api_hosts_del_groupId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Host Group ID. */
                groupId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_hosts_setEnable_groupId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Host Group ID. */
                groupId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "enable": true
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_hosts_reorder: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "ids": [
                 *         "abc-123",
                 *         "def-456"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_hosts_bulk_add: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "inboundIds": [
                 *         1,
                 *         2
                 *       ],
                 *       "hosts": [
                 *         "cdn.example.com",
                 *         "cdn2.example.com:443"
                 *       ],
                 *       "remark": "Cloudflare CDN",
                 *       "port": 0,
                 *       "security": "same",
                 *       "isDisabled": false
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "address": "cdn.example.com",
                     *           "allowInsecure": false,
                     *           "alpn": [
                     *             ""
                     *           ],
                     *           "cipherSuites": "",
                     *           "createdAt": 0,
                     *           "echConfigList": "",
                     *           "excludeFromSubTypes": [
                     *             ""
                     *           ],
                     *           "finalMask": "",
                     *           "fingerprint": "",
                     *           "groupId": "",
                     *           "hostHeader": "",
                     *           "id": 1,
                     *           "inboundId": 1,
                     *           "isDisabled": false,
                     *           "isHidden": false,
                     *           "keepSniBlank": false,
                     *           "mihomoIpVersion": "dual",
                     *           "mihomoX25519": false,
                     *           "muxParams": null,
                     *           "nodeGuids": [
                     *             ""
                     *           ],
                     *           "overrideSniFromAddress": false,
                     *           "path": "",
                     *           "pinnedPeerCertSha256": [
                     *             ""
                     *           ],
                     *           "port": 8443,
                     *           "randomCount": 1,
                     *           "remark": "cdn-front",
                     *           "security": "same",
                     *           "serverDescription": "",
                     *           "shuffleHost": false,
                     *           "sni": "",
                     *           "sniSharedRandom": false,
                     *           "snis": [
                     *             ""
                     *           ],
                     *           "sockoptParams": null,
                     *           "sortOrder": 0,
                     *           "tags": [
                     *             ""
                     *           ],
                     *           "updatedAt": 0,
                     *           "verifyPeerCertByName": "",
                     *           "vlessRoute": "443"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["Host"][];
                    };
                };
            };
        };
    };
    post_panel_api_hosts_bulk_setEnable: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "ids": [
                 *         "abc-123",
                 *         "def-456"
                 *       ],
                 *       "enable": false
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_hosts_bulk_del: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "ids": [
                 *         "abc-123",
                 *         "def-456"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_realityWatch_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "auto": true,
                     *           "checkedAt": 1793000000,
                     *           "events": [
                     *             {
                     *               "at": 1793000000,
                     *               "from": "old.example.com:443",
                     *               "reason": "TLS handshake failed: EOF",
                     *               "to": "www.example.com:443"
                     *             }
                     *           ],
                     *           "fails": 0,
                     *           "inboundId": 3,
                     *           "latencyMs": 180,
                     *           "ok": true,
                     *           "reason": "",
                     *           "serverNames": [
                     *             "old.example.com"
                     *           ],
                     *           "spares": [
                     *             "www.example.com:443"
                     *           ],
                     *           "target": "old.example.com:443"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["RealityWatchStatus"][];
                    };
                };
            };
        };
    };
    get_panel_api_realityWatch_status_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "auto": true,
                     *         "checkedAt": 1793000000,
                     *         "events": [
                     *           {
                     *             "at": 1793000000,
                     *             "from": "old.example.com:443",
                     *             "reason": "TLS handshake failed: EOF",
                     *             "to": "www.example.com:443"
                     *           }
                     *         ],
                     *         "fails": 0,
                     *         "inboundId": 3,
                     *         "latencyMs": 180,
                     *         "ok": true,
                     *         "reason": "",
                     *         "serverNames": [
                     *           "old.example.com"
                     *         ],
                     *         "spares": [
                     *           "www.example.com:443"
                     *         ],
                     *         "target": "old.example.com:443"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["RealityWatchStatus"];
                    };
                };
            };
        };
    };
    post_panel_api_realityWatch_save_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "auto": true,
                 *       "spares": [
                 *         "www.example.com:443"
                 *       ]
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "auto": true,
                     *         "checkedAt": 1793000000,
                     *         "events": [
                     *           {
                     *             "at": 1793000000,
                     *             "from": "old.example.com:443",
                     *             "reason": "TLS handshake failed: EOF",
                     *             "to": "www.example.com:443"
                     *           }
                     *         ],
                     *         "fails": 0,
                     *         "inboundId": 3,
                     *         "latencyMs": 180,
                     *         "ok": true,
                     *         "reason": "",
                     *         "serverNames": [
                     *           "old.example.com"
                     *         ],
                     *         "spares": [
                     *           "www.example.com:443"
                     *         ],
                     *         "target": "old.example.com:443"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["RealityWatchStatus"];
                    };
                };
            };
        };
    };
    post_panel_api_realityWatch_switch_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Inbound ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "target": "www.example.com:443"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "auto": true,
                     *         "checkedAt": 1793000000,
                     *         "events": [
                     *           {
                     *             "at": 1793000000,
                     *             "from": "old.example.com:443",
                     *             "reason": "TLS handshake failed: EOF",
                     *             "to": "www.example.com:443"
                     *           }
                     *         ],
                     *         "fails": 0,
                     *         "inboundId": 3,
                     *         "latencyMs": 180,
                     *         "ok": true,
                     *         "reason": "",
                     *         "serverNames": [
                     *           "old.example.com"
                     *         ],
                     *         "spares": [
                     *           "www.example.com:443"
                     *         ],
                     *         "target": "old.example.com:443"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["RealityWatchStatus"];
                    };
                };
            };
        };
    };
    post_panel_api_realityWatch_test: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "target": "www.example.com:443"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "alpn": "h2",
                     *         "certChainBytes": 3427,
                     *         "certChainValid": true,
                     *         "certIssuer": "Google Trust Services",
                     *         "certSubject": "cloudflare.com",
                     *         "certValid": true,
                     *         "curveID": "X25519",
                     *         "feasible": true,
                     *         "h2": true,
                     *         "host": "www.cloudflare.com",
                     *         "ip": "104.16.124.96",
                     *         "latencyMs": 180,
                     *         "notAfter": "2026-08-01T00:00:00Z",
                     *         "port": 443,
                     *         "privateTarget": false,
                     *         "reason": "",
                     *         "serverNames": [
                     *           ""
                     *         ],
                     *         "target": "www.cloudflare.com:443",
                     *         "tls13": true,
                     *         "tlsVersion": "1.3",
                     *         "x25519": true
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["RealityScanResult"];
                    };
                };
            };
        };
    };
    post_panel_api_backuptotgbot: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_mcp: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The MCP server is disabled, or the request carried no credentials. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No event stream is offered. The Allow header lists POST. */
            405: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    post_panel_api_mcp: {
        parameters: {
            query?: {
                /** @description Comma-separated tool groups to expose: inbounds, clients, server, panel. Omit for all. call_api and get_openapi_spec are always included. */
                toolsets?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "jsonrpc": "2.0",
                 *       "id": 1,
                 *       "method": "tools/list"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description JSON-RPC 2.0 response to the request. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Notification accepted. No body. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The MCP server is disabled, or the request carried no credentials. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    post_panel_api_setting_all: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_defaultSettings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_factoryDefaults: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_update: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_validateRegex: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "regex": "(?m)^general-purpose$"
                 *     }
                 */
                "application/json": Record<string, never>;
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "msg": ""
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_updateUser: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "oldUsername": "admin",
                 *       "oldPassword": "admin",
                 *       "newUsername": "newadmin",
                 *       "newPassword": "newpass"
                 *     }
                 */
                "application/json": {
                    /** @description Current admin username. */
                    oldUsername: string;
                    /** @description Current admin password. */
                    oldPassword: string;
                    /** @description Desired new username. */
                    newUsername: string;
                    /** @description Desired new password. */
                    newPassword: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_restartPanel: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "nextPort": 2053,
                     *         "nextTls": false,
                     *         "port": 2053,
                     *         "tls": false
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["PanelRestart"];
                    };
                };
            };
        };
    };
    post_panel_api_setting_testSmtp: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "stage": "send",
                     *       "msg": "Test email sent successfully"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_testTgBot: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "msg": "Test message sent to Telegram"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_tgBotCapabilities: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "groupPrivacy": false,
                     *         "inlineEnabled": true,
                     *         "running": true,
                     *         "username": "xui_bot"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["TgBotCapabilities"];
                    };
                };
            };
        };
    };
    post_panel_api_setting_testDiscord: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "msg": "Test notification sent successfully"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_testWechat: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_setting_getDefaultJsonConfig: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_setting_apiTokens: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "id": 1,
                     *           "name": "central-panel-a",
                     *           "enabled": true,
                     *           "createdAt": 1736000000,
                     *           "scope": "node-admin",
                     *           "expiresAt": 0
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_apiTokens_create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "central-panel-a",
                 *       "scope": "node-admin",
                 *       "expiresAt": 1798761600000
                 *     }
                 */
                "application/json": {
                    /** @description Human-readable label, e.g. "central-panel-a". */
                    name: string;
                    /**
                     * @description admin (default), monitor, node-sync, or node-admin. node-admin inherits node-sync and may also start a panel update and accept routing rules from a master.
                     * @enum {string}
                     */
                    scope?: "admin" | "monitor" | "node-sync" | "node-admin";
                    /** @description Future Unix milliseconds, or 0 for no expiry. */
                    expiresAt?: number;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "createdAt": 1736000000,
                     *         "enabled": true,
                     *         "expiresAt": 0,
                     *         "id": 2,
                     *         "name": "central-panel-a",
                     *         "scope": "admin",
                     *         "token": "new-token-string"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["ApiTokenView"];
                    };
                };
            };
            /** @description Error response */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": false,
                     *       "msg": "a token with that name already exists"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                    };
                };
            };
        };
    };
    post_panel_api_setting_apiTokens_delete_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Token row ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "expectedScope": "node-sync"
                 *     }
                 */
                "application/json": {
                    /** @description Stored scope expected by the operator. */
                    expectedScope: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_setting_apiTokens_setEnabled_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Token row ID. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "enabled": false,
                 *       "expectedScope": "node-sync"
                 *     }
                 */
                "application/json": {
                    /** @description New enabled state. */
                    enabled: boolean;
                    /** @description Stored scope expected by the operator. */
                    expectedScope: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "xraySetting": "{...raw xray config...}",
                     *         "inboundTags": "[\"in-443-tcp\"]",
                     *         "clientReverseTags": "[]",
                     *         "outboundTestUrl": "https://www.google.com/generate_204"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_xray_getDefaultJsonConfig: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_xray_getOutboundsTraffic: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_xray_getXrayResult: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_update: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Full Xray JSON config template. */
                    xraySetting: string;
                    /** @description URL used for outbound reachability tests. Defaults to https://www.google.com/generate_204. */
                    outboundTestUrl?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_warp_action: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description data — return Warp stats. del — delete Warp data. config — return current config. reg — register (sends keys). regMasque — register a separate device enrolled for MASQUE and return its warp key pair, addresses and endpoint. changeIp — rotate the endpoint. license — set a Warp+ key. interval — set automatic rotation in hours. */
                action: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Required when action=reg. */
                    privateKey?: string;
                    /** @description Required when action=reg. */
                    publicKey?: string;
                    /** @description Required when action=license. */
                    license?: string;
                    /** @description Non-negative hours between automatic rotations. Required when action=interval; 0 disables rotation. */
                    interval?: number;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_nord_action: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description countries — list available countries. servers — list servers in a country (sends countryId). reg — get NordVPN credentials (sends token). setKey — store NordVPN API key (sends key). data — return current NordVPN connection data. del — delete NordVPN data. */
                action: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Required when action=servers. */
                    countryId?: string;
                    /** @description Required when action=reg. */
                    token?: string;
                    /** @description Required when action=setKey. */
                    key?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_pia_action: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description countries — list available countries from the signed PIA server list. servers — list regions and WireGuard servers in a country (sends countryCode). reg — sign in with a PIA username and password (sends username, password, optional autoRenew default false); only when autoRenew=true and NODE_TOKEN_ENCRYPTION is enabled is the password stored encrypted so expiring 24h tokens renew automatically. data — return the signed-in account hint, autoRenew, and encryptionEnabled, renewing an expiring token first when enabled. disableRenewal — erase the stored PIA password while keeping the current token. del — delete stored PIA credentials. addKey — register a WireGuard key with the selected server (sends hostname) and return fields to build the outbound; a token rejected by PIA is renewed and retried once when autoRenew is enabled. */
                action: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Required when action=reg. */
                    username?: string;
                    /** @description Required when action=reg. */
                    password?: string;
                    /** @description Optional when action=reg (default false): store the PIA password encrypted with NODE_TOKEN_ENCRYPTION so expiring 24h tokens renew automatically. */
                    autoRenew?: boolean;
                    /** @description Required when action=servers. */
                    countryCode?: string;
                    /** @description Required when action=addKey. */
                    hostname?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_openvpnPreflight: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Complete UTF-8 .ovpn profile, up to 128 KiB. */
                    profile: string;
                    /** @description Separate OpenVPN username, up to 255 bytes. */
                    username?: string;
                    /** @description Separate OpenVPN password, up to 255 bytes. */
                    password?: string;
                    /** @description Optional server certificate common name for raw-IP profiles without verify-x509-name or IP SAN. */
                    serverName?: string;
                    /**
                     * @deprecated
                     * @description Deprecated. Compatibility hints are enabled automatically.
                     * @default
                     * @enum {string}
                     */
                    profileMode?: "" | "expressvpn-manual";
                    /** @description Stored outbound state, ignored by preflight. */
                    disabled?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "entries": [
                     *           {
                     *             "capability": "",
                     *             "code": "",
                     *             "directive": "",
                     *             "line": 0
                     *           }
                     *         ],
                     *         "inspected": false,
                     *         "terminal": null,
                     *         "truncated": false,
                     *         "validated": false
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["OpenVPNPreflightReport"];
                    };
                };
            };
        };
    };
    post_panel_api_xray_reconnectOpenVPN: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Existing managed outbound tag. */
                    tag: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_xray_openvpnStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_resetOutboundsTraffic: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Outbound tag to reset (e.g. "proxy", "direct"). */
                    tag: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_parseOutboundLink: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description The share link to parse (required). */
                    link: string;
                    /**
                     * @description Also accept socks5://, socks5h:// and http:// proxy URLs, as the outbound form’s import does. Client external links and subscriptions never take them. Default false.
                     * @default false
                     */
                    includeProxy?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "protocol": "trojan",
                     *         "tag": "edge",
                     *         "settings": {
                     *           "address": "example.com",
                     *           "port": 443,
                     *           "password": "secret"
                     *         },
                     *         "streamSettings": {
                     *           "network": "tcp",
                     *           "security": "tls",
                     *           "tcpSettings": {
                     *             "header": {
                     *               "type": "none"
                     *             }
                     *           },
                     *           "tlsSettings": {
                     *             "serverName": "example.com",
                     *             "alpn": [],
                     *             "fingerprint": "",
                     *             "echConfigList": "",
                     *             "verifyPeerCertByName": "",
                     *             "pinnedPeerCertSha256": ""
                     *           }
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: {
                            [key: string]: unknown;
                        };
                    };
                };
            };
        };
    };
    post_panel_api_xray_testOutbound: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description JSON-encoded single outbound to test (required). */
                    outbound: string;
                    /** @description JSON array of all outbounds — used to resolve dialerProxy chains. */
                    allOutbounds?: string;
                    /** @description "tcp" for a fast dial-only probe (parallel-safe), "real" for a real-delay probe whose delay is the full request time including tunnel establishment. Default/empty uses a full HTTP probe reporting the warm per-request round-trip. Both HTTP variants run through a temp xray instance. */
                    mode?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_testOutbounds: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description JSON array of outbound configs to test (required). */
                    outbounds: string;
                    /** @description JSON array of all outbounds — used to resolve dialerProxy chains. */
                    allOutbounds?: string;
                    /** @description "tcp" for fast dial-only probes (UDP-transport outbounds are still probed over HTTP), "real" for real-delay probes whose delay is the full request time including tunnel establishment. Default/empty routes an HTTP request through each outbound and reports the warm per-request round-trip. */
                    mode?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_balancerStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Comma-separated balancer tags to query (e.g. "b1,b2"). */
                    tags: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_balancerOverride: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Balancer tag (required). */
                    tag: string;
                    /** @description Outbound tag to force; it must exist in the running config. Empty clears the override and returns control to the strategy. */
                    target?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_xray_masterRouting: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "hash": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
                     *           "masterGuid": "6f0c2f0e-8a52-4b0e-9d5e-3f1c2a7b9e10",
                     *           "rules": "[{\"type\":\"field\",\"domain\":[\"geosite:category-ads-all\"],\"outboundTag\":\"blocked\"}]",
                     *           "updatedAt": 1700000000000
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["MasterRouting"][];
                    };
                };
            };
        };
    };
    post_panel_api_xray_masterRouting: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "masterGuid": "6f0c2f0e-8a52-4b0e-9d5e-3f1c2a7b9e10",
                 *       "rules": [
                 *         {
                 *           "type": "field",
                 *           "domain": [
                 *             "geosite:category-ads-all"
                 *           ],
                 *           "outboundTag": "blocked"
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description panelGuid of the master that owns these rules. */
                    masterGuid: string;
                    /** @description Xray routing rules without inboundTag. At most 200 rules and 256 KiB. */
                    rules: Record<string, never>[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "hash": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08"
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["MasterRoutingAck"];
                    };
                };
            };
        };
    };
    post_panel_api_xray_masterRouting_remove: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description panelGuid of the master whose rules are removed. */
                    masterGuid: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_routeTest: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Target domain. Either domain or ip is required. */
                    domain: string;
                    /** @description Target IP. Either domain or ip is required. */
                    ip?: string;
                    /** @description Target port (optional). */
                    port?: number;
                    /** @description "tcp" (default) or "udp". */
                    network?: string;
                    /** @description Simulate arrival on this inbound (optional). */
                    inboundTag?: string;
                    /** @description Sniffed protocol such as http, tls, bittorrent (optional). */
                    protocol?: string;
                    /** @description User attribution for user-based rules (optional). */
                    email?: string;
                } | {
                    /** @description Target domain. Either domain or ip is required. */
                    domain?: string;
                    /** @description Target IP. Either domain or ip is required. */
                    ip: string;
                    /** @description Target port (optional). */
                    port?: number;
                    /** @description "tcp" (default) or "udp". */
                    network?: string;
                    /** @description Simulate arrival on this inbound (optional). */
                    inboundTag?: string;
                    /** @description Sniffed protocol such as http, tls, bittorrent (optional). */
                    protocol?: string;
                    /** @description User attribution for user-based rules (optional). */
                    email?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_xray_geodata_files: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_xray_geodata_categories: {
        parameters: {
            query: {
                /** @description Database file name inside the asset folder, e.g. geosite.dat (required). */
                file: string;
                /** @description Case-insensitive substring filter on the category code. */
                q?: string;
                /** @description Rows to skip. Defaults to 0. */
                offset?: number;
                /** @description Rows to return, capped at 500. Omit it to return every category — the index is small and the panel filters it client-side. */
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_xray_geodata_entries: {
        parameters: {
            query: {
                /** @description Database file name inside the asset folder (required). */
                file: string;
                /** @description Category code, case-insensitive, e.g. google (required). */
                code: string;
                /** @description Case-insensitive substring filter on the rule value. */
                q?: string;
                /** @description Rows to skip. Defaults to 0. */
                offset?: number;
                /** @description Rows to return, capped at 500. Defaults to the cap. */
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_geodata_validate: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Comma-separated routing tokens, e.g. "geosite:google,geosite:blabla". Max 500 per request. */
                    tokens: string;
                    /** @description "ip" to parse the tokens as IP rules (geoip:, ext-ip:, leading !). Anything else parses them as domain rules (geosite:, ext-site:). */
                    kind?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_xray_outbound_subs: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_outbound_subs: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Optional display label. */
                    remark?: string;
                    /** @description Subscription URL (required). Must be a public http(s) address; private/internal targets are blocked unless allowPrivate is true. */
                    url: string;
                    /** @description Prefix for generated outbound tags. Defaults to the lowest free "sub<N>-" prefix. */
                    tagPrefix?: string;
                    /**
                     * @description Custom User-Agent sent when fetching this subscription. Defaults to "3x-ui-outbound-sub/1.0".
                     * @default 3x-ui-outbound-sub/1.0
                     */
                    userAgent?: string;
                    /**
                     * @description Seconds between auto-refreshes. Default 600.
                     * @default 600
                     */
                    updateInterval?: number;
                    /**
                     * @description Whether the subscription is active. Default true.
                     * @default true
                     */
                    enabled?: boolean;
                    /**
                     * @description Allow the URL to point at a private/internal/loopback address. Default false.
                     * @default false
                     */
                    allowPrivate?: boolean;
                    /**
                     * @description Skip TLS certificate verification when fetching the subscription's URL. Default false.
                     * @default false
                     */
                    allowInsecure?: boolean;
                    /**
                     * @description Place this subscription's outbounds before the manual template outbounds. Default false.
                     * @default false
                     */
                    prepend?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_outbound_subs_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Subscription id. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Optional display label. */
                    remark?: string;
                    /** @description Subscription URL (required). Must be a public http(s) address; private/internal targets are blocked unless allowPrivate is true. */
                    url: string;
                    /** @description Prefix for generated outbound tags. Defaults to the lowest free "sub<N>-" prefix. */
                    tagPrefix?: string;
                    /**
                     * @description Custom User-Agent sent when fetching this subscription. Defaults to "3x-ui-outbound-sub/1.0".
                     * @default 3x-ui-outbound-sub/1.0
                     */
                    userAgent?: string;
                    /**
                     * @description Seconds between auto-refreshes. Default 600.
                     * @default 600
                     */
                    updateInterval?: number;
                    /**
                     * @description Whether the subscription is active. Default true.
                     * @default true
                     */
                    enabled?: boolean;
                    /**
                     * @description Allow the URL to point at a private/internal/loopback address. Default false.
                     * @default false
                     */
                    allowPrivate?: boolean;
                    /**
                     * @description Skip TLS certificate verification when fetching the subscription's URL. Default false.
                     * @default false
                     */
                    allowInsecure?: boolean;
                    /**
                     * @description Place this subscription's outbounds before the manual template outbounds. Default false.
                     * @default false
                     */
                    prepend?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    delete_panel_api_xray_outbound_subs_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Subscription id. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_outbound_subs_id_del: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Subscription id. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_outbound_subs_id_refresh: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Subscription id. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_outbound_subs_id_move: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Subscription id. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description "up" to raise priority, anything else to lower it. */
                    dir?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    post_panel_api_xray_outbound_subs_parse: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Subscription URL to preview (required). */
                    url: string;
                    /** @description Custom User-Agent sent while fetching the preview. */
                    userAgent?: string;
                    /** @description Allow a private/internal/loopback URL. Default false. */
                    allowPrivate?: boolean;
                    /** @description Skip TLS certificate verification. Default false. */
                    allowInsecure?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    get_panel_api_sub_balancers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": [
                     *         {
                     *           "createdAt": 1710000000000,
                     *           "enabled": true,
                     *           "id": 1,
                     *           "inboundIds": [
                     *             1,
                     *             3
                     *           ],
                     *           "memberWeights": {},
                     *           "observatory": {
                     *             "destination": "https://www.gstatic.com/generate_204",
                     *             "interval": "2m",
                     *             "sampling": 3
                     *           },
                     *           "problems": [
                     *             {
                     *               "code": "unknown_inbound",
                     *               "detail": "amneziawg",
                     *               "inboundIds": [
                     *                 7,
                     *                 9
                     *               ]
                     *             }
                     *           ],
                     *           "remark": "auto-fastest",
                     *           "sortOrder": 1,
                     *           "strategy": "random",
                     *           "updatedAt": 1710000000000
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["SubBalancerWithProblems"][];
                    };
                };
            };
        };
    };
    post_panel_api_sub_balancers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Display label, used as the config remarks (required). */
                    remark: string;
                    /**
                     * @description Balancer strategy: "leastLoad", "leastPing", "roundRobin" or "random". Default "random".
                     * @default random
                     */
                    strategy?: string;
                    /** @description Repeated form keys selecting the member inbounds (required, at least one). */
                    inboundIds: number[];
                    /** @description leastLoad only: JSON object mapping inbound id to a static weight > 0, e.g. {"3":0.2}. Lower weight = picked more often; absent ids weigh 1. Rejected for other strategies; entries for unselected inbounds are dropped. */
                    memberWeights?: Record<string, never>;
                    /** @description leastPing/leastLoad only: JSON object overriding the panel-wide probe for this balancer, e.g. {"destination":"https://www.google.com/generate_204","interval":"1m","sampling":3}. Omitted or empty members keep the panel value; rejected for other strategies. */
                    observatory?: Record<string, never>;
                    /**
                     * @description 1-based position in the subscription list. Default 1.
                     * @default 1
                     */
                    sortOrder?: number;
                    /** @description Whether the balancer is emitted. Default true on create; unchanged when omitted on update. */
                    enabled?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "createdAt": 1710000000000,
                     *         "enabled": true,
                     *         "id": 1,
                     *         "inboundIds": [
                     *           1,
                     *           3
                     *         ],
                     *         "memberWeights": {},
                     *         "observatory": {
                     *           "destination": "https://www.gstatic.com/generate_204",
                     *           "interval": "2m",
                     *           "sampling": 3
                     *         },
                     *         "remark": "auto-fastest",
                     *         "sortOrder": 1,
                     *         "strategy": "random",
                     *         "updatedAt": 1710000000000
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["SubBalancer"];
                    };
                };
            };
        };
    };
    post_panel_api_sub_balancers_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Balancer id. */
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": {
                    /** @description Display label, used as the config remarks (required). */
                    remark: string;
                    /**
                     * @description Balancer strategy: "leastLoad", "leastPing", "roundRobin" or "random". Default "random".
                     * @default random
                     */
                    strategy?: string;
                    /** @description Repeated form keys selecting the member inbounds (required, at least one). */
                    inboundIds: number[];
                    /** @description leastLoad only: JSON object mapping inbound id to a static weight > 0, e.g. {"3":0.2}. Lower weight = picked more often; absent ids weigh 1. Rejected for other strategies; entries for unselected inbounds are dropped. */
                    memberWeights?: Record<string, never>;
                    /** @description leastPing/leastLoad only: JSON object overriding the panel-wide probe for this balancer, e.g. {"destination":"https://www.google.com/generate_204","interval":"1m","sampling":3}. Omitted or empty members keep the panel value; rejected for other strategies. */
                    observatory?: Record<string, never>;
                    /**
                     * @description 1-based position in the subscription list. Default 1.
                     * @default 1
                     */
                    sortOrder?: number;
                    /** @description Whether the balancer is emitted. Default true on create; unchanged when omitted on update. */
                    enabled?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "createdAt": 1710000000000,
                     *         "enabled": true,
                     *         "id": 1,
                     *         "inboundIds": [
                     *           1,
                     *           3
                     *         ],
                     *         "memberWeights": {},
                     *         "observatory": {
                     *           "destination": "https://www.gstatic.com/generate_204",
                     *           "interval": "2m",
                     *           "sampling": 3
                     *         },
                     *         "remark": "auto-fastest",
                     *         "sortOrder": 1,
                     *         "strategy": "random",
                     *         "updatedAt": 1710000000000
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["SubBalancer"];
                    };
                };
            };
        };
    };
    delete_panel_api_sub_balancers_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Balancer id. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "createdAt": 1710000000000,
                     *         "enabled": true,
                     *         "id": 1,
                     *         "inboundIds": [
                     *           1,
                     *           3
                     *         ],
                     *         "memberWeights": {},
                     *         "observatory": {
                     *           "destination": "https://www.gstatic.com/generate_204",
                     *           "interval": "2m",
                     *           "sampling": 3
                     *         },
                     *         "remark": "auto-fastest",
                     *         "sortOrder": 1,
                     *         "strategy": "random",
                     *         "updatedAt": 1710000000000
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["SubBalancer"];
                    };
                };
            };
        };
    };
    post_panel_api_sub_balancers_id_del: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Balancer id. */
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "obj": {
                     *         "createdAt": 1710000000000,
                     *         "enabled": true,
                     *         "id": 1,
                     *         "inboundIds": [
                     *           1,
                     *           3
                     *         ],
                     *         "memberWeights": {},
                     *         "observatory": {
                     *           "destination": "https://www.gstatic.com/generate_204",
                     *           "interval": "2m",
                     *           "sampling": 3
                     *         },
                     *         "remark": "auto-fastest",
                     *         "sortOrder": 1,
                     *         "strategy": "random",
                     *         "updatedAt": 1710000000000
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: components["schemas"]["SubBalancer"];
                    };
                };
            };
        };
    };
    get_subPath_subid: {
        parameters: {
            query?: {
                /** @description Set to "info" to get the subscription status view-model as JSON instead of the links. */
                format?: string;
            };
            header?: never;
            path: {
                /** @description Client subscription ID. */
                subid: string;
                subPath: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    head_subPath_subid: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client subscription ID. */
                subid: string;
                subPath: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Subscription is available. Headers match GET; no response body. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No enabled client matches the subscription ID. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Subscription generation failed. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    get_subPath_subid_hwid_status: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client subscription ID. */
                subid: string;
                subPath: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Device-slot counters for the subscription. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "active": true,
                     *       "full": false,
                     *       "limit": 2,
                     *       "registered": 1,
                     *       "remaining": 1
                     *     }
                     */
                    "application/json": components["schemas"]["HwidSlotStatus"];
                };
            };
            /** @description No enabled client matches the subscription ID. Empty body. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Database lookup failed. Empty body. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    head_subPath_subid_hwid_status: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client subscription ID. */
                subid: string;
                subPath: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Headers match GET; no response body. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No enabled client matches the subscription ID. Empty body. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Database lookup failed. Empty body. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    get_jsonPath_subid: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client subscription ID. */
                subid: string;
                jsonPath: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    head_jsonPath_subid: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client subscription ID. */
                subid: string;
                jsonPath: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Subscription is available. Headers match GET; no response body. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No enabled client matches the subscription ID. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Subscription generation failed. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    get_clashPath_subid: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client subscription ID. */
                subid: string;
                clashPath: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        msg?: string;
                        obj?: unknown;
                    };
                };
            };
        };
    };
    head_clashPath_subid: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Client subscription ID. */
                subid: string;
                clashPath: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Subscription is available. Headers match GET; no response body. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No enabled client matches the subscription ID. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Subscription generation failed. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    get_ws: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Switching Protocols. WebSocket messages use WebSocketEnvelope. */
            101: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No authenticated panel session cookie. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}
