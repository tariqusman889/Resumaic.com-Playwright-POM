class PersonaPage {

  constructor(page) {
    this.page = page;

    // Create Persona
    this.createPersonaButton = page.getByRole('button', {
      name: 'Create Persona'
    });

    this.startManualEntryButton = page.getByRole('button', {
      name: 'Start Manual Entry'
    });

    // Personal Information
    this.nameInput = page.getByRole('textbox', {
      name: 'John Doe'
  });

    this.jobTitleInput = page.getByRole('textbox', {
      name: 'Software Engineer'
    });

    this.emailInput = page.getByRole('textbox', {
      name: 'john@example.com'
    });

    this.phoneInput = page.getByRole('textbox', {
      name: '+1 (555) 123-'
    });

    // Location
    this.locationInput = page.getByRole('combobox', {
      name: 'Location autocomplete'
    });

    // Address
    this.addressInput = page.getByRole('textbox', {
      name: 'Main St'
    });

    // LinkedIn
    this.linkedinInput = page.getByRole('textbox', {
      name: 'https://linkedin.com/in/your-'
    });

    // GitHub
    this.githubInput = page.getByRole('textbox', {
      name: 'https://github.com/your-'
    });

    // Upload Picture
    this.uploadPictureButton = page.getByRole('button', {
      name: 'Upload Picture'
    });

    // Professional Summary
    this.summaryInput = page.getByRole('textbox', {
      name: 'Brief professional summary...'
    });

    // Next
    this.nextButton = page.getByRole('button', {
      name: 'Next'
    });
  }


  async startManualEntry() {

    await this.createPersonaButton.click();

    await this.startManualEntryButton.click();
  }


  async enterPersonalInformation(
    name,
    jobTitle,
    email,
    phone
  ) {

    await this.nameInput.fill(name);

    await this.jobTitleInput.fill(jobTitle);

    await this.emailInput.fill(email);

    await this.phoneInput.fill(phone);
  }


  async selectLocation(location) {

    await this.locationInput.fill(location);

    await this.locationInput.press('ArrowDown');

    await this.locationInput.press('Enter');
  }


  async enterAddress(address) {

    await this.addressInput.fill(address);
  }


  async enterLinkedIn(linkedin) {

    await this.linkedinInput.fill(linkedin);
  }


  async enterGitHub(github) {

    await this.githubInput.fill(github);
  }


  async uploadPicture() {

    await this.uploadPictureButton.click();
  }


  async enterSummary(summary) {

    await this.summaryInput.fill(summary);
  }


  async clickNext() {

    await this.nextButton.click();
  }

}

export default PersonaPage;