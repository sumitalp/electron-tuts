import osUtils from 'os-utils';
import fs from 'fs';
import os from 'os';
import { BrowserWindow } from 'electron';
import { ipcWebContentsSend } from "./utils.js";

const POLLING_INTERVAL = 500;

interface StaticData {
    totalStorage: number;
    cpuModel: string;
    totalMemoryGB: number;
}

export function pollResources(mainWindow: BrowserWindow){
    setInterval(async () => {
        const cpuUsage = await getCpuUsage();
        const ramUsage = getRamUsage();
        const storageData = getStorageData();
        ipcWebContentsSend('statistics', mainWindow.webContents,
            {cpuUsage, ramUsage, storageUsage: storageData.usage}
        );
    }, POLLING_INTERVAL);
}

export function getStaticData(): StaticData {
    const totalStorage = getStorageData().total;
    const cpuModel = os.cpus()[0].model;
    const totalMemoryGB = Math.floor(osUtils.totalmem() / 1024);
    return {
        totalStorage,
        cpuModel,
        totalMemoryGB,
    };
}

function getCpuUsage(): Promise<number> {
    return new Promise((resolve) => {
        osUtils.cpuUsage(resolve);
    });
}

function getRamUsage() {
    return 1 - osUtils.freememPercentage();
}

function getStorageData() {
    // requires node >=18
    const stats = fs.statfsSync(process.platform === 'win32' ? 'C"//' : '/');
    const total = stats.blocks * stats.bsize;
    const free = stats.bfree * stats.bsize;
    return {
        total: Math.floor(total / 1_000_000_000),
        usage: 1 - free / total,
    };
}