browser.browserAction.onClicked.addListener((tab) => {
  browser.tabs.executeScript(tab.id, {
    code: `
      if (document.body.getAttribute("contenteditable") === "true") {
        document.body.removeAttribute("contenteditable");
        document.designMode = "off";
      } else {
        document.body.setAttribute("contenteditable", "true");
        document.designMode = "on";
      }
    `
  });
});
