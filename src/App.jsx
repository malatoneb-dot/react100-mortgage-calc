import { useState } from "react";
import "./App.css";

function App() {
  const [balance, setBalance] = useState("");
  const [rate, setRate] = useState("");
  const [term, setTerm] = useState("30");
  const [output, setOutput] = useState("");
  const [schedule, setSchedule] = useState([]);

  const calculate = (balance, rate, term) => {
    const P = parseFloat(balance);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseInt(term) * 12;

if (isNaN(P) || isNaN(r) || isNaN(n)) {
  setOutput("");
  return;
}

    // Monthly payment
    const M =
      (P * (r * Math.pow(1 + r, n))) /
      (Math.pow(1 + r, n) - 1);

    setOutput(`$${M.toFixed(2)} is your payment`);

    // Amortization schedule
    let currentBalance = P;
    let newSchedule = [];

    for (let month = 1; month <= n; month++) {
      const interest = currentBalance * r;
      const principal = M - interest;
      currentBalance -= principal;

      newSchedule.push({
        month,
        interest: interest.toFixed(2),
        principal: principal.toFixed(2),
        balance: currentBalance > 0 ? currentBalance.toFixed(2) : "0.00",
      });
    }

    setSchedule(newSchedule);
  };

  return (
    <>
      <h1>Mortgage Calculator</h1>

      <label>
        Loan Balance:
        <input
          data-testid="balance"
          type="number"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
        />
      </label>

      <label>
        Interest Rate (%):
        <input
          data-testid="rate"
          type="number"
          step="0.01"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />
      </label>

      <label>
        Loan Term (years):
        <select
          data-testid="term"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        >
          <option value="15">15</option>
          <option value="30">30</option>
        </select>
      </label>

      <button
        type="button"
        data-testid="submit"
        onClick={() => calculate(balance, rate, term)}
      >
        Calculate
      </button>

      <div id="output" data-testid="output">
        {output}
      </div>

      {/* BONUS TABLE */}
      {schedule.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Month</th>
              <th>Interest</th>
              <th>Principal</th>
              <th>Remaining Balance</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((row) => (
              <tr key={row.month}>
                <td>{row.month}</td>
                <td>${row.interest}</td>
                <td>${row.principal}</td>
                <td>${row.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export default App;