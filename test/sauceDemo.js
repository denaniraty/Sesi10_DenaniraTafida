const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");
const chrome = require("selenium-webdriver/chrome");
require("chromedriver");

describe("SauceDemo Web UI Automation", function () {
  this.timeout(30000);
  let driver;

  before(async function () {
    const options = new chrome.Options();
    options.addArguments("--disable-gpu");
    options.addArguments("--no-sandbox");
    options.addArguments("--disable-dev-shm-usage");

    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .build();

    await driver.manage().window().maximize();
  });

  beforeEach(async function () {
    await driver.get("https://www.saucedemo.com/");
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  afterEach(async function () {
    console.log("✅ Test selesai");
  });

  it("should login successfully", async function () {
    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce");
    await driver.findElement(By.id("login-button")).click();

    const inventory = await driver.wait(
      until.elementLocated(By.id("inventory_container")),
      5000
    );
    expect(await inventory.isDisplayed()).to.be.true;
  });

  it("should sort products from A to Z", async function () {
    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce");
    await driver.findElement(By.id("login-button")).click();

    const dropdown = await driver.findElement(By.css(".product_sort_container"));
    await dropdown.click();

    const optionAZ = await driver.findElement(By.css("option[value='az']"));
    await optionAZ.click();

    await driver.sleep(1500);

    const elements = await driver.findElements(By.css(".inventory_item_name"));
    const names = [];

    for (let el of elements) {
      names.push(await el.getText());
    }

    const sortedNames = [...names].sort();
    expect(names).to.deep.equal(sortedNames);
  });
});
