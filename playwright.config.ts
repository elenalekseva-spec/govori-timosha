import {defineConfig} from '@playwright/test';
const production=!!process.env.TIMI_PRODUCTION;
const url=production?'http://127.0.0.1:5180':'http://127.0.0.1:5175';
export default defineConfig({testDir:'./tests',timeout:45000,workers:1,use:{baseURL:url,channel:'chrome',headless:true},reporter:'list',webServer:{command:production?'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 5180':'node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5175',url,reuseExistingServer:true}});

