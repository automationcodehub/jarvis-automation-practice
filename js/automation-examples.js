const join=lines=>lines.join('\n');
const base='http://localhost:8000/';
const echo={route:'basics',trigger:'basic-echo',target:'basic-result',expected:'Jarvis'};
const delayed={route:'waits',trigger:'wait-start',target:'wait-delayed',expected:'Delayed element ready'};
const contexts={echo,delayed};

function seleniumJava(s,wait) {
  return join([
    'import org.junit.jupiter.api.Test;',
    'import static org.junit.jupiter.api.Assertions.assertEquals;',
    'import org.openqa.selenium.By;',
    'import org.openqa.selenium.WebDriver;',
    'import org.openqa.selenium.chrome.ChromeDriver;',
    ...(wait?['import java.time.Duration;','import org.openqa.selenium.support.ui.ExpectedConditions;','import org.openqa.selenium.support.ui.WebDriverWait;']:[]),
    '', 'class JarvisTest {','    @Test void verifyFeedback() {','        WebDriver driver = new ChromeDriver();','        try {',
    '            driver.get("'+base+'#'+s.route+'");',
    ...(!wait?['            driver.findElement(By.id("basic-text")).sendKeys("Jarvis");']:[]),
    '            driver.findElement(By.id("'+s.trigger+'")).click();',
    ...(wait?['            var result = new WebDriverWait(driver, Duration.ofSeconds(5))',
      '                .until(ExpectedConditions.visibilityOfElementLocated(By.id("'+s.target+'")));']:
      ['            var result = driver.findElement(By.id("'+s.target+'"));']),
    '            assertEquals("'+s.expected+'", result.getText());',
    '        } finally {','            driver.quit();','        }','    }','}'
  ]);
}
function seleniumPython(s,wait) {
  return join([
    'from selenium import webdriver','from selenium.webdriver.common.by import By',
    ...(wait?['from selenium.webdriver.support.ui import WebDriverWait','from selenium.webdriver.support import expected_conditions as EC']:[]),
    '', 'def test_feedback():','    driver = webdriver.Chrome()','    try:',
    '        driver.get("'+base+'#'+s.route+'")',
    ...(!wait?['        driver.find_element(By.ID, "basic-text").send_keys("Jarvis")']:[]),
    '        driver.find_element(By.ID, "'+s.trigger+'").click()',
    ...(wait?['        result = WebDriverWait(driver, 5).until(',
      '            EC.visibility_of_element_located((By.ID, "'+s.target+'"))','        )']:
      ['        result = driver.find_element(By.ID, "'+s.target+'")']),
    '        assert result.text == "'+s.expected+'"','    finally:','        driver.quit()'
  ]);
}
const seleniumEcho={
  csharp:()=>join([
    'using NUnit.Framework;', 'using OpenQA.Selenium;', 'using OpenQA.Selenium.Chrome;',
    '', 'public class JarvisTests {','    [Test] public void EchoesText() {',
    '        using var driver = new ChromeDriver();',
    '        driver.Navigate().GoToUrl("'+base+'#basics");',
    '        driver.FindElement(By.Id("basic-text")).SendKeys("Jarvis");',
    '        driver.FindElement(By.Id("basic-echo")).Click();',
    '        Assert.That(driver.FindElement(By.Id("basic-result")).Text, Is.EqualTo("Jarvis"));','    }','}'
  ]),
  javascript:()=>join([
    'const { Builder, By } = require("selenium-webdriver");',
    'const assert = require("node:assert/strict");',
    '', 'it("echoes text", async function () {','  this.timeout(30000);',
    '  const driver = await new Builder().forBrowser("chrome").build();',
    '  try {','    await driver.get("'+base+'#basics");',
    '    await driver.findElement(By.id("basic-text")).sendKeys("Jarvis");',
    '    await driver.findElement(By.id("basic-echo")).click();',
    '    assert.equal(await driver.findElement(By.id("basic-result")).getText(), "Jarvis");',
    '  } finally {','    await driver.quit();','  }','});'
  ]),
  ruby:()=>join([
    'require "selenium-webdriver"','', 'RSpec.describe "Jarvis" do','  it "echoes text" do',
    '    driver = Selenium::WebDriver.for :chrome','    begin',
    '      driver.navigate.to "'+base+'#basics"',
    '      driver.find_element(id: "basic-text").send_keys("Jarvis")',
    '      driver.find_element(id: "basic-echo").click',
    '      expect(driver.find_element(id: "basic-result").text).to eq("Jarvis")',
    '    ensure','      driver.quit','    end','  end','end'
  ]),
  kotlin:()=>join([
    'import org.junit.jupiter.api.Assertions.assertEquals','import org.junit.jupiter.api.Test',
    'import org.openqa.selenium.By','import org.openqa.selenium.chrome.ChromeDriver',
    '', 'class JarvisTest {','    @Test fun echoesText() {','        val driver = ChromeDriver()',
    '        try {','            driver.get("'+base+'#basics")',
    '            driver.findElement(By.id("basic-text")).sendKeys("Jarvis")',
    '            driver.findElement(By.id("basic-echo")).click()',
    '            assertEquals("Jarvis", driver.findElement(By.id("basic-result")).text)',
    '        } finally {','            driver.quit()','        }','    }','}'
  ])
};
function playwrightNode(s,wait,isTS){
  return join([
    'import { test, expect } from "@playwright/test";',
    '', 'test("verifies feedback", async ({ page }) => {',
    '  const expected'+(isTS?': string':'')+' = "'+s.expected+'";',
    '  await page.goto("'+base+'#'+s.route+'");',
    ...(!wait?['  await page.getByTestId("basic-text").fill("Jarvis");']:[]),
    '  await page.getByTestId("'+s.trigger+'").click();',
    '  await expect(page.getByTestId("'+s.target+'")).toHaveText(expected);','});'
  ]);
}
const playwrightEcho={
  python:()=>join([
    'from playwright.sync_api import Page, expect','',
    'def test_echo(page: Page):','    page.goto("'+base+'#basics")',
    '    page.get_by_test_id("basic-text").fill("Jarvis")',
    '    page.get_by_test_id("basic-echo").click()',
    '    expect(page.get_by_test_id("basic-result")).to_have_text("Jarvis")'
  ]),
  java:()=>join([
    'import com.microsoft.playwright.*;','import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;',
    'import org.junit.jupiter.api.Test;','', 'class JarvisTest {','    @Test void echoesText() {',
    '        try (Playwright playwright = Playwright.create()) {',
    '            Browser browser = playwright.chromium().launch();',
    '            try (BrowserContext context = browser.newContext()) {',
    '                Page page = context.newPage();','                page.navigate("'+base+'#basics");',
    '                page.getByTestId("basic-text").fill("Jarvis");','                page.getByTestId("basic-echo").click();',
    '                assertThat(page.getByTestId("basic-result")).hasText("Jarvis");',
    '            }','        }','    }','}'
  ]),
  csharp:()=>join([
    'using System.Threading.Tasks;','using Microsoft.Playwright.NUnit;','using NUnit.Framework;',
    '', 'public class JarvisTests : PageTest {','    [Test] public async Task EchoesText() {',
    '        await Page.GotoAsync("'+base+'#basics");',
    '        await Page.GetByTestId("basic-text").FillAsync("Jarvis");',
    '        await Page.GetByTestId("basic-echo").ClickAsync();',
    '        await Expect(Page.GetByTestId("basic-result")).ToHaveTextAsync("Jarvis");','    }','}'
  ])
};
function cypress(s,wait,isTS){
  return join([
    'describe("Jarvis feedback", () => {','  it("shows the expected result", () => {',
    '    const expected'+(isTS?': string':'')+' = "'+s.expected+'";',
    '    cy.visit("'+base+'#'+s.route+'");',
    ...(!wait?['    cy.get(\'[data-testid="basic-text"]\').type("Jarvis");']:[]),
    '    cy.get(\'[data-testid="'+s.trigger+'"]\').click();',
    '    cy.get(\'[data-testid="'+s.target+'"]\').should("have.text", expected);',
    '  });','});'
  ]);
}

