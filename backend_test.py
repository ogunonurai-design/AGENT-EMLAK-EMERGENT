import requests
import sys
import json
from datetime import datetime

class AgentEmlakAPITester:
    def __init__(self, base_url="https://property-showcase-52.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            result = {
                "test_name": name,
                "endpoint": endpoint,
                "method": method,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response_data": None,
                "error": None
            }

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    result["response_data"] = response.json()
                except:
                    result["response_data"] = response.text
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    result["error"] = response.json()
                except:
                    result["error"] = response.text

            self.test_results.append(result)
            return success, response.json() if success and response.content else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                "test_name": name,
                "endpoint": endpoint,
                "method": method,
                "expected_status": expected_status,
                "actual_status": None,
                "success": False,
                "response_data": None,
                "error": str(e)
            }
            self.test_results.append(result)
            return False, {}

    def test_api_root(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "api/", 200)

    def test_get_stats(self):
        """Test stats endpoint"""
        success, response = self.run_test("Get Stats", "GET", "api/stats", 200)
        if success:
            required_fields = ["total_videos", "active_listings", "total_views", "credits"]
            for field in required_fields:
                if field not in response:
                    print(f"⚠️  Warning: Missing field '{field}' in stats response")
                    return False
            print(f"   Stats: {response}")
        return success

    def test_get_characters(self):
        """Test characters endpoint"""
        success, response = self.run_test("Get Characters", "GET", "api/characters", 200)
        if success:
            if isinstance(response, list) and len(response) > 0:
                character = response[0]
                required_fields = ["id", "name", "role", "image_url"]
                for field in required_fields:
                    if field not in character:
                        print(f"⚠️  Warning: Missing field '{field}' in character response")
                        return False
                print(f"   Found {len(response)} characters")
            else:
                print("⚠️  Warning: No characters returned")
                return False
        return success

    def test_get_room_types(self):
        """Test room types endpoint"""
        success, response = self.run_test("Get Room Types", "GET", "api/room-types", 200)
        if success:
            if isinstance(response, list) and len(response) > 0:
                room_type = response[0]
                required_fields = ["id", "name", "icon"]
                for field in required_fields:
                    if field not in room_type:
                        print(f"⚠️  Warning: Missing field '{field}' in room type response")
                        return False
                print(f"   Found {len(response)} room types")
            else:
                print("⚠️  Warning: No room types returned")
                return False
        return success

    def test_video_crud(self):
        """Test video CRUD operations"""
        # First get characters and room types for valid data
        _, characters = self.run_test("Get Characters for Video", "GET", "api/characters", 200)
        _, room_types = self.run_test("Get Room Types for Video", "GET", "api/room-types", 200)
        
        if not characters or not room_types:
            print("❌ Cannot test video CRUD - missing characters or room types")
            return False

        # Create video
        video_data = {
            "title": "Test Video - Kadıköy Daire",
            "rooms": [
                {
                    "room_type": room_types[0]["id"],
                    "image_url": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=",
                    "prompt": "Bu güzel salon alanı çok ferah ve aydınlık.",
                    "font": "inter",
                    "text_color": "#ffffff"
                }
            ],
            "character_id": characters[0]["id"]
        }

        success, video_response = self.run_test("Create Video", "POST", "api/videos", 200, video_data)
        if not success:
            return False

        video_id = video_response.get("id")
        if not video_id:
            print("❌ No video ID returned from create video")
            return False

        print(f"   Created video with ID: {video_id}")

        # Get all videos
        success, videos = self.run_test("Get All Videos", "GET", "api/videos", 200)
        if not success:
            return False

        # Get specific video
        success, _ = self.run_test("Get Specific Video", "GET", f"api/videos/{video_id}", 200)
        if not success:
            return False

        # Delete video
        success, _ = self.run_test("Delete Video", "DELETE", f"api/videos/{video_id}", 200)
        if not success:
            return False

        # Verify deletion
        success, _ = self.run_test("Verify Video Deleted", "GET", f"api/videos/{video_id}", 404)
        return success

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Agent Emlak API Tests")
        print(f"   Base URL: {self.base_url}")
        print("=" * 60)

        # Test basic endpoints
        self.test_api_root()
        self.test_get_stats()
        self.test_get_characters()
        self.test_get_room_types()
        
        # Test video CRUD
        self.test_video_crud()

        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Test Summary:")
        print(f"   Tests run: {self.tests_run}")
        print(f"   Tests passed: {self.tests_passed}")
        print(f"   Success rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return True
        else:
            print(f"❌ {self.tests_run - self.tests_passed} tests failed")
            return False

    def get_failed_tests(self):
        """Get list of failed tests"""
        return [test for test in self.test_results if not test["success"]]

def main():
    tester = AgentEmlakAPITester()
    success = tester.run_all_tests()
    
    # Save detailed results
    results = {
        "timestamp": datetime.now().isoformat(),
        "total_tests": tester.tests_run,
        "passed_tests": tester.tests_passed,
        "success_rate": (tester.tests_passed/tester.tests_run*100) if tester.tests_run > 0 else 0,
        "all_tests_passed": success,
        "test_details": tester.test_results,
        "failed_tests": tester.get_failed_tests()
    }
    
    with open("/app/backend_test_results.json", "w") as f:
        json.dump(results, f, indent=2)
    
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())