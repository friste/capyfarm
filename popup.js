async function updateUI() {
  const {
    captchaCount = 0,
    blockedCount = 0,
    requestAlteringEnabled = true,
    requestBlockingEnabled = true
  } = await browser.storage.local.get();

  document.getElementById("captchaCount").textContent = captchaCount;
  document.getElementById("blockedCount").textContent = blockedCount;

  document.getElementById("toggleRequestAltering").checked = requestAlteringEnabled;
  document.getElementById("toggleRequestBlocking").checked = requestBlockingEnabled;
}

document.getElementById("toggleRequestAltering").addEventListener("change", (e) => {
  browser.runtime.sendMessage({
    type: "toggleSettings",
    setting: "requestAlteringEnabled",
    value: e.target.checked
  });
});

document.getElementById("toggleRequestBlocking").addEventListener("change", (e) => {
  browser.runtime.sendMessage({
    type: "toggleSettings",
    setting: "requestBlockingEnabled",
    value: e.target.checked
  });
});

document.getElementById("reset").addEventListener("click", async () => {
  await browser.storage.local.set({ captchaCount: 0, blockedCount: 0 });
  updateUI();
});

updateUI();
