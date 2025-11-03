import axios from "axios";
import TokenManager from "./TokenManager";

const BENCHMARK_BASE_URL = "http://localhost:8080/benchmark";

const apiClientBenchmark = axios.create({
    baseURL: BENCHMARK_BASE_URL,
});

apiClientBenchmark.interceptors.request.use(
    (config) => {
        const token = TokenManager.getAccessToken();
        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

const BenchmarkAPI = {
    getBenchmarks: () => axios.get(`${BENCHMARK_BASE_URL}/all`)
        .then(response => response.data),
    getBenchmark: (id) => apiClientBenchmark.get (`user/${id}`)
        .then(response => response.data),
    saveBenchmark: (benchmark) => apiClientBenchmark.post("save", benchmark)
        .then(response => response.data),
    updateBenchmark: (id, benchmark) => apiClientBenchmark.put(`/${id}`, benchmark)
        .then(response => response.data),
    deleteBenchmark: (id) => apiClientBenchmark.delete(`/${id}`)
        .then(response => response.data)
};

export default BenchmarkAPI;