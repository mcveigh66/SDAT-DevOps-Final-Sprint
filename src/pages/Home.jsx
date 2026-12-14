
function Home() {
  return (
    <div>
      <h1 className="page-title">Welcome to Airport Central</h1>

      <p className="page-description">
        View flight information for our airports.
      </p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Arrivals</h3>
          <p>12</p>
        </div>

        <div className="dashboard-card">
          <h3>Departures</h3>
          <p>18</p>
        </div>

        <div className="dashboard-card">
          <h3>Airports</h3>
          <p>3</p>
        </div>
      </div>

      <h2>Airport Information</h2>

      <p>
        Welcome to Airport Central. Use the navigation menu
        to view arriving and departing flights or manage
        airport information.
      </p>
    </div>
  );
}

export default Home;
