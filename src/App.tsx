import { useState } from "react";
import {
  convertViemChainToRelayChain,
  createClient,
  RelayChain,
  Execute,
} from "@relayprotocol/relay-sdk";
import { mainnet, base, arbitrum } from "viem/chains";

// Define chains configuration
const chains: RelayChain[] = [base, arbitrum, mainnet].map((chain) =>
  convertViemChainToRelayChain(chain)
);

// Create Relay client
const client = createClient({
  baseApiUrl: "https://api.relay.link",
  source: "relay-demo",
  chains,
});

function App() {
  const [quote, setQuote] = useState<Execute | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getQuote = async () => {
    setLoading(true);
    setError(null);
    setQuote(null);

    try {
      // Example token addresses
      const currency = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"; // USDC on Ethereum
      const toCurrency = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"; // USDC on Base

      const result = await client.actions.getQuote({
        chainId: 1,
        user: "0x0000000000000000000000000000000000000000",
        toChainId: 8453,
        amount: "1000000",
        currency: currency,
        toCurrency: toCurrency,
        recipient: "0x0000000000000000000000000000000000000000",
        tradeType: "EXACT_INPUT",
        options: {
          overridePriceImpact: true,
        },
      });

      setQuote(result);
    } catch (err: unknown) {
      const error = err as Error;
      setError(error.message || "Failed to get quote");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        padding: "2rem",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h1>Relay SDK Demo</h1>
      <p style={{ color: "#666" }}>
        Configured chains: Ethereum, Base, Arbitrum
      </p>

      <div
        style={{
          marginBottom: "2rem",
          padding: "1rem",
          background: "#f5f5f5",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Quote Parameters</h3>
        <ul style={{ margin: 0 }}>
          <li>From: Ethereum (chainId: 1)</li>
          <li>To: Base (chainId: 8453)</li>
          <li>Amount: 1,000,000 (1 USDC)</li>
          <li>Trade Type: EXACT_INPUT</li>
          <li>Currency: USDC (0xA0b8...eB48)</li>
          <li>To Currency: USDC on Base (0x8335...2913)</li>
        </ul>
      </div>

      <button
        onClick={getQuote}
        disabled={loading}
        style={{
          padding: "0.75rem 1.5rem",
          fontSize: "1rem",
          cursor: loading ? "not-allowed" : "pointer",
          background: "#0066ff",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        {loading ? "Getting Quote..." : "Get Quote"}
      </button>

      {error && (
        <div
          style={{
            marginTop: "1rem",
            padding: "1rem",
            background: "#fee",
            borderRadius: "4px",
            color: "#c00",
          }}
        >
          {error}
        </div>
      )}

      {quote && (
        <div style={{ marginTop: "2rem" }}>
          <h2>Quote Result</h2>

          <div style={{ marginBottom: "1.5rem" }}>
            <h3>Summary</h3>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <tbody>
                <tr>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    Input
                  </td>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {quote.details?.currencyIn?.amountFormatted}{" "}
                    {quote.details?.currencyIn?.currency?.symbol} ($
                    {quote.details?.currencyIn?.amountUsd})
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    Output
                  </td>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {quote.details?.currencyOut?.amountFormatted}{" "}
                    {quote.details?.currencyOut?.currency?.symbol} ($
                    {quote.details?.currencyOut?.amountUsd})
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    Rate
                  </td>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {quote.details?.rate}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    Time Estimate
                  </td>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {quote.details?.timeEstimate}s
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    Total Impact
                  </td>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {quote.details?.totalImpact?.percent}% ($
                    {quote.details?.totalImpact?.usd})
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <h3>Fees</h3>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <tbody>
                <tr>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    Gas
                  </td>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    ${quote.fees?.gas?.amountUsd}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    Relayer
                  </td>
                  <td
                    style={{
                      padding: "0.5rem",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    ${quote.fees?.relayer?.amountUsd}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <h3>Steps ({quote.steps?.length || 0})</h3>
            <ol>
              {quote.steps?.map((step, i) => (
                <li key={i} style={{ marginBottom: "0.5rem" }}>
                  <strong>{step.action}</strong>: {step.description}
                </li>
              ))}
            </ol>
          </div>

          <details>
            <summary style={{ cursor: "pointer", marginBottom: "0.5rem" }}>
              Full Response (JSON)
            </summary>
            <pre
              style={{
                background: "#f5f5f5",
                padding: "1rem",
                overflow: "auto",
                fontSize: "0.8rem",
              }}
            >
              {JSON.stringify(quote, null, 2)}
            </pre>
          </details>
        </div>
      )}
    </div>
  );
}

// Extend window type for ethereum
declare global {
  interface Window {
    ethereum?: {
      request: (args: {
        method: string;
        params?: unknown[];
      }) => Promise<string[]>;
    };
  }
}

export default App;
