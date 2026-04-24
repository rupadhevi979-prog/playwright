export class DashboardPage {
constructor(page) {
this.page = page;
this.header = 'h6';
this.userDropdown = '.oxd-userdropdown-name';
}

async verifyDashboard() {
await this.page.waitForSelector(this.header);
}

async logout() {
await this.page.click(this.userDropdown);
await this.page.click('text=Logout');

}
}