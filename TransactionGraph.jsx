
import { useEffect, useRef } from "react";
import cytoscape from "cytoscape";

function TransactionGraph({ onWalletSelect }) {
  const graphRef = useRef(null);
  const onWalletSelectRef = useRef(onWalletSelect);

  useEffect(() => {
    onWalletSelectRef.current = onWalletSelect;
  }, [onWalletSelect]);

  useEffect(() => {
    const cy = cytoscape({
      container: graphRef.current,

      elements: [
        {
          data: { id: "wallet1", label: "0x742d...8f44e" },
          position: { x: 500, y: 420 },
          classes: "suspicious"
        },
        {
          data: { id: "wallet2", label: "0x91ab...32cd" },
          position: { x: 230, y: 200 }
        },
        {
          data: { id: "wallet3", label: "0x45cd...78ef" },
          position: { x: 230, y: 470 }
        },
        {
          data: { id: "wallet4", label: "0x88ef...12ab" },
          position: { x: 230, y: 740 },
          classes: "suspicious"
        },
        {
          data: { id: "wallet5", label: "0x22ab...90cd" },
          position: { x: 770, y: 200 }
        },
        {
          data: { id: "wallet6", label: "0x77cd...56ef" },
          position: { x: 770, y: 470 }
        },

        {
          data: {
            id: "tx1",
            source: "wallet1",
            target: "wallet2",
            label: "2.5 ETH"
          }
        },
        {
          data: {
            id: "tx2",
            source: "wallet2",
            target: "wallet3",
            label: "1.8 ETH"
          }
        },
        {
          data: {
            id: "tx3",
            source: "wallet3",
            target: "wallet4",
            label: "1.2 ETH"
          }
        },
        {
          data: {
            id: "tx4",
            source: "wallet1",
            target: "wallet5",
            label: "0.5 ETH"
          }
        },
        {
          data: {
            id: "tx5",
            source: "wallet5",
            target: "wallet6",
            label: "0.3 ETH"
          }
        }
      ],

      style: [
        {
          selector: "node",
          style: {
            "background-color": "#14b8a6",
            "border-color": "#0f766e",
            "border-width": 3,
            width: 58,
            height: 58,
            label: "data(label)",
            color: "#f8fafc",
            "font-size": "13px",
            "font-weight": "bold",
            "text-valign": "bottom",
            "text-halign": "center",
            "text-margin-y": 14,
            "text-background-color": "#0f172a",
            "text-background-opacity": 1,
            "text-background-padding": "4px",
            "text-wrap": "none"
          }
        },
        {
          selector: "node.suspicious",
          style: {
            "background-color": "#ef4444",
            "border-color": "#991b1b",
            "border-width": 4
          }
        },
        {
          selector: "node:selected",
          style: {
            "border-color": "#facc15",
            "border-width": 6
          }
        },
        {
          selector: "edge",
          style: {
            width: 3,
            "line-color": "#64748b",
            "target-arrow-color": "#94a3b8",
            "target-arrow-shape": "triangle",
            "target-arrow-size": 12,
            "curve-style": "bezier",
            label: "data(label)",
            "font-size": "12px",
            "font-weight": "bold",
            color: "#facc15",
            "text-background-color": "#172033",
            "text-background-opacity": 1,
            "text-background-padding": "5px",
            "text-margin-y": -10
          }
        },
        {
          selector: "edge:selected",
          style: {
            "line-color": "#facc15",
            "target-arrow-color": "#facc15",
            width: 4
          }
        }
      ],

      layout: {
        name: "preset",
        fit: false
      },

      userZoomingEnabled: true,
      userPanningEnabled: true,
      boxSelectionEnabled: false
    });

    cy.fit(cy.elements(), 140);
    cy.center();

    // Handle wallet node clicks
    cy.on("tap", "node", (event) => {
      const node = event.target;

      if (onWalletSelectRef.current) {
        onWalletSelectRef.current({
          id: node.id(),
          address: node.data("label"),
          status: node.hasClass("suspicious")
            ? "Suspicious"
            : "Normal"
        });
      }
    });

    return () => {
      cy.destroy();
    };
  }, []);

  return (
    <div>
      <div
        ref={graphRef}
        style={{
          width: "100%",
          height: "650px",
          background: "#0f172a",
          borderRadius: "12px",
          border: "1px solid #263449"
        }}
      />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "18px",
          color: "#cbd5e1",
          fontSize: "14px"
        }}
      >
        <span>
          <span style={{ color: "#14b8a6" }}>●</span> Normal Wallet
        </span>

        <span>
          <span style={{ color: "#ef4444" }}>●</span> Suspicious Wallet
        </span>

        <span>
          <span style={{ color: "#facc15" }}>━</span> Transaction Amount
        </span>

        <span>→ Transaction Direction</span>
      </div>

      <p
        style={{
          color: "#94a3b8",
          fontSize: "12px",
          marginTop: "12px"
        }}
      >
        Click any wallet node to view its investigation details.
        Drag nodes to rearrange the graph and scroll to zoom.
      </p>
    </div>
  );
}

export default TransactionGraph;
