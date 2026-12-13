
const request = require("supertest");
const jwt = require("jsonwebtoken");

process.env.JWT_SECRET = "careertrack-test-secret";

jest.mock("../models/Application", () => ({
    find: jest.fn(),
    create: jest.fn(),
    findOneAndUpdate: jest.fn(),
    findOneAndDelete: jest.fn()
}));

const Application = require("../models/Application");
const app = require("../app");

describe("CareerTrack API Tests", () => {

    // Test 1: Check API home route
    test("GET / should return API running message", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe(
            "CareerTrack API is running successfully!"
        );
    });

    // Test 2: Check invalid route
    test("GET invalid route should return 404", async () => {
        const response = await request(app).get("/invalid-route");

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Route not found");
    });

    // Test 3: Login validation
    test("Login without credentials should return 400", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({});

        expect(response.statusCode).toBe(400);
    });

    // Test 4: Register validation
    test("Register without details should return 400", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({});

        expect(response.statusCode).toBe(400);
    });

    // Test 5: Check authentication
    test("GET applications without token should return 401", async () => {
        const response = await request(app)
            .get("/api/applications");

        expect(response.statusCode).toBe(401);
    });

    // Test 6: Application validation
    test("Adding application without details should return 400", async () => {
        const token = jwt.sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .post("/api/applications")
            .set("Authorization", `Bearer ${token}`)
            .send({});

        expect(response.statusCode).toBe(400);
    });
    test("Adding application with invalid status should return 400", async () => {
    const token = jwt.sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
    );

    const response = await request(app)
        .post("/api/applications")
        .set("Authorization", `Bearer ${token}`)
        .send({
            company: "Google",
            role: "Software Developer Intern",
            appliedDate: "2026-12-13",
            status: "InvalidStatus"
        });

    expect(response.statusCode).toBe(400);
});
test("GET applications with valid token should return 200", async () => {
    Application.find.mockReturnValue({
        sort: jest.fn().mockResolvedValue([])
    });

    const token = jwt.sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
    );

    const response = await request(app)
        .get("/api/applications")
        .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual([]);
});
test("Adding application with valid details should return 201", async () => {
    const token = jwt.sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
    );

    Application.create.mockResolvedValue({
        _id: "507f1f77bcf86cd799439012",
        company: "Google",
        role: "Software Developer Intern",
        appliedDate: "2026-12-13",
        status: "Applied"
    });

    const response = await request(app)
        .post("/api/applications")
        .set("Authorization", `Bearer ${token}`)
        .send({
            company: "Google",
            role: "Software Developer Intern",
            appliedDate: "2026-12-13",
            status: "Applied"
        });

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe(
        "Application added successfully"
    );
});
test("Updating application with valid details should return 200", async () => {
    const token = jwt.sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
    );

    Application.findOneAndUpdate.mockResolvedValue({
        _id: "507f1f77bcf86cd799439012",
        company: "Google",
        role: "Software Developer",
        status: "Interview"
    });

    const response = await request(app)
        .put("/api/applications/507f1f77bcf86cd799439012")
        .set("Authorization", `Bearer ${token}`)
        .send({
            status: "Interview"
        });

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe(
        "Application updated successfully"
    );
});
test("Deleting application should return 200", async () => {
    const token = jwt.sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
    );

    Application.findOneAndDelete.mockResolvedValue({
        _id: "507f1f77bcf86cd799439012",
        company: "Google"
    });

    const response = await request(app)
        .delete("/api/applications/507f1f77bcf86cd799439012")
        .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe(
        "Application deleted successfully"
    );
});
test("Updating application with invalid ID should return 400", async () => {
    const token = jwt.sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
    );

    const response = await request(app)
        .put("/api/applications/invalid-id")
        .set("Authorization", `Bearer ${token}`)
        .send({
            status: "Interview"
        });

    expect(response.statusCode).toBe(400);
});
test("Deleting application with invalid ID should return 400", async () => {
    const token = jwt.sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
    );

    const response = await request(app)
        .delete("/api/applications/invalid-id")
        .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(400);
});
test("Updating application with invalid status should return 400", async () => {
    const token = jwt.sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
    );

    const response = await request(app)
        .put("/api/applications/507f1f77bcf86cd799439012")
        .set("Authorization", `Bearer ${token}`)
        .send({
            status: "InvalidStatus"
        });

    expect(response.statusCode).toBe(400);
});
test("GET applications with invalid token should return 401", async () => {
    const response = await request(app)
        .get("/api/applications")
        .set("Authorization", "Bearer invalid-token");

    expect(response.statusCode).toBe(401);
});
test("GET applications with malformed token should return 401", async () => {
    const response = await request(app)
        .get("/api/applications")
        .set("Authorization", "Bearer abc.def.ghi");

    expect(response.statusCode).toBe(401);
});
test("Deleting non-existing application should return 404", async () => {
    const token = jwt.sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
    );

    Application.findOneAndDelete.mockResolvedValue(null);

    const response = await request(app)
        .delete("/api/applications/507f1f77bcf86cd799439012")
        .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Application not found");
});
test("Updating non-existing application should return 404", async () => {
    const token = jwt.sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
    );

    Application.findOneAndUpdate.mockResolvedValue(null);

    const response = await request(app)
        .put("/api/applications/507f1f77bcf86cd799439012")
        .set("Authorization", `Bearer ${token}`)
        .send({
            status: "Interview"
        });

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Application not found");
});
});
