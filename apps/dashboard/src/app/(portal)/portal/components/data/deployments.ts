
const deployments = [
  {
    name: "api-service",
    server: "Production",
    status: "Success",
    time: "4m ago",
  },
  {
    name: "frontend",
    server: "Production",
    status: "Success",
    time: "31m ago",
  },
  {
    name: "worker",
    server: "API Server",
    status: "Success",
    time: "1h ago",
  },
  {
    name: "cron-worker",
    server: "Production",
    status: "Failed",
    time: "2h ago",
  },
];

export default deployments;