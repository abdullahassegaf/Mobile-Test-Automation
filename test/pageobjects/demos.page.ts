

export class ApiDemosPage {
    static AppBtn(){
        return $('//android.widget.TextView[@content-desc="App"]')
    }
    static AlertBtn(){
        return $('//android.widget.TextView[@content-desc="Alert Dialogs"]')
    }

    static TextEntryDialogBtn(){
        return $('//android.widget.Button[@content-desc="Text Entry dialog"]')
    }
    static InputUsernameForm(){
        return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]')
    }
    static InputPasswordForm(){
        return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]')
    }
    static OkBtn(){
        return $('//android.widget.Button[@resource-id="android:id/button1"]')
    }
}
