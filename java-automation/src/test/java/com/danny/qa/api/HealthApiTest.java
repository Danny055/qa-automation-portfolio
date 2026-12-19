package com.danny.qa.api;

import org.testng.annotations.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

public class HealthApiTest {

    @Test
    public void healthEndpointReturnsHealthyStatus() {

        given()
            .baseUri("http://127.0.0.1:3000")
        .when()
            .get("/api/health")
        .then()
            .statusCode(200)
            .body("status", equalTo("ok"));
    }
}