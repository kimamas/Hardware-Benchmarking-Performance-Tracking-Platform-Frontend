import React, { useState, useEffect } from "react";
import BenchmarkAPI from "../apis/BenchmarkAPI";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import TokenManager from "../apis/TokenManager";
import { toast } from "react-toastify";
import SystemConfigurationAPI from "../apis/SystemConfigurationAPI";
const Benchmark = () => {
  const [file, setFile] = useState(null);
  const [benchmarkData, setBenchmarkData] = useState(null);
  const [userBenchmarks, setUserBenchmarks] = useState([]);
  const [allBenchmarks, setAllBenchmarks] = useState([]);
  const [expandedBenchmark, setExpandedBenchmark] = useState(null);
  const [viewUserBenchmarks, setViewUserBenchmarks] = useState(true);
  const [configuration, setConfiguration] = useState(null);
  const [sortOrder, setSortOrder] = useState('recent');
  
  useEffect(() => {
    const claims = TokenManager.getClaims();
    if (claims?.userId) {
      fetchUserBenchmarks(claims.userId);
      fetchConfiguration(claims.userId);
    }
    fetchAllBenchmarks();
  }, [file]);
  
  const handleBenchmarkSubmission = () => {
    if (!configuration) {
      setIsConfigModalOpen(true);
    } else {
    }
  };
  
  const fetchConfiguration  = async (id) =>{
    try {
      const configurationResponse = await SystemConfigurationAPI.getConfiguration(id);
      setConfiguration(configurationResponse);
    } catch (error) {
      console.error("Error fetching configuration:", error);
    }
    };

  const fetchUserBenchmarks = async (id) => {
    try {
        const benchmarks = await BenchmarkAPI.getBenchmark(id);
        setUserBenchmarks(benchmarks);
    } catch (error) {
      toast("Failed to load user benchmark history.");
    }
  };
  
  const fetchAllBenchmarks = async () => {
    try {
        const benchmarks = await BenchmarkAPI.getBenchmarks();
        setAllBenchmarks(benchmarks);
    } catch (error) {
      toast("Failed to load user benchmark history.");
    }
  };

  const handleUpload = async () => {
    if (!file || !benchmarkData) {
      alert("Please select a valid JSON file first.");
      return;
    }
    
    try {
      const response = BenchmarkAPI.saveBenchmark(benchmarkData);
      setBenchmarkData(response);
      setFile(null);
    const claims = TokenManager.getClaims();
    if (claims?.userId) {
      await fetchUserBenchmarks(claims.userId);
    }
    fetchAllBenchmarks();
      toast("Benchmark data uploaded successfully!");
    } catch (error) {
      toast("Failed to upload benchmark data.");
    }
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);

          const claims = TokenManager.getClaims();

          const userId = claims?.userId ?? null;        
    
          const transformedData = {
            userId: userId,
            creationDate: data.created, 
            hardwareBenchmarks: [
              {
                type: "CPU",
                hardwareId: configuration?.cpuId ?? null,
                metrics: {
                  singleCoreTest: data.CPU.singleCoreTest,
                  multiCoreTest: data.CPU.multiCoreTest
                }
              },
              {
                type: "GPU",
                hardwareId: configuration?.gpuId ?? null,
                metrics: {
                  gamingTest: data.GPU.gamingTest,
                  shaderTest: data.GPU.shaderTest,
                  memoryTest: data.GPU.memoryTest
                }
              },
              {
                type: "RAM",
                hardwareId: configuration?.ramId ?? null,
                metrics: {
                  memorySpeedTest: data.RAM.memorySpeedTest
                }
              }
            ]
          };
          setBenchmarkData(transformedData);
        } catch (error) {
          alert("Invalid JSON file.");
        }
      };
      reader.readAsText(selectedFile);
      setFile(selectedFile);
    }
  };

  const toggleAdvancedStats = (benchmarkId) => {
    setExpandedBenchmark(expandedBenchmark === benchmarkId ? null : benchmarkId);
  };

  const benchmarksToDisplay = viewUserBenchmarks ? allBenchmarks : userBenchmarks;
  const metricNameMapping = {
    singleCoreTest: "Single Core Test",
    multiCoreTest: "Multi-Core Test",
    gamingTest: "Gaming Test",
    shaderTest: "Shader Teset",
    memoryTest: "Memory Test",
    memorySpeedTest: "Memory-Speed Test",
    cpuModel: "Model",
    gpuModel: "Model",
    ramModel: "Model"
  };
  const getColorByScore = (score) => {
    if (score >= 80) {
      return "#4caf50";
    } else if (score >= 60) {
      return "#ffeb3b";
    }else if (score >= 20) {
      return "#FFA500";
    } else {
      return "#f44336";
    }
  };

  const sortBenchmarks = (benchmarks, sortOrder) => {
    switch (sortOrder) {
      case 'score-up':
        return benchmarks.sort((a, b) => a.overallScore - b.overallScore);
      case 'score-down':
        return benchmarks.sort((a, b) => b.overallScore - a.overallScore);
      case 'date-up':
        return benchmarks.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
      case 'date-down':
        return benchmarks.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      default:
        return benchmarks;
    }
  };
  
  const filteredAndSortedBenchmarks = sortBenchmarks(benchmarksToDisplay, sortOrder);
  return (
    <div style={{width:"70vw", height: "90vh"}}>
      <h1>Benchmarking</h1>
      <div>
        <h2>Upload Benchmark File</h2>
        <input
          type="file"
          accept=".json"
          onChange={handleFileChange}
          style={{ margin: "10px 10px" }}
        />
        <button
          onClick={handleUpload}
          style={{
            padding: "10px 20px",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            cursor: "pointer",
            marginBottom: "30px"
          }}
        >
          Upload File
        </button>
      </div>

<button onClick={handleBenchmarkSubmission} style={{backgroundColor:"green"}}>Submit Benchmark</button>


      {TokenManager.getClaims()?.userId && (
        <div>
          <button
            onClick={() => setViewUserBenchmarks(true)}
            style={{
              padding: "10px",
              margin: "10px",
              backgroundColor: viewUserBenchmarks ? "blue" : "gray",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            All Benchmarks
          </button>
          <button
            onClick={() => setViewUserBenchmarks(false)}
            style={{
              padding: "10px",
              margin: "10px",
              backgroundColor: !viewUserBenchmarks ? "blue" : "gray",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Your Benchmarks
          </button>
        </div>
      )}
      <div style={{ textAlign: "right", margin: "10px" }}>
  <label style={{ marginRight: "10px" }}>Sort By: </label>
  <select
    onChange={(e) => setSortOrder(e.target.value)}
    value={sortOrder}
    style={{
      padding: "10px",
      margin: "10px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      cursor: "pointer",
    }}
  >
    <option value="recent">Most Recent</option>
    <option value="score-up">Score Up</option>
    <option value="score-down">Score Down</option>
    <option value="date-up">Date Up</option>
    <option value="date-down">Date Down</option>
  </select>
</div>
      <div style={{ margin: "auto", width: "50%" ,padding: "10px"}}>
      <h1>{viewUserBenchmarks ? "All Benchmark History" : "Your Benchmark History"}</h1>

      {filteredAndSortedBenchmarks.length > 0 ? (
        <ul>
          {filteredAndSortedBenchmarks.map((benchmark) => (
            <li
              key={benchmark.id}
              style={{
                listStyleType: "none",
                marginBottom: "20px",
                padding: "20px",
                border: "1px solid #ccc",
                borderRadius: "5px",
                background: "#f9f9f9",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                <div style={{ width: "100px", height: "100px" }}>
                  <CircularProgressbar
                    value={benchmark.overallScore}
                    maxValue={100}
                    text={`${benchmark.overallScore.toFixed(1)}%`}
                    styles={buildStyles({
                      textColor: "#333",
                      pathColor: getColorByScore(benchmark.overallScore),
                      trailColor: "#ddd",
                    })}
                  />
                </div>

                <div>
                  <h3>Benchmark #{benchmark.id}</h3>
                  <p>
                    <strong>Date:</strong> {new Date(benchmark.timestamp).toLocaleDateString()}
                  </p>
                  <div>
                  <p>
                    <strong>Description: </strong>
                  {benchmark.description.split(' ').map((word, index) => {
      if (index > 0 && index % 15 === 0) {
        return (
          <>
            <br />
            {word}
          </>
        );
      }
      return word + ' ';
    })}
                  </p>
                  </div>
                  <button
                    onClick={() => toggleAdvancedStats(benchmark.id)}
                    style={{
                      padding: "10px",
                      backgroundColor: "#007bff",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      marginTop: "10px",
                    }}
                  >
                    {expandedBenchmark === benchmark.id ? "Hide Advanced Stats" : "Show Advanced Stats"}
                  </button>
                </div>
              </div>

              {expandedBenchmark === benchmark.id && (
                <div style={{ marginTop: "20px", paddingLeft: "120px" }}>
                  <h4>Advanced Stats:</h4>
                  {benchmark.hardwareResults.map((result) => (
                    <div
                      key={result.id}
                      style={{
                        marginBottom: "10px",
                        padding: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "5px",
                        background: "#fff",
                      }}
                    >
                      <h5>{result.type} Stats:</h5>
                      {Object.keys(result)
  .filter((key) => !["id", "type"].includes(key))
  .map((metric) => {
    const transformedMetric = metricNameMapping[metric] || metric;
    return (
      <div key={metric} style={{ marginBottom: "20px" }}>
        <p>
          <strong>{transformedMetric}:</strong> {result[metric]}
        </p>
      </div>
    );
  })}
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No benchmarks found. Upload your first benchmark to see the history.</p>
      )}
    </div>
  </div>
  );
};

export default Benchmark;
