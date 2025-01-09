using FirebaseAdmin.Messaging;
using Microsoft.AspNetCore.Mvc;
using RS1_2024_25.API.Helper.FirebaseNotification;
namespace RS1_2024_25.API.Endpoints
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotificationController : ControllerBase
    {
        [HttpPost("subscribe-to-topic")]
        public async Task<IActionResult> SubscribeToTopic([FromBody] SubscriptionRequest request)
        {
            if (string.IsNullOrEmpty(request.Token) || string.IsNullOrEmpty(request.Topic))
            {
                return BadRequest("Token and topic are required.");
            }

            try
            {
                FirebaseAppInitializer.InitializeFirebaseApp();

                // Subscribe the token to the topic
                var response = await FirebaseMessaging.DefaultInstance.SubscribeToTopicAsync(new List<string> { request.Token }, request.Topic);
                FirebaseNotificationSender.token = request.Token;
                FirebaseNotificationSender.topic=request.Topic;
                return Ok(new
                {
                    Message = $"Successfully subscribed token to topic {request.Topic} {request.Token}",
                    Response = response,
                });
            }
            catch (FirebaseMessagingException ex)
            {
                return StatusCode(500, $"Error subscribing to topic: {ex.Message}");
            }
        }

        public class SubscriptionRequest
        {
            public string Token { get; set; }
            public string Topic { get; set; }
        }
    }
}
