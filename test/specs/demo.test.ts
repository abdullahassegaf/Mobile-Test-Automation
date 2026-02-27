
import { DemoActions } from "../actions/demos.action.ts"


const apiDemosAction = new DemoActions()


describe('Automate mobile app', () => {
    afterEach(async function() {
        if (this.currentTest?.state === 'failed') {
            await driver.takeScreenshot();
            await driver.saveScreenshot(`./screenshots/${this.currentTest.title}.png`);
        }
    })
    
    it('Text Entry Dialog.', async () => {
        const usernameInput = 'test'
        const passwordInput = 'test'
       await apiDemosAction.waitForAppBtn()
       await apiDemosAction.clickBtnApp()
       await apiDemosAction.clickBtnAlert()
       await apiDemosAction.clickBtnEntryDialog()
       await apiDemosAction.clickFormUsername(usernameInput)
        await apiDemosAction.clickFormPassword(passwordInput)
      const passwordValues = await apiDemosAction.getPasswordQuery()
      console.log(passwordValues.length === passwordInput.length, "<<<<<<<<<<<<<<<<<<<<<<<<<<<<")
        expect(passwordValues.length).toEqual(passwordInput.length)
       expect(await apiDemosAction.getUsernameQuery()).toEqual(usernameInput)
       expect(passwordValues).not.toBe('')
    })
})

