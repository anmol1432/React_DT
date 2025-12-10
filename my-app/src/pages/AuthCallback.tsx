import { useEffect } from 'react';
import { useNavigate } from 'react-router';

function AuthCallback() {
 const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
		const userId = params.get("userId");
 		const email = params.get("email");
		const avatar = params.get("avatar");


		console.log("Token received:", params);
    if (token) {
      // Save token (for future API calls)
      localStorage.setItem("auth_token", token);
			localStorage.setItem("user_id", userId ?? "");
			localStorage.setItem("email", email ?? "");
			localStorage.setItem("avatar", avatar ?? "");

      // Redirect to dashboard
      navigate("/dashboard");
    } else {
      // No token → go back to login
      navigate("/login");
    }
  }, [navigate]);

  return <div>Finishing login...</div>;
}

export default AuthCallback;