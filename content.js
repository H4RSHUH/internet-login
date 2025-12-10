// content.js
function findElements() {
  const userIdInput = document.querySelector("input[name='username'], #username, input[name='userId']");
  const passwordInput = document.querySelector("input[name='password'], #password, input[type='password']");
  const loginButton = document.querySelector("input[type='submit'], button[type='submit'], #login");
  return { userIdInput, passwordInput, loginButton };
}

async function autoLogin() {
  const { userIdInput, passwordInput, loginButton } = findElements();

  if (userIdInput && passwordInput && loginButton) {
    const creds = await new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: "getCredentials" }, resolve);
    });

    if (!creds.userId || !creds.password) {
      console.log("[AutoLogin] No saved credentials.");
      return;
    }

    userIdInput.value = creds.userId;
    passwordInput.value = creds.password;
    console.log("[AutoLogin] Filled credentials.");

    loginButton.click();
    console.log("[AutoLogin] Login submitted.");
  } else {
    console.log("[AutoLogin] Login fields not found.");
  }
}

window.addEventListener("load", autoLogin);
