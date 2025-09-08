export class HomePage {
    constructor(page) {
        this.page = page;
        this.accountMenuButton = page.locator('[data-testid="account-menu"], span:has-text("Contul meu")');
        this.loginLink = page.locator('a:has-text("Intră în cont")');
        this.userNameDisplay = page.locator('[data-testid="user-name"], strong:has-text("Andra")');
    }

    async navigate() {
        await this.page.goto('/');
    }

    async openAccountMenu() {
        await this.accountMenuButton.click();
    }

    async clickLoginLink() {
        await this.loginLink.click();
    }

    async getUserName() {
        return await this.userNameDisplay.textContent();
    }
}