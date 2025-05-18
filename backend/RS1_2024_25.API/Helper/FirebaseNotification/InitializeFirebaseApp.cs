using FirebaseAdmin;
using Google.Apis.Auth.OAuth2;

namespace RS1_2024_25.API.Helper.FirebaseNotification
{
    public static class FirebaseAppInitializer
    {
        private static bool _isInitialized = false;

        public static void InitializeFirebaseApp()
        {
            if (!_isInitialized)
            {
                var jsonPath = Path.Combine("Helper", "FirebaseNotification", "factorypulse-edec8-firebase-adminsdk-5p9v1-a5db666708.json");

                FirebaseApp.Create(new AppOptions()
                {
                    Credential = GoogleCredential.FromFile(jsonPath)
                });
                _isInitialized = true;
            }
        }
    }
}
