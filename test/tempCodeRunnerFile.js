const axios = require("axios");
const { expect } = require("chai");

const BASE_URL = "https://reqres.in/api";
const API_KEY = "reqres-free-v1";

describe("API Automation Test – ReqRes", function () {
  this.timeout(10000);

  // GET
  it("GET List Users should return status 200", async () => {
    const response = await axios.get(`${BASE_URL}/users?page=2`);
    expect(response.status).to.equal(200);
    expect(response.data.data).to.be.an("array");
  });

  // POST
  it("POST Create User should return 201", async () => {
    const body = { name: "morpheus", job: "leader" };
    const response = await axios.post(`${BASE_URL}/users`, body, {
      headers: { "x-api-key": API_KEY, "Content-Type": "application/json" },
    });
    expect(response.status).to.equal(201);
    expect(response.data).to.have.property("id");
  });

  // PATCH
  it("PATCH Update User should return 200", async () => {
    const body = { name: "morpheus", job: "zion resident" };
    const response = await axios.patch(`${BASE_URL}/users/2`, body, {
      headers: { "x-api-key": API_KEY, "Content-Type": "application/json" },
    });
    expect(response.status).to.equal(200);
    expect(response.data.job).to.equal("zion resident");
  });

  // DELETE
  it("DELETE User should return 204", async () => {
    const response = await axios.delete(`${BASE_URL}/users/2`, {
      headers: { "x-api-key": API_KEY },
      validateStatus: () => true,
    });
    expect(response.status).to.equal(204);
  });
});
