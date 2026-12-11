chrome.tabs.query({ active: !0, currentWindow: !0 }, tab =>
  chrome.scripting.executeScript({
    target: { tabId: tab[0].id },
    world: "MAIN",
    files: ["main.js"]
  }, results => {
    let d = document;
    let result = results[0].result;
    let i = 0;
    while (i < result.length)
      d.body.appendChild(d.createElement("p")).textContent = result[i][0] + "\n" + result[i][1],
      ++i;
  })
);
