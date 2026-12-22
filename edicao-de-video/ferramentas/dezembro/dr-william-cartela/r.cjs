const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/card.html');await p.waitForTimeout(1200);await p.screenshot({path:__dirname+'/card.png'});await b.close();})();
