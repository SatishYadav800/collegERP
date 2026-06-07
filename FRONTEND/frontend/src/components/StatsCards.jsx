// components/StatsCards.jsx
const StatsCards = () => {
  return (
    <div className="row">
      {[
        "Fee Awaiting",
        "Monthly Collection",
        "Expenses",
        "Profits",
      ].map((item, i) => (
        <div className="col-md-3" key={i}>
          <div className="card p-3 shadow-sm">
            <h6>{item}</h6>
            <h4>₹ 50,000</h4>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;