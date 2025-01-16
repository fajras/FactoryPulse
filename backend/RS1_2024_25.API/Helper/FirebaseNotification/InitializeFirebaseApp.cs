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
                    Credential = GoogleCredential.FromFile("C:\\Users\\Tarik\\Documents\\FactoryPulse\\backend\\RS1_2024_25.API\\Helper\\FirebaseNotification\\factorypulse-edec8-firebase-adminsdk-5p9v1-a5db666708.json")
                });
                _isInitialized = true;
            }
        }
    }
}
