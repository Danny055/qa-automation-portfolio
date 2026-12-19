package com.danny.qa.ui;

import com.danny.qa.base.BaseTest;
import org.testng.Assert;
import org.testng.annotations.Test;

public class LoginTest extends BaseTest {

    @Test
    public void successfulLoginDisplaysWelcomeMessage() {

        LoginPage loginPage = new LoginPage(driver);

        loginPage.signIn("qa@example.com", "CorrectHorse1!");

        Assert.assertEquals(
            loginPage.getStatusMessage(),
            "Welcome back"
        );
    }

    @Test
    public void invalidLoginDisplaysErrorMessage() {

        LoginPage loginPage = new LoginPage(driver);

        loginPage.signIn("wrong@example.com", "not-the-password");

        Assert.assertEquals(
            loginPage.getStatusMessage(),
            "Invalid email or password"
        );
    }
}