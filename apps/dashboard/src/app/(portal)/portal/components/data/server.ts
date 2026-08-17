
const servers = [
  {
    name: "Production Server",
    id: "srv-prod-01",
    cpu: "4 vCPU",
    ram: "8 GB RAM",
    disk: "80 GB NVMe",
    usage: 32,
    status: "Online",
  },
  {
    name: "API Server",
    id: "srv-api-01",
    cpu: "2 vCPU",
    ram: "4 GB RAM",
    disk: "40 GB NVMe",
    usage: 26,
    status: "Online",
  },
  {
    name: "Staging Server",
    id: "srv-staging-01",
    cpu: "2 vCPU",
    ram: "4 GB RAM",
    disk: "40 GB NVMe",
    usage: 14,
    status: "Stopped",
  },
];

export default servers;