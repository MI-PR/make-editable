browser.action.onClicked.addListener((tab) => {
  browser.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      document.body.setAttribute("contenteditable", "true");
      document.designMode = "on"; // allows editing text directly
    }
  });
});
