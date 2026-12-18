import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "@mui/material";
import { useSearchParams } from "react-router-dom";

export const LoginButton = () => {
  const { loginWithRedirect, loginWithPopup } = useAuth0();
  const [searchParams] = useSearchParams();

  // Add ?popup=true to the URL to log in with a popup instead of a redirect.
  const usePopup = searchParams.get("popup") === "true";

  const handleLogin = () => {
    if (usePopup) {
      loginWithPopup().catch((error) => console.error("Popup login failed", error));
    } else {
      loginWithRedirect();
    }
  };

  return <Button onClick={handleLogin}>Log In</Button>;

//  let url = "https://dev-3126h7e6syg2548p.us.auth0.com/authorize?"
//  + "response_type=id_token&"
//  + "response_mode=form_post&"
//  + "client_id=7ignNAeVkeHsCgbfJQ7eUGNYe6okHRGj&"
//  + "redirect_uri=http://localhost:5173&"
//  + "nonce=NONCE"

//   return (<a href={url}>
//   Sign In
// </a>)
};
