"""Manually verify the live study coach without opening the Expo frontend.

Run from the repository root: backend/.venv/bin/python -m backend.chat_cli
Credentials and access tokens are never printed or saved by this script.
"""

import getpass
import os

import httpx

from . import config  # noqa: F401 (load local .env)


def main() -> int:
    url = os.getenv("SUPABASE_URL", "").rstrip("/")
    key = os.getenv("SUPABASE_KEY", "")
    api = os.getenv("TRINKET_API_URL", "http://127.0.0.1:8000").rstrip("/")
    if not url or not key:
        print("Set SUPABASE_URL and SUPABASE_KEY in the root .env first.")
        return 1

    email = input("Supabase account email: ").strip()
    password = getpass.getpass("Password (hidden): ")
    message = input("You: ").strip()
    if not email or not password or not message:
        print("Email, password, and message are required.")
        return 1

    try:
        with httpx.Client(timeout=30) as client:
            auth = client.post(
                f"{url}/auth/v1/token",
                params={"grant_type": "password"},
                headers={"apikey": key, "Content-Type": "application/json"},
                json={"email": email, "password": password},
            )
            if not auth.is_success:
                print(f"Sign-in failed (HTTP {auth.status_code}). Check the account and email confirmation.")
                return 1
            token = auth.json().get("access_token")
            if not token:
                print("Sign-in did not return an access token.")
                return 1
            response = client.post(
                f"{api}/api/v1/chat",
                headers={"Authorization": f"Bearer {token}"},
                json={"message": message},
            )
            if not response.is_success:
                body = response.json()
                detail = body.get("detail", "Chat request failed.")
                print(f"Chat failed (HTTP {response.status_code}): {detail}")
                return 1
            print("Trinket:", response.json()["reply"])
            return 0
    except httpx.HTTPError:
        print("Could not reach Supabase or the local backend. Check both connections.")
        return 1
    except (KeyError, ValueError):
        print("The server returned an unexpected response.")
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
