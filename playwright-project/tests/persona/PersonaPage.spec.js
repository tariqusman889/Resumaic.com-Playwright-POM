import { test } from '@playwright/test';
import LoginPage from '../../pages/LoginPage';
import PersonaPage from '../../pages/PersonaPage';


test('Create Persona - Manual Entry', async ({ page }) => {

  // =========================
  // Login
  // =========================

  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    'tariqusman8896@gmail.com',
    'Tariq8896@'
  );


  // =========================
  // Persona
  // =========================

  const personaPage = new PersonaPage(page);


  // Start Persona Creation
  await personaPage.startManualEntry();


  // Personal Information
  await personaPage.enterPersonalInformation(
    'Tariq Usman',
    'QA Automation Engineer',
    'tariq.usman@example.com',
    '+92 306 5980768'
  );


  // Location
  await personaPage.selectLocation('Lahore');


  // Address
  await personaPage.enterAddress('New Lahore');


  // LinkedIn
  await personaPage.enterLinkedIn(
    'https://www.linkedin.com/in/tariq-usman-895a01173'
  );


  // GitHub
  await personaPage.enterGitHub(
    'https://github.com/tariqusman889'
  );


  // Upload Picture
  await personaPage.uploadPicture(
    'fixtures/portrait-of-a-serious-young-man-photo.jpg'
  );


  // Professional Summary
  await personaPage.enterSummary(
    'Detail-oriented QA Automation Engineer with 3+ years of experience in manual and automated testing, specializing in Playwright, Selenium, and API testing. Passionate about building robust test frameworks and ensuring high-quality software delivery.'
  );


  // Next
  await personaPage.clickNext();

});