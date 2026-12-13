import {escape,button,highlightCode} from './ui.js';

function examples(module){
  const {id,target,output,expected,setup,dialog,shadow}=module;
  const route='http://localhost:8000/#'+id;
  const selector=key=>'[data-testid="'+key+'"]';
  const by=key=>'By.id('+JSON.stringify(key)+')';
  const open=[
    'driver.get("'+route+'");',
    'WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));'
  ];
  let java=[
    ...setup.map(([key,value])=>'wait.until(ExpectedConditions.elementToBeClickable('+by(key)+')).'+(value===undefined?'click();':'sendKeys('+JSON.stringify(value)+');')),
    'wait.until(ExpectedConditions.elementToBeClickable('+by(target)+')).click();',
    ...(dialog?['wait.until(ExpectedConditions.alertIsPresent()).accept();']:[]),
    'String actual = wait.until(ExpectedConditions.visibilityOfElementLocated('+by(output)+')).getText().trim();'
  ];
  if(shadow){java=[
    'SearchContext shadow = wait.until(ExpectedConditions.presenceOfElementLocated(By.id("advanced-shadow"))).getShadowRoot();',
    'shadow.findElement(By.cssSelector("[data-testid=shadow-button]")).click();',
    'String actual = shadow.findElement(By.cssSelector("[data-testid=shadow-result]")).getText().trim();'
  ];}
  const selenium=[...open,...java,'if (!actual.equals('+JSON.stringify(expected)+')) throw new AssertionError(actual);'].join('\n');
  const testng=['@Test','public void practiceScenario() {','    WebDriver driver = new ChromeDriver();','    try {',...open.concat(java,'Assert.assertEquals(actual, '+JSON.stringify(expected)+');').map(line=>'        '+line),'    } finally {','        driver.quit();','    }','}'].join('\n');
  const steps=[
    'Feature: '+module.title,
    '  Scenario: '+(module.expectedFailure?'Detect the intentional quantity defect':'Verify the expected practice outcome'),
    '    Given I open the "'+id+'" practice module',
    ...setup.map(([key,value])=>value===undefined?'    And I activate "'+key+'"':'    And I enter '+JSON.stringify(value)+' into "'+key+'"'),
    '    When I activate "'+target+'"'+(dialog?' and accept the browser alert':''),
    '    Then "'+output+'" should display '+JSON.stringify(expected)
  ].join('\n');
  const ts=[
    "import { test, expect } from '@playwright/test';",
    '',
    "test('"+id+" practice scenario', async ({ page }) => {",
    ...(module.expectedFailure?["  test.fail(true, 'Intentional quantity validation defect');"]:[]),
    "  await page.goto('"+route+"');",
    ...setup.map(([key,value])=>'  await page.getByTestId('+JSON.stringify(key)+').'+(value===undefined?'click();':'fill('+JSON.stringify(value)+');')),
    ...(dialog?["  page.once('dialog', dialog => dialog.accept());"]:[]),
    '  await page.getByTestId('+JSON.stringify(target)+').click();',
    '  await expect(page.getByTestId('+JSON.stringify(output)+')).toHaveText('+JSON.stringify(expected)+');',
    '});'
  ].join('\n');
  const snippets=[['Selenium Java',selenium],['TestNG Java',testng],['Cucumber BDD',steps],['Playwright TypeScript',ts]];
  if(id==='waits')snippets.push(['Selenium wait variations',[
    '// Implicit wait. Run this in a fresh exercise.',
    'driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(3));',
    'driver.findElement(By.id("wait-start")).click();',
    'driver.findElement(By.id("wait-delayed"));',
    'driver.manage().timeouts().implicitlyWait(Duration.ZERO);',
    '',
    '// Fluent wait. Run this in a fresh exercise.',
    'driver.findElement(By.id("wait-start")).click();',
    'new FluentWait<WebDriver>(driver)',
    '    .withTimeout(Duration.ofSeconds(3))',
    '    .pollingEvery(Duration.ofMillis(150))',
    '    .ignoring(NoSuchElementException.class)',
    '    .until(d -> d.findElement(By.id("wait-delayed")).isDisplayed());'
  ].join('\n')]);
  return {snippets,css:selector(target),xpath:shadow?'Use a CSS selector inside the shadow root.':'//*[@data-testid="'+target+'"]'};
}

export function renderLesson(module){
  const {snippets,css,xpath}=examples(module);
  const sections=[['What is the concept?',module.concept],['Why is it used?',module.why],['When is it used?',module.when],['How does it work?',module.how],['Real-time use cases',module.use],['Memory trick',module.memory]];
  const cases=[['Positive',...module.positive],['Negative',...module.negative]];
  return '<section class="panel" aria-labelledby="lesson-heading"><h2 id="lesson-heading">Concept guide</h2><div class="lesson-grid">'+sections.map(([label,value])=>'<article class="lesson-card"><h3>'+escape(label)+'</h3><p>'+escape(value)+'</p></article>').join('')+'</div></section>'+
    '<section class="panel" aria-labelledby="cases-heading"><h2 id="cases-heading">Manual test scenarios</h2><div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Case</th><th scope="col">Steps</th><th scope="col">Expected result</th></tr></thead><tbody>'+cases.map(row=>'<tr>'+row.map(value=>'<td>'+escape(value)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section>'+
    '<section class="panel" aria-labelledby="code-heading"><h2 id="code-heading">Automation examples</h2><p>Run from a fresh module at localhost:8000. Java examples use Selenium 4 and java.time.Duration. TestNG adds org.testng.Assert and org.testng.annotations.Test. Bind the Cucumber scenario steps to browser actions in your runner.</p>'+
    (module.expectedFailure?'<p>The automation example asserts the requirement and exposes the intentional defect.</p>':'')+
    '<details><summary>CSS and XPath locators</summary><pre tabindex="0">CSS: '+escape(css)+'\nXPath: '+escape(xpath)+'</pre></details>'+
    snippets.map(([label,code],i)=>'<details><summary>'+escape(label)+'</summary>'+button('copy-'+i,'Copy code','data-copy="code-'+i+'" aria-label="Copy '+escape(label)+' code"')+'<pre tabindex="0"><code id="code-'+i+'">'+highlightCode(code)+'</code></pre></details>').join('')+'</section>'+
    '<section class="panel"><h2>Interview question</h2><h3>'+escape(module.interview[0])+'</h3><p>'+escape(module.interview[1])+'</p><h2>Student assignment</h2><p>'+escape(module.assignment)+'</p></section>';
}
