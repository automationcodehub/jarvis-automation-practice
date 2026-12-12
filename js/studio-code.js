import {studioHref} from './studio-lessons.js';

const q=JSON.stringify;
const description={
  fill:'Replace the field value.',click:'Activate the located control.',text:'Verify exact visible feedback.',
  value:'Verify the control value.',attr:'Verify a DOM attribute.',checked:'Assert checked state.',
  select:'Choose a native select option.',blur:'Leave the field so its change handler can run.',
  contains:'Check the result for the expected text.',hidden:'Check that the control is hidden.',
  visible:'Wait for the control to become visible.',absent:'Assert the node does not exist.',
  disabled:'Check disabled state.',enabled:'Wait until the control is enabled.',
  double:'Perform a double-click.',key:'Send the Enter key.',
  alert:'Handle or observe the native alert.',confirm:'Reject the confirmation and let the page handle the result.',
  frames:'Enter the same-origin outer and nested frames in order and verify both input values.',
  windows:'Check the secondary destination using the selected tool’s supported method.',
  drag:'Move the token with this binding’s supported interaction.',
  upload:'Assign the sample file to the file input.',download:'Verify the download or its local resource contract.',
  image:'Wait for image decode evidence.',date:'Set and verify an ISO date.',
  shadow:'Activate the element inside the open shadow root and verify its result.',
  scroll:'Scroll the overflowing list and verify its end state.'
};
const jsGet=(type,id)=>type==='playwright'?'page.getByTestId('+q(id)+')':'cy.get('+q('#'+id)+')';
const javaGet=id=>'element.apply('+q(id)+')';
const javascript=(kind,op,id,value,extra)=>{
  const e=jsGet(kind,id);
  if(kind==='playwright'){
    const checks={text:'toHaveText',value:'toHaveValue',visible:'toBeVisible',hidden:'toBeHidden',absent:'toHaveCount',disabled:'toBeDisabled',enabled:'toBeEnabled'};
    if(checks[op])return 'await expect('+e+').'+checks[op]+'('+(op==='absent'?'0':value===undefined?'':q(value))+');';
    const methods={fill:'fill',click:'click',select:'selectOption',blur:'blur',double:'dblclick',key:'press'};
    if(methods[op])return 'await '+e+'.'+methods[op]+'('+(value===undefined?'':q(value))+');';
    if(op==='attr')return 'await expect('+e+').toHaveAttribute('+q(value)+', '+q(extra)+');';
    if(op==='checked')return 'await expect('+e+')'+(value?'':'.not')+'.toBeChecked();';
    if(op==='contains')return 'await expect('+e+').toContainText('+q(value)+');';
  }else{
    const checks={text:'have.text',value:'have.value',visible:'be.visible',hidden:'not.be.visible',absent:'not.exist',disabled:'be.disabled',enabled:'be.enabled',contains:'contain.text'};
    if(checks[op])return e+'.should('+q(checks[op])+(value===undefined?'':', '+q(value))+');';
    const methods={click:'click',select:'select',blur:'blur',double:'dblclick'};
    if(methods[op])return e+'.'+methods[op]+'('+(value===undefined?'':q(value))+');';
    if(op==='fill'){
      const typed=value.includes('\n')?q(value.replaceAll('\n','{enter}')):q(value)+', { parseSpecialCharSequences: false }';
      return e+'.clear()'+(value?'.type('+typed+')':'')+';';
    }
    if(op==='key')return e+'.type("{enter}");';
    if(op==='attr')return e+'.should("have.attr", '+q(value)+', '+q(extra)+');';
    if(op==='checked')return e+'.should("'+(value?'':'not.')+'be.checked");';
  }
  return special[kind][op](id,value,extra);
};
const java=(op,id,value,extra)=>{
  const e=javaGet(id),by='By.id('+q(id)+')';
  if(op==='fill')return e+'.clear();'+(value?'\n'+e+'.sendKeys('+q(value)+');':'');
  if(op==='click')return 'wait.until(ExpectedConditions.elementToBeClickable('+by+')).click();';
  if(op==='text'||op==='contains')return 'wait.until(d -> d.findElement('+by+').getText().'+(op==='text'?'equals':'contains')+'('+q(value)+'));';
  if(op==='value'||op==='attr')return 'assertEquals('+q(op==='value'?value:extra)+', '+e+'.'+(op==='value'?'getDomProperty("value")':'getDomAttribute('+q(value)+')')+');';
  if(op==='checked')return 'assertEquals('+value+', '+e+'.isSelected());';
  if(op==='select')return 'new Select('+e+').selectByVisibleText('+q(value)+');';
  if(op==='blur')return 'script.executeScript("arguments[0].blur()", '+e+');';
  if(op==='double')return 'new Actions(driver).doubleClick('+e+').perform();';
  if(op==='key')return e+'.sendKeys(Keys.ENTER);';
  if(op==='hidden')return 'assertFalse('+e+'.isDisplayed());';
  if(op==='visible')return 'wait.until(ExpectedConditions.visibilityOfElementLocated('+by+'));';
  if(op==='absent')return 'assertTrue(driver.findElements('+by+').isEmpty());';
  if(op==='disabled')return 'assertFalse('+e+'.isEnabled());';
  if(op==='enabled')return 'wait.until(d -> d.findElement('+by+').isEnabled());';
  return special.selenium[op](id,value,extra);
};

