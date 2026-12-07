
import { useState } from "react";
import {
  LayoutDashboard,
  Search,
  Wallet,
  Activity,
  ShieldAlert,
  FileText,
  Settings,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  Network
} from "lucide-react";

import "./App.css";
import transactions from "./transactionData";
import TransactionGraph from "./TransactionGraph";
import ReportGenerator from "./ReportGenerator";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [walletAddress, setWalletAddress] = useState("");
  const [investigation, setInvestigation] = useState(null);
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [error, setError] = useState("");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Wallet Investigation", icon: Search },
    { name: "Transaction Analysis", icon: Activity },
    { name: "Risk Detection", icon: ShieldAlert },
    { name: "Investigation Reports", icon: FileText }
  ];

  const handleInvestigate = () => {
    const address = walletAddress.trim();

    setInvestigation(null);
    setError("");

    if (!address) {
      setError("Please enter a wallet address.");
      return;
    }

    let network = "";

    if (/^0x[a-fA-F0-9]{40}$/.test(address)) {
      network = "Ethereum";
    } else if (
      /^(bc1[a-zA-HJ-NP-Z0-9]{11,71}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})$/.test(address)
    ) {
      network = "Bitcoin";
    } else if (/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(address)) {
      network = "Tron";
    } else {
      setError("Invalid format. Please enter a BTC, ETH or TRX address.");
      return;
    }

    let score;
    let risk;
    let activity;

    if (network === "Ethereum") {
      score = 85;
      risk = "High";
      activity = "Unusual transaction pattern detected";
    } else if (network === "Bitcoin") {
      score = 55;
      risk = "Medium";
      activity = "Unusual transfer activity";
    } else {
      score = 78;
      risk = "High";
      activity = "Multiple outgoing transfers";
    }

    setInvestigation({
      address,
      network,
      score,
      risk,
      activity
    });

    setActivePage("Wallet Investigation");
  };

  const getRiskColor = (risk) => {
    if (risk === "High") return "#fb7185";
    if (risk === "Medium") return "#fbbf24";
    return "#2dd4bf";
  };

  const incomingTransactions = selectedWallet
    ? transactions.filter(
        (tx) => tx.to === selectedWallet.address
      )
    : [];

  const outgoingTransactions = selectedWallet
    ? transactions.filter(
        (tx) => tx.from === selectedWallet.address
      )
    : [];

  const getAmount = (amount) => {
    return parseFloat(amount) || 0;
  };

  const totalReceived = incomingTransactions.reduce(
    (total, tx) => total + getAmount(tx.amount),
    0
  );

  const totalSent = outgoingTransactions.reduce(
    (total, tx) => total + getAmount(tx.amount),
    0
  );

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <div>
            <h2>TRACE-X</h2>
            <span>CRYPTO FORENSICS</span>
          </div>
        </div>

        <div className="menu-heading">MAIN MENU</div>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`menu-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="menu-item">
            <Settings size={19} />
            <span>Settings</span>
          </button>
          <p>TRACE-X v1.0.0</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">TRACE-X / {activePage}</span>
            <h1>{activePage}</h1>
          </div>

          <div className="topbar-right">
            <span className="system-status">
              <span className="status-dot"></span>
              System Operational
            </span>

            <button className="notification-button">
              <Bell size={19} />
            </button>

            <div className="profile">TX</div>
          </div>
        </header>

        {/* DASHBOARD */}

        {activePage === "Dashboard" && (
          <>
            <section className="welcome-section">
              <div>
                <h2>Investigation Overview</h2>
                <p>
                  Monitor suspicious cryptocurrency transactions and
                  investigate wallet activity.
                </p>
              </div>
              <div className="date-label">DEMO ENVIRONMENT</div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Total Wallets</span>
                  <Wallet size={20} />
                </div>
                <h2>1,284</h2>
                <p className="positive">
                  <ArrowUpRight size={15} /> 12.5% this month
                </p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Suspicious Wallets</span>
                  <ShieldAlert size={20} />
                </div>
                <h2>86</h2>
                <p className="negative">
                  <ArrowUpRight size={15} /> 8.2% this month
                </p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Transactions Analyzed</span>
                  <Activity size={20} />
                </div>
                <h2>8,492</h2>
                <p className="positive">
                  <ArrowUpRight size={15} /> 18.4% this month
                </p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>High Risk Alerts</span>
                  <Bell size={20} />
                </div>
                <h2>24</h2>
                <p className="negative">
                  <ArrowDownRight size={15} /> 4.1% this month
                </p>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel investigation-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Quick Wallet Investigation</h3>
                    <p>Search a wallet address to begin investigation</p>
                  </div>
                  <Search size={21} />
                </div>

                <div className="search-box">
                  <input
                    type="text"
                    placeholder="Enter BTC / ETH / TRX wallet address..."
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleInvestigate();
                    }}
                  />
                  <button onClick={handleInvestigate}>
                    Investigate
                  </button>
                </div>

                {error && (
                  <p style={{ color: "#fb7185", marginTop: "12px" }}>
                    {error}
                  </p>
                )}

                <div className="supported-networks">
                  Supported networks:
                  <span>Bitcoin</span>
                  <span>Ethereum</span>
                  <span>Tron</span>
                </div>
              </div>

              <div className="panel risk-panel">
                <h3>Risk Distribution</h3>
                <p>Wallet risk classification</p>

                <div className="risk-row">
                  <span>Low Risk</span>
                  <strong>65%</strong>
                </div>
                <div className="progress">
                  <div className="low-progress"></div>
                </div>

                <div className="risk-row">
                  <span>Medium Risk</span>
                  <strong>25%</strong>
                </div>
                <div className="progress">
                  <div className="medium-progress"></div>
                </div>

                <div className="risk-row">
                  <span>High Risk</span>
                  <strong>10%</strong>
                </div>
                <div className="progress">
                  <div className="high-progress"></div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* WALLET INVESTIGATION */}

        {activePage === "Wallet Investigation" && (
          <>
            <section className="welcome-section">
              <div>
                <h2>Wallet Investigation</h2>
                <p>
                  Enter a wallet address to inspect its sample risk profile.
                </p>
              </div>
              <div className="date-label">DEMO ENVIRONMENT</div>
            </section>

            <section className="panel investigation-panel">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Enter BTC / ETH / TRX wallet address..."
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleInvestigate();
                  }}
                />
                <button onClick={handleInvestigate}>
                  Investigate
                </button>
              </div>

              {error && (
                <p style={{ color: "#fb7185", marginTop: "12px" }}>
                  {error}
                </p>
              )}
            </section>

            {investigation && (
              <section
                className="panel"
                style={{ marginTop: "24px", padding: "25px" }}
              >
                <h3>Wallet Investigation Result</h3>

                <p style={{ marginTop: "15px", overflowWrap: "anywhere" }}>
                  <strong>Wallet Address:</strong> {investigation.address}
                </p>

                <p>
                  <strong>Blockchain Network:</strong>{" "}
                  {investigation.network}
                </p>

                <p>
                  <strong>Detected Activity:</strong>{" "}
                  {investigation.activity}
                </p>

                <div style={{ marginTop: "20px" }}>
                  <strong>Risk Score</strong>

                  <div
                    style={{
                      background: "#263449",
                      height: "12px",
                      borderRadius: "10px",
                      overflow: "hidden",
                      marginTop: "10px"
                    }}
                  >
                    <div
                      style={{
                        width: `${investigation.score}%`,
                        height: "100%",
                        background: getRiskColor(investigation.risk)
                      }}
                    />
                  </div>

                  <h2
                    style={{
                      color: getRiskColor(investigation.risk),
                      marginTop: "12px"
                    }}
                  >
                    {investigation.score}/100 - {investigation.risk} Risk
                  </h2>
                </div>

                <p style={{ color: "#94a3b8", marginTop: "20px" }}>
                  Sample rule-based result. Not a verified blockchain analysis
                  or proof of fraud.
                </p>
              </section>
            )}

            {!investigation && !error && (
              <p style={{ marginTop: "20px", color: "#94a3b8" }}>
                No wallet investigated yet. Enter an address above to begin.
              </p>
            )}
          </>
        )}

        {/* TRANSACTION ANALYSIS */}

        {activePage === "Transaction Analysis" && (
          <>
            <section className="welcome-section">
              <div>
                <h2>Transaction Analysis</h2>
                <p>Explore sample wallet-to-wallet transaction records.</p>
              </div>
              <div className="date-label">DEMO DATA</div>
            </section>

            <section className="panel activity-panel">
              <div className="panel-heading">
                <div>
                  <h3>Transaction History</h3>
                  <p>Sender, receiver and transfer information</p>
                </div>
                <Activity size={21} />
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Transaction ID</th>
                      <th>From Wallet</th>
                      <th>To Wallet</th>
                      <th>Amount</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {transactions.map((tx) => (
                      <tr key={tx.id}>
                        <td>{tx.id}</td>
                        <td>{tx.from}</td>
                        <td>{tx.to}</td>
                        <td>{tx.amount}</td>
                        <td>{tx.date}</td>
                        <td>
                          <span
                            className={
                              tx.status === "Suspicious"
                                ? "risk-high"
                                : tx.status === "Under Review"
                                ? "risk-medium"
                                : "risk-low"
                            }
                          >
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* RISK DETECTION */}

        {activePage === "Risk Detection" && (
          <section className="panel" style={{ padding: "25px" }}>
            <h3>Risk Detection</h3>
            <p>Sample wallet risk classifications.</p>

            <div className="risk-row">
              <span>Low Risk</span>
              <strong>65%</strong>
            </div>
            <div className="progress">
              <div className="low-progress"></div>
            </div>

            <div className="risk-row">
              <span>Medium Risk</span>
              <strong>25%</strong>
            </div>
            <div className="progress">
              <div className="medium-progress"></div>
            </div>

            <div className="risk-row">
              <span>High Risk</span>
              <strong>10%</strong>
            </div>
            <div className="progress">
              <div className="high-progress"></div>
            </div>
          </section>
        )}

        {/* INVESTIGATION REPORTS */}

        {activePage === "Investigation Reports" && (
          <section className="panel" style={{ padding: "25px" }}>
            <h3>Investigation Reports</h3>

            <p style={{ color: "#94a3b8", marginTop: "10px" }}>
              Generate and download a PDF report containing wallet
              investigation details and transaction records.
            </p>

            {investigation ? (
              <div style={{ marginTop: "20px" }}>
                <h4>Report Summary</h4>

                <p style={{ marginTop: "12px", overflowWrap: "anywhere" }}>
                  <strong>Wallet:</strong> {investigation.address}
                </p>

                <p>
                  <strong>Network:</strong> {investigation.network}
                </p>

                <p>
                  <strong>Risk Score:</strong> {investigation.score}/100
                </p>

                <p>
                  <strong>Risk Level:</strong> {investigation.risk}
                </p>

                <p>
                  <strong>Detected Activity:</strong> {investigation.activity}
                </p>

                <div style={{ marginTop: "20px" }}>
                  <ReportGenerator
                    investigation={investigation}
                    transactions={transactions}
                  />
                </div>
              </div>
            ) : (
              <p style={{ color: "#fbbf24", marginTop: "20px" }}>
                Please investigate a wallet first. Then return here
                to generate its report.
              </p>
            )}
          </section>
        )}

        {/* BLOCKCHAIN TRANSACTION GRAPH */}

        <section
          className="panel"
          style={{ marginTop: "24px", padding: "25px" }}
        >
          <div className="panel-heading">
            <div>
              <h3>Blockchain Transaction Graph</h3>
              <p>Visual representation of sample wallet transfers</p>
            </div>
            <Network size={22} />
          </div>

          <TransactionGraph
            onWalletSelect={(wallet) => setSelectedWallet(wallet)}
          />

          {/* SELECTED WALLET DETAILS */}

          <div
            style={{
              marginTop: "25px",
              padding: "22px",
              background: "#111c2e",
              border: "1px solid #334155",
              borderRadius: "12px"
            }}
          >
            <h3 style={{ marginBottom: "18px" }}>
              Selected Wallet Details
            </h3>

            {!selectedWallet ? (
              <p style={{ color: "#94a3b8" }}>
                Click any wallet node in the graph above to view its
                investigation details here.
              </p>
            ) : (
              <>
                <p style={{ overflowWrap: "anywhere" }}>
                  <strong>Wallet Address:</strong>{" "}
                  {selectedWallet.address}
                </p>

                <p style={{ marginTop: "12px" }}>
                  <strong>Wallet ID:</strong> {selectedWallet.id}
                </p>

                <p style={{ marginTop: "12px" }}>
                  <strong>Wallet Status:</strong>{" "}
                  <span
                    style={{
                      color:
                        selectedWallet.status === "Suspicious"
                          ? "#fb7185"
                          : "#2dd4bf",
                      fontWeight: "bold"
                    }}
                  >
                    {selectedWallet.status}
                  </span>
                </p>

                {/* TRANSACTION SUMMARY */}

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                    gap: "15px",
                    marginTop: "22px"
                  }}
                >
                  <div style={summaryCardStyle}>
                    <p style={{ color: "#94a3b8" }}>Incoming Transactions</p>
                    <h2 style={{ marginTop: "8px" }}>
                      {incomingTransactions.length}
                    </h2>
                  </div>

                  <div style={summaryCardStyle}>
                    <p style={{ color: "#94a3b8" }}>Outgoing Transactions</p>
                    <h2 style={{ marginTop: "8px" }}>
                      {outgoingTransactions.length}
                    </h2>
                  </div>

                  <div style={summaryCardStyle}>
                    <p style={{ color: "#94a3b8" }}>Total ETH Received</p>
                    <h2 style={{ color: "#2dd4bf", marginTop: "8px" }}>
                      {totalReceived.toFixed(2)} ETH
                    </h2>
                  </div>

                  <div style={summaryCardStyle}>
                    <p style={{ color: "#94a3b8" }}>Total ETH Sent</p>
                    <h2 style={{ color: "#fb7185", marginTop: "8px" }}>
                      {totalSent.toFixed(2)} ETH
                    </h2>
                  </div>
                </div>

                {/* INCOMING TRANSACTIONS */}

                <div style={{ marginTop: "25px" }}>
                  <h4>Incoming Transactions</h4>

                  {incomingTransactions.length > 0 ? (
                    <div className="table-wrapper">
                      <table>
                        <thead>
                          <tr>
                            <th>Transaction ID</th>
                            <th>From Wallet</th>
                            <th>Amount</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {incomingTransactions.map((tx) => (
                            <tr key={tx.id}>
                              <td>{tx.id}</td>
                              <td>{tx.from}</td>
                              <td>{tx.amount}</td>
                              <td>{tx.status}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p style={{ color: "#94a3b8", marginTop: "10px" }}>
                      No incoming transactions found.
                    </p>
                  )}
                </div>

                {/* OUTGOING TRANSACTIONS */}

                <div style={{ marginTop: "25px" }}>
                  <h4>Outgoing Transactions</h4>

                  {outgoingTransactions.length > 0 ? (
                    <div className="table-wrapper">
                      <table>
                        <thead>
                          <tr>
                            <th>Transaction ID</th>
                            <th>To Wallet</th>
                            <th>Amount</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {outgoingTransactions.map((tx) => (
                            <tr key={tx.id}>
                              <td>{tx.id}</td>
                              <td>{tx.to}</td>
                              <td>{tx.amount}</td>
                              <td>{tx.status}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p style={{ color: "#94a3b8", marginTop: "10px" }}>
                      No outgoing transactions found.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </section>

        <footer>
          TRACE-X © 2026 | Blockchain Fraud Investigation Platform
          <span>Sample demonstration data only</span>
        </footer>
      </main>
    </div>
  );
}

const summaryCardStyle = {
  background: "#1e293b",
  padding: "16px",
  borderRadius: "8px"
};

export default App;
