// Use only with the isolated PHP fixture and a locally intercepted service URL.
export async function register(page,site,email,password=crypto.randomUUID(),remember=false) {
  await page.click('dialog .create');
  await page.fill('dialog .email',email);
  await page.click('dialog .submit');
  await page.waitForSelector('dialog .otp');
  await page.fill('dialog .otp',site.pin(email));
  await page.click('dialog .submit');
  await page.fill('dialog .username',email.split('@')[0]);
  await page.fill('dialog .password',password);
  await page.fill('dialog .confirm',password);
  if (remember) await page.check('dialog .remember');
  await page.click('dialog .submit');
  await page.waitForSelector('dialog .solo');
}
