// #region agent log
export function debugLog(message: string, data?: any, hypothesisId = "A") {
    if (typeof fetch === "undefined") return
    fetch("http://127.0.0.1:7940/ingest/b6d61649-884e-4afe-876a-c700bcacc76d", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Debug-Session-Id": "402c65",
        },
        body: JSON.stringify({
            sessionId: "402c65",
            runId: "presence",
            hypothesisId,
            location: "motion-s",
            message,
            data,
            timestamp: Date.now(),
        }),
    }).catch(() => {})
}
// #endregion
