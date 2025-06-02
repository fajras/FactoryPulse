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
        public static async Task SendNotificationAsync(string topic, string title, string body)
        {
            FirebaseAppInitializer.InitializeFirebaseApp();

            var message = new Message()
            {
                Topic = topic,
                Notification = new Notification
                {
                    Title = title,
                    Body = body,
                    ImageUrl = "https://static.vecteezy.com/system/resources/previews/009/394/760/non_2x/bell-icon-transparent-notification-free-png.png"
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
