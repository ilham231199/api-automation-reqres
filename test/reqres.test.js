const axios = require("axios");
const { expect } = require("chai");

const BASE_URL = "https://reqres.in/api";

describe("API Automation Test – ReqRes", function () {
  this.timeout(10000);

  // GET
  it("GET List Users should return 200", async () => {
    const response = await axios.get(`${BASE_URL}/users?page=2`);
    expect(response.status).to.equal(200);
    expect(response.data.data).to.be.an("array");
  });

  // POST
  it("POST Create User should return 201", async () => {
    const body = { name: "morpheus", job: "leader" };
    const response = await axios.post(`${BASE_URL}/users`, body);
    expect(response.status).to.equal(201);
    expect(response.data).to.have.property("id");
  });

  // PATCH
  it("PATCH Update User should return 200", async () => {
    const body = { job: "zion resident" };
    const response = await axios.patch(`${BASE_URL}/users/2`, body);
    expect(response.status).to.equal(200);
    expect(response.data.job).to.equal("zion resident");
  });

  // DELETE
  it("DELETE User should return 204", async () => {
    const response = await axios.delete(`${BASE_URL}/users/2`, {
      validateStatus: () => true,
    });
    expect(response.status).to.equal(204);
  });
});