export function automationExample(course,scenario) {
  const s=contexts[scenario];
  if(!s||(scenario==='delayed'&&course.priority===3))return null;
  const wait=scenario==='delayed';
  const lang=course.languageId;
  const tool=course.tool.id;
  if(tool==='selenium'){
    if(lang==='java')return seleniumJava(s,wait);
    if(lang==='python')return seleniumPython(s,wait);
    return seleniumEcho[lang]?.()??null;
  }
  if(tool==='playwright'){
    if(lang==='javascript'||lang==='typescript')return playwrightNode(s,wait,lang==='typescript');
    return playwrightEcho[lang]?.()??null;
  }
  return cypress(s,wait,lang==='typescript');
}

export function explainExample(course,scenario) {
  const goals={
    selenium:scenario==='delayed'
      ?'Start WebDriver, trigger the delayed render, then poll for a visible element and read its text. The cleanup block closes the session.'
      :'Start WebDriver and navigate to the local module. Locate the input and button by ID, then assert the result text. The test closes the driver, even if the assertion fails.',
    playwright:scenario==='delayed'
      ?'Open the module in the test page, trigger insertion and assert text through a locator. Playwright retries the assertion until it passes or times out.'
      :'Open the module, fill and activate controls through their test IDs, then use a retrying text assertion. The fixture or explicit context owns cleanup.',
    cypress:scenario==='delayed'
      ?'Queue navigation and the trigger click. Cypress retries the result query and assertion while the text has not yet appeared.'
      :'Queue a visit, locate the field and button by their data attributes, and assert the text with a retryable should chain.'
  };
  return goals[course.tool.id];
}
