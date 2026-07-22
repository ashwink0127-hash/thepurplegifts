/* Shared auth logic — included on every page after supabase-config.js.
   Handles: checking session state, updating the nav (Login/Signup vs
   Account/Logout), and the actual login/signup/logout calls. */

const AuthUI = {

  /* Call this on every page once the DOM is ready. It looks for
     #navAuthArea (a <li> or <div> in the nav) and fills it in based
     on whether someone is logged in. */
  async renderNavAuth() {
    const area = document.getElementById("navAuthArea");
    if (!area) return;

    const { data: { session } } = await sbClient.auth.getSession();

    if (session && session.user) {
      area.innerHTML = `<a href="account.html">${escapeHtml(session.user.email)}</a> &nbsp;·&nbsp; <a href="#" id="logoutLink">Log Out</a>`;
      const logoutLink = document.getElementById("logoutLink");
      logoutLink.addEventListener("click", async e => {
        e.preventDefault();
        await sbClient.auth.signOut();
        window.location.href = "index.html";
      });
    } else {
      area.innerHTML = `<a href="login.html">Log In</a> &nbsp;·&nbsp; <a href="signup.html">Sign Up</a>`;
    }
  },

  /* Redirects to login.html if nobody is logged in, remembering the
     current page so we can bounce back after a successful login.
     Returns the session if logged in, or null (after redirecting). */
  async requireLogin() {
    const { data: { session } } = await sbClient.auth.getSession();
    if (!session) {
      sessionStorage.setItem("redirectAfterLogin", window.location.pathname.split("/").pop());
      window.location.href = "login.html";
      return null;
    }
    return session;
  }
};

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------- Login page logic ---------- */
function initLoginForm() {
  const form = document.getElementById("loginForm");
  const errorEl = document.getElementById("authError");
  if (!form) return;

  form.addEventListener("submit", async e => {
    e.preventDefault();
    errorEl.hidden = true;
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const submitBtn = form.querySelector("button[type=submit]");
    submitBtn.disabled = true;
    submitBtn.textContent = "Logging in…";

    const { error } = await sbClient.auth.signInWithPassword({ email, password });

    submitBtn.disabled = false;
    submitBtn.textContent = "Log In";

    if (error) {
      errorEl.textContent = error.message;
      errorEl.hidden = false;
      return;
    }

    const redirectTo = sessionStorage.getItem("redirectAfterLogin") || "index.html";
    sessionStorage.removeItem("redirectAfterLogin");
    window.location.href = redirectTo;
  });
}

/* ---------- Signup page logic ---------- */
function initSignupForm() {
  const form = document.getElementById("signupForm");
  const errorEl = document.getElementById("authError");
  const successEl = document.getElementById("authSuccess");
  if (!form) return;

  form.addEventListener("submit", async e => {
    e.preventDefault();
    errorEl.hidden = true;
    successEl.hidden = true;

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("signupConfirm").value;

    if (password !== confirm) {
      errorEl.textContent = "Passwords don't match.";
      errorEl.hidden = false;
      return;
    }

    const submitBtn = form.querySelector("button[type=submit]");
    submitBtn.disabled = true;
    submitBtn.textContent = "Creating account…";

    const { data, error } = await sbClient.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } }
    });

    submitBtn.disabled = false;
    submitBtn.textContent = "Sign Up";

    if (error) {
      errorEl.textContent = error.message;
      errorEl.hidden = false;
      return;
    }

    // If email confirmation is ON (Supabase default), there's no session yet.
    if (!data.session) {
      successEl.textContent = "Account created! Check your email to confirm, then log in.";
      successEl.hidden = false;
      form.reset();
    } else {
      window.location.href = "index.html";
    }
  });
}
