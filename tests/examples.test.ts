import assert from "node:assert/strict";
import test from "node:test";
import { TradeWatchClient } from "../index";

test("the documented examples serialize the API key, symbol and date range", async () => {
    const urls: URL[] = [];
    const client = new TradeWatchClient({
        apiKey: "test-key",
        fetch: async (url, init) => {
            urls.push(new URL(String(url)));
            assert.equal(new Headers(init?.headers).get("api-key"), "test-key");
            return Response.json({ symbol: "SP500", resolution: "86400", items: [] });
        },
    });
    await client.crypto.getQuote({ symbol: "BTCUSD" });
    await client.indices.getHistoricalOhlc({
        symbol: "SP500", resolution: "86400", start: 1797206400, end: 1797552000,
    });
    assert.equal(urls.length, 2);
    assert.equal(urls[0].pathname, "/crypto/quote");
    assert.equal(urls[0].searchParams.get("symbol"), "BTCUSD");
    assert.equal(urls[1].pathname, "/indices/SP500/ohlc");
    assert.deepEqual(Object.fromEntries(urls[1].searchParams), {
        resolution: "86400", start: "1797206400", end: "1797552000",
    });
});
