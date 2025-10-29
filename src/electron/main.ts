import { app, BrowserWindow } from 'electron'
import * as path from 'path'
import { isDev } from './utils.js'
import { pollResources } from './resourceManager.js'

app.whenReady().then(() => {
    const mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
    })

    if (isDev()) {
        mainWindow.loadURL('http://localhost:5173')
    } else {
        mainWindow.loadFile(path.join(app.getAppPath(), '/dist-react/index.html'))
    }

    pollResources();
})