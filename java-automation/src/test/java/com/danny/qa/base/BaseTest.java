package com.danny.qa.base;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.testng.ITestResult;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class BaseTest {

    protected WebDriver driver;

    @BeforeMethod
    public void setUp() {
        ChromeOptions options = new ChromeOptions();

        if (System.getenv("CI") != null) {
            options.addArguments("--headless=new");
            options.addArguments("--no-sandbox");
            options.addArguments("--disable-dev-shm-usage");
        }

        driver = new ChromeDriver(options);
        driver.manage().window().maximize();
        driver.get("http://127.0.0.1:3000");
    }

    @AfterMethod
    public void tearDown(ITestResult result) throws IOException {

        if (driver != null) {

            if (result.getStatus() == ITestResult.FAILURE) {

                File screenshot = ((TakesScreenshot) driver)
                        .getScreenshotAs(OutputType.FILE);

                Path screenshotDirectory = Path.of("screenshots");

                Files.createDirectories(screenshotDirectory);

                Path destination = screenshotDirectory.resolve(
                        result.getName() + ".png"
                );

                Files.copy(screenshot.toPath(), destination);

                System.out.println("Failure screenshot saved: " + destination);
            }

            driver.quit();
        }
    }
}