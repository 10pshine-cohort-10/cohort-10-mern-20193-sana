import dns from "node:dns";
import { expect } from "chai";
import { configureDns } from "../src/config/dns.ts";

describe("DNS configuration", (): void => {
  it("keeps configured resolvers when no override is provided", (): void => {
    const original = dns.getServers();
    configureDns(undefined);
    configureDns("");
    expect(dns.getServers()).to.deep.equal(original);
  });

  it("sets and validates explicit resolver addresses", (): void => {
    const original = dns.getServers();
    try {
      configureDns("8.8.8.8, 1.1.1.1");
      expect(dns.getServers()).to.deep.equal(["8.8.8.8", "1.1.1.1"]);
      expect(() => configureDns("8.8.8.8,")).to.throw();
      expect(() => configureDns("invalid")).to.throw();
    } finally {
      dns.setServers(original);
    }
  });
});
