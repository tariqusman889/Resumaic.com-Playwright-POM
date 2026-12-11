class LoginPage {

  constructor(page) {
    this.page = page;

    this.email = page.getByRole('textbox', {
      name: 'Email Address'
    });

    this.password = page.getByRole('textbox', {
      name: 'Password'
    });

    this.rememberMe = page.getByRole('checkbox', {
      name: 'Remember me'
    });

    this.signInButton = page.getByRole('button', {
      name: 'Sign In'
    });
  }

  async open() {
    await this.page.goto(
      'https://app.resumaic.com/auth/signin'
    );
  }

  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.rememberMe.check();
    await this.signInButton.click();
  }
}

export default LoginPage;