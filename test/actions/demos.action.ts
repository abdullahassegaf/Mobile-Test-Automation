import { ApiDemosPage } from "../pageobjects/demos.page";

export class DemoActions {
    async waitForAppBtn() {
        await ApiDemosPage.AppBtn().waitForDisplayed({ timeout: 3000 });
    }

    async clickBtnApp() {
        await ApiDemosPage.AppBtn().waitForDisplayed({ timeout: 3000 });
        await ApiDemosPage.AppBtn().click();
    }

    async clickBtnAlert() {
        await ApiDemosPage.AlertBtn().waitForDisplayed({ timeout: 3000 });
        await ApiDemosPage.AlertBtn().click();
    }

    async clickBtnEntryDialog() {
        await ApiDemosPage.TextEntryDialogBtn().waitForDisplayed({ timeout: 3000 });
        await ApiDemosPage.TextEntryDialogBtn().click();
    }

    async clickFormUsername(username: string) {
        await ApiDemosPage.InputUsernameForm().waitForDisplayed({ timeout: 3000 });
        await ApiDemosPage.InputUsernameForm().setValue(username);
    }

    async clickFormPassword(password: string) {
        await ApiDemosPage.InputPasswordForm().waitForDisplayed({ timeout: 3000 });
        await ApiDemosPage.InputPasswordForm().setValue(password);
    }

    async clickBtnOk() {
        await ApiDemosPage.OkBtn().waitForDisplayed({ timeout: 3000 });
        await ApiDemosPage.OkBtn().click();
    }

    async getUsernameQuery() {
        await ApiDemosPage.InputUsernameForm().waitForDisplayed({ timeout: 3000 });
        return await ApiDemosPage.InputUsernameForm().getText();
    }

    async getPasswordQuery() {
        await ApiDemosPage.InputPasswordForm().waitForDisplayed({ timeout: 3000 });
        return await ApiDemosPage.InputPasswordForm().getText();
    }
}