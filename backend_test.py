#!/usr/bin/env python3
"""
Backend API Testing for Tech Twins Contact Form
Tests the contact form backend integration endpoints
"""

import requests
import json
import sys
from datetime import datetime
import time

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading frontend .env: {e}")
        return None

BASE_URL = get_backend_url()
if not BASE_URL:
    print("ERROR: Could not get REACT_APP_BACKEND_URL from frontend/.env")
    sys.exit(1)

API_BASE = f"{BASE_URL}/api"
print(f"Testing API at: {API_BASE}")

def test_successful_contact_submission():
    """Test 1: Successful Contact Submission"""
    print("\n=== Test 1: Successful Contact Submission ===")
    
    contact_data = {
        "name": "Sarah Johnson",
        "email": "sarah.johnson@techcorp.com",
        "message": "I'm interested in your AI solutions for our enterprise. Could we schedule a consultation?"
    }
    
    try:
        response = requests.post(f"{API_BASE}/contact", json=contact_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            # Verify response structure
            required_fields = ['id', 'name', 'email', 'message', 'timestamp']
            missing_fields = [field for field in required_fields if field not in data]
            
            if missing_fields:
                print(f"❌ FAIL: Missing fields in response: {missing_fields}")
                return False
            
            # Verify data matches input
            if (data['name'] == contact_data['name'] and 
                data['email'] == contact_data['email'] and 
                data['message'] == contact_data['message']):
                print("✅ PASS: Contact submission successful with correct data")
                return True
            else:
                print("❌ FAIL: Response data doesn't match input")
                return False
        else:
            print(f"❌ FAIL: Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ FAIL: Exception occurred: {e}")
        return False

def test_email_validation():
    """Test 2: Email Validation"""
    print("\n=== Test 2: Email Validation ===")
    
    invalid_contact_data = {
        "name": "Test User",
        "email": "notanemail",
        "message": "This should fail due to invalid email"
    }
    
    try:
        response = requests.post(f"{API_BASE}/contact", json=invalid_contact_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 422:
            print("✅ PASS: Email validation working correctly")
            return True
        else:
            print(f"❌ FAIL: Expected 422 validation error, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ FAIL: Exception occurred: {e}")
        return False

def test_missing_required_fields():
    """Test 3: Missing Required Fields"""
    print("\n=== Test 3: Missing Required Fields ===")
    
    test_cases = [
        {"email": "test@example.com", "message": "Missing name"},
        {"name": "Test User", "message": "Missing email"},
        {"name": "Test User", "email": "test@example.com"}  # Missing message
    ]
    
    all_passed = True
    
    for i, test_data in enumerate(test_cases, 1):
        print(f"\nSubtest 3.{i}: {test_data}")
        try:
            response = requests.post(f"{API_BASE}/contact", json=test_data, timeout=10)
            print(f"Status Code: {response.status_code}")
            
            if response.status_code == 422:
                print(f"✅ PASS: Validation error for missing field")
            else:
                print(f"❌ FAIL: Expected 422, got {response.status_code}")
                all_passed = False
                
        except Exception as e:
            print(f"❌ FAIL: Exception occurred: {e}")
            all_passed = False
    
    return all_passed

def test_get_all_contacts():
    """Test 4: Get All Contacts (Admin)"""
    print("\n=== Test 4: Get All Contacts (Admin) ===")
    
    try:
        response = requests.get(f"{API_BASE}/contacts", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Number of contacts returned: {len(data)}")
            
            if isinstance(data, list):
                # Check if contacts are sorted by timestamp (newest first)
                if len(data) > 1:
                    timestamps = [contact.get('timestamp') for contact in data if 'timestamp' in contact]
                    if len(timestamps) > 1:
                        # Check if sorted in descending order (newest first)
                        is_sorted = all(timestamps[i] >= timestamps[i+1] for i in range(len(timestamps)-1))
                        if is_sorted:
                            print("✅ PASS: Contacts retrieved and sorted correctly")
                        else:
                            print("❌ FAIL: Contacts not sorted by timestamp (newest first)")
                            return False
                    else:
                        print("✅ PASS: Contacts retrieved (insufficient data to test sorting)")
                else:
                    print("✅ PASS: Contacts retrieved (single or no contacts)")
                return True
            else:
                print("❌ FAIL: Response is not a list")
                return False
        else:
            print(f"❌ FAIL: Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ FAIL: Exception occurred: {e}")
        return False

def test_multiple_submissions():
    """Test 5: Multiple Submissions"""
    print("\n=== Test 5: Multiple Submissions ===")
    
    contacts = [
        {
            "name": "Michael Chen",
            "email": "michael.chen@startup.io",
            "message": "Looking for AI consulting services for our fintech startup."
        },
        {
            "name": "Emma Rodriguez",
            "email": "emma.r@healthcare.com",
            "message": "Interested in AI solutions for medical diagnosis automation."
        },
        {
            "name": "David Kim",
            "email": "d.kim@manufacturing.corp",
            "message": "Need AI implementation for predictive maintenance in our factory."
        }
    ]
    
    submitted_ids = []
    all_passed = True
    
    for i, contact in enumerate(contacts, 1):
        print(f"\nSubmitting contact {i}: {contact['name']}")
        try:
            response = requests.post(f"{API_BASE}/contact", json=contact, timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                contact_id = data.get('id')
                if contact_id:
                    submitted_ids.append(contact_id)
                    print(f"✅ Contact {i} submitted successfully with ID: {contact_id}")
                else:
                    print(f"❌ FAIL: Contact {i} missing ID in response")
                    all_passed = False
            else:
                print(f"❌ FAIL: Contact {i} submission failed with status {response.status_code}")
                all_passed = False
                
        except Exception as e:
            print(f"❌ FAIL: Exception submitting contact {i}: {e}")
            all_passed = False
        
        # Small delay between submissions
        time.sleep(0.5)
    
    # Verify all contacts have unique IDs
    if len(submitted_ids) == len(set(submitted_ids)):
        print(f"✅ PASS: All {len(submitted_ids)} contacts have unique IDs")
    else:
        print("❌ FAIL: Duplicate IDs found in submissions")
        all_passed = False
    
    # Verify contacts are stored in database
    try:
        response = requests.get(f"{API_BASE}/contacts", timeout=10)
        if response.status_code == 200:
            all_contacts = response.json()
            stored_ids = [contact.get('id') for contact in all_contacts]
            
            missing_ids = [id for id in submitted_ids if id not in stored_ids]
            if not missing_ids:
                print("✅ PASS: All submitted contacts found in database")
            else:
                print(f"❌ FAIL: Missing contacts in database: {missing_ids}")
                all_passed = False
        else:
            print("❌ FAIL: Could not verify contacts in database")
            all_passed = False
    except Exception as e:
        print(f"❌ FAIL: Exception verifying database: {e}")
        all_passed = False
    
    return all_passed

def main():
    """Run all tests"""
    print("🚀 Starting Tech Twins Contact Form Backend Tests")
    print("=" * 60)
    
    tests = [
        ("Successful Contact Submission", test_successful_contact_submission),
        ("Email Validation", test_email_validation),
        ("Missing Required Fields", test_missing_required_fields),
        ("Get All Contacts", test_get_all_contacts),
        ("Multiple Submissions", test_multiple_submissions)
    ]
    
    results = []
    
    for test_name, test_func in tests:
        try:
            result = test_func()
            results.append((test_name, result))
        except Exception as e:
            print(f"❌ CRITICAL ERROR in {test_name}: {e}")
            results.append((test_name, False))
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    
    passed = 0
    failed = 0
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status}: {test_name}")
        if result:
            passed += 1
        else:
            failed += 1
    
    print(f"\nTotal: {passed + failed} tests")
    print(f"Passed: {passed}")
    print(f"Failed: {failed}")
    
    if failed == 0:
        print("\n🎉 ALL TESTS PASSED! Contact form backend is working correctly.")
        return True
    else:
        print(f"\n⚠️  {failed} test(s) failed. Please check the issues above.")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)