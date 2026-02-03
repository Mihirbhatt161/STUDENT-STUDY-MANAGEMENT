import { useEffect } from "react";
import axios from "axios";
import jwtDecode from "jwt-decode";

export default function GoogleLoginButton() {

  useEffect(() => {
    /* global google */
    google.accounts.id.initialize({
      client_id: "YOUR_GOOGLE_CLIENT_ID",
      callback: handleLogin
    });

    google.accounts.id.renderButton(
      document.getElementById("googleBtn"),
      { theme: "outline", size: "large" }
    );
  }, []);

  const handleLogin = async (response) => {
    const user = jwtDecode(response.credential);

    const res = await axios.post("/api/auth/google-login", {
      name: user.name,
      email: user.email,
      picture: user.picture
    });

    localStorage.setItem("token", res.data.token);

    window.location.href = "/home";
  };

  return <div id="googleBtn"></div>;
}
