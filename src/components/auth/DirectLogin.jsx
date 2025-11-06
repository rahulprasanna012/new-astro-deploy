import React, { useEffect } from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import axios from "axios";
import Cookie from "js-cookie";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL; // e.g., http://localhost:9000/api
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const FACEBOOK_APP_ID = import.meta.env.VITE_FACEBOOK_APP_ID;

const DirectLogin = () => {
  const navigate = useNavigate();

  // Store readable token if backend also returns one (Bearer fallback)
  const saveReadableToken = (token) => {
    if (!token) return;
    Cookie.set("token", token, {
      expires: 7,
      path: "/",
      sameSite: "Lax",
      secure: window.location.protocol === "https:",
    });
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const tokenId = credentialResponse?.credential;
      if (!tokenId) throw new Error("No Google credential returned.");

      const res = await axios.post(
        `${API_URL}/users/google-login`,
        { tokenId },
        { withCredentials: true } // allow HttpOnly cookie from API
      );

      saveReadableToken(res?.data?.token);
      navigate("/");
    } catch (err) {
      console.error("Google login failed:", err?.response?.data || err.message);
      alert(err?.response?.data?.message || "Google login failed.");
    }
  };

  // ==== Facebook SDK bootstrap (do NOT hide the iframe/button layers) ====
  useEffect(() => {
    // Avoid double-injecting the SDK
    if (document.getElementById("facebook-jssdk")) return;

    window.fbAsyncInit = function () {
      if (!FACEBOOK_APP_ID) return;
      window.FB.init({
        appId: FACEBOOK_APP_ID,
        cookie: true,
        xfbml: true,
        version: "v19.0",
      });
    };

    (function (d, s, id) {
      let js;
      const fjs = d.getElementsByTagName(s)[0];
      js = d.createElement(s);
      js.id = id;
      js.src = "https://connect.facebook.net/en_US/sdk.js";
      fjs.parentNode.insertBefore(js, fjs);
    })(document, "script", "facebook-jssdk");
  }, []);

  const handleFacebookLogin = () => {
    if (!window.FB) {
      alert("Facebook SDK not yet loaded. Please try again in a moment.");
      return;
    }

    window.FB.login(
      async (response) => {
        if (response.status === "connected") {
          const { accessToken, userID } = response.authResponse;
          try {
            const res = await axios.post(
              `${API_URL}/users/facebook-login`,
              { accessToken, userID },
              { withCredentials: true }
            );
            saveReadableToken(res?.data?.token);
            navigate("/");
          } catch (err) {
            console.error(
              "Facebook login failed:",
              err?.response?.data || err.message
            );
            alert(err?.response?.data?.message || "Facebook login failed.");
          }
        } else {
          console.error("User cancelled or not authorized.");
        }
      },
      { scope: "email" }
    );
  };

  return (
    <div className="flex flex-col gap-3">
      {/* GOOGLE LOGIN: Do NOT overlay or hide the real button. */}
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <div className="w-full">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => console.error("Google Login Failed")}
            ux_mode="popup"
            useOneTap={false}
            size="large"
            width="100%" // lets the button expand to the container width
            // Optional customization supported by GIS:
            // text="continue_with"
            // shape="rectangular"
            // theme="outline"
            // logo_alignment="left"
          />
        </div>
      </GoogleOAuthProvider>

    
    </div>
  );
};

export default DirectLogin;
