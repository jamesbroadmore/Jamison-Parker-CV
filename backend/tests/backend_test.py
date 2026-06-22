"""Backend API tests for cdxi portfolio contact endpoints."""
import os
import uuid
import pytest
import requests
from pathlib import Path
from dotenv import load_dotenv

# Load REACT_APP_BACKEND_URL from frontend/.env
load_dotenv(Path(__file__).resolve().parents[2] / "frontend" / ".env")
BASE_URL = os.environ["REACT_APP_BACKEND_URL"].rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# -------- Health --------
def test_root(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    assert "cdxi" in r.json().get("message", "").lower()


# -------- Contact create + persist --------
def test_create_contact_and_verify_persistence(session):
    unique_msg = f"TEST_msg_{uuid.uuid4().hex[:10]}"
    payload = {
        "name": "TEST_User",
        "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
        "company": "TEST_Corp",
        "message": unique_msg,
    }
    r = session.post(f"{API}/contact", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == payload["name"]
    assert data["email"] == payload["email"]
    assert data["company"] == payload["company"]
    assert data["message"] == unique_msg
    assert isinstance(data.get("id"), str) and len(data["id"]) > 0
    assert "created_at" in data

    # GET /api/contact and verify message is present
    r2 = session.get(f"{API}/contact")
    assert r2.status_code == 200
    items = r2.json()
    assert isinstance(items, list)
    assert any(it["message"] == unique_msg and it["email"] == payload["email"] for it in items)


def test_create_contact_without_optional_company(session):
    unique_msg = f"TEST_nocompany_{uuid.uuid4().hex[:10]}"
    payload = {
        "name": "TEST_NoCompany",
        "email": f"nc_{uuid.uuid4().hex[:8]}@example.com",
        "message": unique_msg,
    }
    r = session.post(f"{API}/contact", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["company"] is None
    assert data["message"] == unique_msg


# -------- Validation --------
def test_contact_missing_name_returns_422(session):
    r = session.post(f"{API}/contact", json={"email": "a@b.com", "message": "hi"})
    assert r.status_code == 422


def test_contact_missing_email_returns_422(session):
    r = session.post(f"{API}/contact", json={"name": "X", "message": "hi"})
    assert r.status_code == 422


def test_contact_missing_message_returns_422(session):
    r = session.post(f"{API}/contact", json={"name": "X", "email": "a@b.com"})
    assert r.status_code == 422


def test_contact_invalid_email_returns_422(session):
    r = session.post(
        f"{API}/contact",
        json={"name": "X", "email": "not-an-email", "message": "hi"},
    )
    assert r.status_code == 422


def test_contact_empty_name_returns_422(session):
    r = session.post(
        f"{API}/contact",
        json={"name": "", "email": "a@b.com", "message": "hi"},
    )
    assert r.status_code == 422


def test_contact_empty_message_returns_422(session):
    r = session.post(
        f"{API}/contact",
        json={"name": "X", "email": "a@b.com", "message": ""},
    )
    assert r.status_code == 422


# -------- List endpoint --------
def test_list_contacts_no_objectid_leak(session):
    r = session.get(f"{API}/contact")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    for it in items:
        assert "_id" not in it
