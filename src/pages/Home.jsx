import React from 'react';

function Home() {
  return (
    <div style={{marginTop: "30px", width: "70vw"}}>
      <header className="header">
        <h1>Welcome to the Benchmarking Platform</h1>
        <p>Track, compare, and optimize your hardware performance.</p>
      </header>

      <section className="features">
        <div className="feature-item">
          <h2>Run Benchmarks</h2>
          <p>Benchmark your CPU, GPU, and RAM performance and get real-time results.</p>
        </div>

        <div className="feature-item">
          <h2>Upload Results</h2>
          <p>Upload external benchmark results from tools like Geekbench and compare with community data.</p>
        </div>

        <div className="feature-item">
          <h2>Compare with Community</h2>
          <p>Compare your system's performance with the community to find optimization opportunities.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
