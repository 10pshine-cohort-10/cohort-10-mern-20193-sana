import dns from "node:dns";

export function configureDns(servers: string | undefined): void {
  if (servers === undefined || servers.trim() === "") {
    return;
  }

  const addresses = servers.split(",").map((address) => address.trim());
  if (addresses.some((address) => address === "")) {
    throw new Error("DNS_SERVERS must contain comma-separated DNS server addresses");
  }
  dns.setServers(addresses);
}