const special={
  selenium:{
    alert:(id,value)=>[java('click',id),'var alert = wait.until(ExpectedConditions.alertIsPresent());','assertEquals('+q(value)+', alert.getText());','alert.accept();'].join('\n'),
    confirm:(id,value)=>[java('click',id),'var confirm = wait.until(ExpectedConditions.alertIsPresent());','assertEquals('+q(value)+', confirm.getText());','confirm.dismiss();'].join('\n'),
    frames:()=>[
      'wait.until(ExpectedConditions.frameToBeAvailableAndSwitchToIt(By.id("browser-frame")));',
      java('fill','frame-input','Outer'),java('value','frame-input','Outer'),
      'wait.until(ExpectedConditions.frameToBeAvailableAndSwitchToIt(By.id("nested-frame")));',
      java('fill','nested-input','Inner'),java('value','nested-input','Inner'),
      'driver.switchTo().defaultContent();'
    ].join('\n'),
    windows:()=>[
      'var parent = driver.getWindowHandle();','var existing = driver.getWindowHandles();',java('click','browser-tab'),
      'var child = wait.until(d -> d.getWindowHandles().stream().filter(handle -> !existing.contains(handle)).findFirst().orElse(null));',
      'driver.switchTo().window(child);',java('visible','child-input'),'driver.close();','driver.switchTo().window(parent);'
    ].join('\n'),
    drag:()=>java('click','action-move'),
    upload:()=>javaGet('advanced-upload')+'.sendKeys(Path.of("sample.txt").toAbsolutePath().toString());',
    download:()=>[java('attr','advanced-download','download','jarvis-practice-sample.json'),
      java('attr','advanced-download','href','./data/practice-sample.json')].join('\n'),
    image:id=>'wait.until(d -> Boolean.TRUE.equals(script.executeScript("return arguments[0].naturalWidth > 0", d.findElement(By.id('+q(id)+')))));',
    date:()=>[
      'script.executeScript("arguments[0].value = arguments[1]; arguments[0].dispatchEvent(new Event(\'change\', {bubbles: true}));", element.apply("advanced-date"), "2026-05-18");',
      java('text','advanced-date-result','2026-05-18')].join('\n'),
    shadow:()=>['var shadow = element.apply("advanced-shadow").getShadowRoot();',
      'shadow.findElement(By.cssSelector("#shadow-button")).click();',
      'assertEquals("Shadow action complete", shadow.findElement(By.cssSelector("#shadow-result")).getText().trim());'].join('\n'),
    scroll:()=>['script.executeScript("arguments[0].scrollTop = arguments[0].scrollHeight", element.apply("action-scroll"));',java('text','action-scroll-result','End reached')].join('\n')
  },
  playwright:{
    alert:(id,value)=>['let alertText = "";','page.once("dialog", async dialog => { alertText = dialog.message(); await dialog.accept(); });',
      javascript('playwright','click',id),'expect(alertText).toBe('+q(value)+');'].join('\n'),
    confirm:(id,value)=>['let confirmText = "";','page.once("dialog", async dialog => { confirmText = dialog.message(); await dialog.dismiss(); });',
      javascript('playwright','click',id),'expect(confirmText).toBe('+q(value)+');'].join('\n'),
    frames:()=>[
      'const frame = page.frameLocator("#browser-frame");',
      'await frame.getByTestId("frame-input").fill("Outer");',
      'await expect(frame.getByTestId("frame-input")).toHaveValue("Outer");',
      'const nested = frame.frameLocator("#nested-frame");',
      'await nested.getByTestId("nested-input").fill("Inner");',
      'await expect(nested.getByTestId("nested-input")).toHaveValue("Inner");'
    ].join('\n'),
    windows:()=>[
      'const nextPage = page.context().waitForEvent("page");',
      javascript('playwright','click','browser-tab'),'const child = await nextPage;',
      'await expect(child.getByTestId("child-input")).toBeVisible();','await child.close();'
    ].join('\n'),
    drag:()=>'await page.getByTestId("action-drag").dragTo(page.getByTestId("action-drop"));',
    upload:()=>'await page.getByTestId("advanced-upload").setInputFiles("sample.txt");',
    download:()=>[
      'const nextDownload = page.waitForEvent("download");',javascript('playwright','click','advanced-download'),
      'const download = await nextDownload;','expect(download.suggestedFilename()).toBe("jarvis-practice-sample.json");'
    ].join('\n'),
    image:id=>'await expect.poll(() => '+jsGet('playwright',id)+'.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);',
    date:()=>['await page.getByTestId("advanced-date").fill("2026-05-18");',javascript('playwright','text','advanced-date-result','2026-05-18')].join('\n'),
    shadow:()=>[javascript('playwright','click','shadow-button'),'await expect(page.getByTestId("shadow-result")).toHaveText("Shadow action complete");'].join('\n'),
    scroll:()=>['await page.locator("#action-scroll").evaluate(node => { node.scrollTop = node.scrollHeight; });',
      javascript('playwright','text','action-scroll-result','End reached')].join('\n')
  },
  cypress:{
    alert:(id,value)=>'cy.once("window:alert", message => expect(message).to.equal('+q(value)+'));\n'+javascript('cypress','click',id),
    confirm:(id,value)=>'cy.once("window:confirm", message => { expect(message).to.equal('+q(value)+'); return false; });\n'+javascript('cypress','click',id),
    frames:()=>[
      'const outer = () => cy.get("#browser-frame").its("0.contentDocument.body").should("not.be.empty").then(body => cy.wrap(body));',
      'outer().find("#frame-input").type("Outer").should("have.value", "Outer");',
      'outer().find("#nested-frame").its("0.contentDocument.body").should("not.be.empty").then(body => cy.wrap(body))',
      '  .find("#nested-input").type("Inner").should("have.value", "Inner");'
    ].join('\n'),
    windows:()=>[javascript('cypress','attr','browser-tab','target','_blank'),
      'cy.get("#browser-tab").then(link => {',
      '  const destination = link.prop("href");',
      '  cy.visit(destination);',
      '});','cy.get("#child-input").should("be.visible");'].join('\n'),
    drag:()=>javascript('cypress','click','action-move'),
    upload:()=>'cy.get("#advanced-upload").selectFile("sample.txt");',
    download:()=>[javascript('cypress','attr','advanced-download','download','jarvis-practice-sample.json'),
      'cy.get("#advanced-download").then(link => {',
      '  cy.request(link.prop("href")).its("status").should("eq", 200);',
      '});'].join('\n'),
    image:id=>'cy.get('+q('#'+id)+').should(image => expect(image[0].naturalWidth).to.be.greaterThan(0));',
    date:()=>['cy.get("#advanced-date").type("2026-05-18").blur();',javascript('cypress','text','advanced-date-result','2026-05-18')].join('\n'),
    shadow:()=>[
      'cy.get("#advanced-shadow").shadow().find("#shadow-button").click();',
      'cy.get("#advanced-shadow").shadow().find("#shadow-result").should("contain.text", "Shadow action complete");'
    ].join('\n'),
    scroll:()=>['cy.get("#action-scroll").scrollTo("bottom");',javascript('cypress','text','action-scroll-result','End reached')].join('\n')
  }
};

