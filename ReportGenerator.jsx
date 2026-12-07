
import jsPDF from "jspdf";

function ReportGenerator({ investigation, transactions }) {
  const generateReport = () => {
    if (!investigation) {
      alert("Please investigate a wallet before generating a report.");
      return;
    }

    const pdf = new jsPDF();

    pdf.setFillColor(10, 20, 38);
    pdf.rect(0, 0, 210, 35, "F");

    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(22);
    pdf.text("TRACE-X", 15, 17);

    pdf.setFontSize(10);
    pdf.text("CRYPTOCURRENCY FRAUD INVESTIGATION REPORT", 15, 26);

    pdf.setTextColor(30, 41, 59);
    pdf.setFontSize(16);
    pdf.text("Investigation Summary", 15, 50);

    pdf.setFontSize(11);
    pdf.text(`Wallet Address: ${investigation.address}`, 15, 63);
    pdf.text(`Blockchain Network: ${investigation.network}`, 15, 73);
    pdf.text(`Risk Score: ${investigation.score}/100`, 15, 83);
    pdf.text(`Risk Level: ${investigation.risk}`, 15, 93);
    pdf.text(`Detected Activity: ${investigation.activity}`, 15, 103);

    pdf.setFontSize(15);
    pdf.text("Transaction Records", 15, 123);

    let y = 135;

    pdf.setFontSize(9);
    pdf.text("ID", 15, y);
    pdf.text("From", 40, y);
    pdf.text("To", 85, y);
    pdf.text("Amount", 130, y);
    pdf.text("Status", 165, y);

    y += 8;

    transactions.forEach((tx) => {
      if (y > 270) {
        pdf.addPage();
        y = 20;
      }

      pdf.text(tx.id, 15, y);
      pdf.text(tx.from, 40, y);
      pdf.text(tx.to, 85, y);
      pdf.text(tx.amount, 130, y);
      pdf.text(tx.status, 165, y);

      y += 9;
    });

    pdf.setFontSize(9);
    pdf.setTextColor(100, 116, 139);

    pdf.text(
      "DEMO REPORT - Contains simulated transaction data and sample risk rules.",
      15,
      285
    );

    pdf.save("TRACE-X-Investigation-Report.pdf");
  };

  return (
    <button onClick={generateReport}>
      Download Investigation Report
    </button>
  );
}

export default ReportGenerator;
