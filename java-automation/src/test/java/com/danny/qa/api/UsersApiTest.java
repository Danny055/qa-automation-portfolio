package com.danny.qa.api;

import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

public class UsersApiTest {

    private static final String BASE_URL = "http://127.0.0.1:3000";

    @Test
    public void returnsUserWithCorrectInformation() {

        given()
            .baseUri(BASE_URL)
        .when()
            .get("/api/users/1")
        .then()
            .statusCode(200)
            .contentType("application/json")
            .body("id", equalTo(1))
            .body("name", equalTo("Alex Morgan"))
            .body("role", equalTo("QA Engineer"));
    }

    @DataProvider(name = "invalidUserIds")
    public Object[][] invalidUserIds() {
        return new Object[][] {
            {"999"},
            {"0"},
            {"abc"}
        };
    }

    @Test(dataProvider = "invalidUserIds")
    public void returns404ForInvalidUserIds(String userId) {

        given()
            .baseUri(BASE_URL)
        .when()
            .get("/api/users/" + userId)
        .then()
            .statusCode(404)
            .contentType("application/json")
            .body("error", equalTo("User not found"));
    }

    @Test
    public void returns404ForUnknownApiEndpoint() {

        given()
            .baseUri(BASE_URL)
        .when()
            .get("/api/unknown")
        .then()
            .statusCode(404)
            .contentType("application/json")
            .body("error", equalTo("Endpoint not found"));
    }
}