const headers={
  selenium:['import java.nio.file.Path;','import java.time.Duration;','import java.util.function.Function;',
    'import org.junit.jupiter.api.Test;','import static org.junit.jupiter.api.Assertions.*;',
    'import org.openqa.selenium.*;','import org.openqa.selenium.chrome.ChromeDriver;','import org.openqa.selenium.chrome.ChromeOptions;',
    'import org.openqa.selenium.interactions.Actions;','import org.openqa.selenium.support.ui.*;'],
  playwright:['import { test, expect } from "@playwright/test";'],
  cypress:[]
};
export function studioExample(course,lesson) {
  const tool=course.tool.id;
  const url='http://localhost:8000/'+studioHref(course,lesson,'practice');
  const lines=[], explanation=[];
  function add(code,meaning,indent=''){
    const first=lines.length+1;
    lines.push(...code.split('\n').map(line=>indent+line));
    explanation.push({first,last:lines.length,meaning});
  }
  if(headers[tool].length)add(headers[tool].join('\n'),'Import the selected runner and browser APIs.');
  if(tool==='selenium'){
    add('class JarvisStudioTest {\n    @Test void '+lesson.id.replace(/-/g,'_')+'() {\n        ChromeOptions options = new ChromeOptions();\n        if (Boolean.getBoolean("jarvis.headless")) options.addArguments("--headless=new");\n        WebDriver driver = new ChromeDriver(options);','Create an isolated Chrome driver. Set jarvis.headless when running without a visible browser.');
    add('try {\n    driver.get('+q(url)+');\n    WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));\n    Function<String, WebElement> element = id -> wait.until(ExpectedConditions.presenceOfElementLocated(By.id(id)));\n    JavascriptExecutor script = (JavascriptExecutor) driver;',
      'Open the studio practice route and define a locator lookup that waits for presence.','        ');
  }else{
    add(tool==='playwright'?'test('+q(lesson.title)+', async ({ page }) => {\n  await page.goto('+q(url)+');':
      'it('+q(lesson.title)+', () => {\n  cy.visit('+q(url)+');','Open the studio practice route in the selected runner.');
  }
  for(const [op,id,one,two] of lesson.operations){
    add(tool==='selenium'?java(op,id,one,two):javascript(tool,op,id,one,two),description[op],tool==='selenium'?'            ':'  ');
  }
  add(tool==='selenium'?'        } finally {\n            driver.quit();\n        }\n    }\n}':'});',
    tool==='selenium'?'Close the driver even when the test fails.':'End the test. The runner owns browser cleanup.');
  return {code:lines.join('\n'),explanation};
}
