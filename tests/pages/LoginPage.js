export class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameField = page.locator('#LoginForm_username_or_email');
        this.passwordField = page.locator('#LoginForm_password');
        this.loginButton = page.locator('input[name="login"]');
    }

    async login(username, password) {
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }
}