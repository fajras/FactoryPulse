using System;
using System.IO;
using System.Security.Cryptography;
using System.Text;
using System.Text.Unicode;

namespace RS1_2024_25.API.Helper
{
    public class DocumentEncryption
    {
        public static readonly string EncryptionKey = "AminDaZnamStaRadim123456";
        public static byte[] IV= new byte[16];

        public static string EncryptContent(string content)
        {
            using (Aes aes = Aes.Create())
            {
                byte[] key = Encoding.UTF8.GetBytes(EncryptionKey);
                aes.Key = key;
                aes.IV = IV; // Inicijalizacijski vektor (IV) postavljen na nule

                using (MemoryStream memoryStream = new MemoryStream())
                using (CryptoStream cryptoStream = new CryptoStream(memoryStream, aes.CreateEncryptor(), CryptoStreamMode.Write))
                {
                    byte[] byteArray = Convert.FromBase64String(content.ToString());
                    cryptoStream.Write(byteArray,0, byteArray.Length);
                    cryptoStream.FlushFinalBlock();

                    return Convert.ToBase64String(memoryStream.ToArray());
                }
            }
        }

    }
}
