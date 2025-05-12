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
                FirebaseApp.Create(new AppOptions()
                {
                    Credential = GoogleCredential.FromFile(Path.Combine(AppContext.BaseDirectory, "Helper", "FirebaseNotification", "factorypulse-38a2e-firebase-adminsdk-fbsvc-3f2bf59006.json"))
                });
                _isInitialized = true;
            }
        }
    }
}
