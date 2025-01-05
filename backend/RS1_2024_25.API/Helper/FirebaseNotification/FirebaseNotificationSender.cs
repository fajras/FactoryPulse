using FirebaseAdmin;
using Google.Apis.Auth.OAuth2;
using FirebaseAdmin.Messaging;
using System;
using System.IO;
using System.Threading.Tasks;
namespace RS1_2024_25.API.Helper.FirebaseNotification
{
    class FirebaseNotificationSender
    {
        public static async Task SendNotificationAsync(string title, string body)
        {
            FirebaseAppInitializer.InitializeFirebaseApp();

            var message = new Message()
            {
                Token = "eNIx9dhHlz0UblN7NEo4Ad:APA91bFtnoPMCpbp4-2NZbddSaBYprfevurarIlr-P199ROcir0NkU3Ts71VkLntu0dee7MMbHIRQLxGRvmNYvlXvkHGSICR1nKHWB5n0bece366Aqgebjw",
                Notification = new Notification
                {
                    Title = title,
                    Body = body
                },
            };

            try
            {
                string response = await FirebaseMessaging.DefaultInstance.SendAsync(message);
                Console.WriteLine("Notification sent successfully: " + response);
            }
            catch (FirebaseMessagingException ex)
            {
                Console.WriteLine("Error sending notification: " + ex.Message);
            }
        }
    }
}
