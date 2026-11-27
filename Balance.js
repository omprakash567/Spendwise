import React from "react";
function Balance({ balance }) {
  return (
    <div className="balance-card">
      <h3>Available Balance</h3>
      <h1>₹ {balance.toFixed(2)}</h1>
    </div>
  );
}

export default Balance;