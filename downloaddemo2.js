const fs = require("fs");
const download = require("download");
(async function () {
  try {
    await download(
      "https://www.bing.com/images/search?view=detailV2&ccid=thw673PY&id=40C507ECC2A27C275D184B6314C7FBAA553D3CE4&thid=OIP.thw673PYnjVrnlnvsM0eBgHaEo&mediaurl=https%3a%2f%2fwallpapercave.com%2fwp%2fwp4006424.jpg&exph=1200&expw=1920&q=airplane+fighter+images&FORM=IRPRST&ck=79A9EC3F336E277E2B9440A2DF3396DD&selectedIndex=0&itb=0&ajaxhist=0&ajaxserp=0",
      "abc",
      {
        filename: "plane.jpg",
      }
    );
    console.log("download complete");
  } catch (err) {
    console.log("download failed", err);
  }
})();
