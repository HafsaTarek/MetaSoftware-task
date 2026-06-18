const LoadingSpinner = () => {
  return (
    <div className="card">
      <div
        className="placeholder-glow"
        style={{ height: "200px" }}
      >
        <span className="placeholder col-12 h-100"></span>
      </div>

      <div className="card-body">
        <span className="placeholder col-8"></span>
        <span className="placeholder col-6"></span>
      </div>
    </div>
  );
};

export default LoadingSpinner;