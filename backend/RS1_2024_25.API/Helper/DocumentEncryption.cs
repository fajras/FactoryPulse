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

        private static byte[] ConvertToByteArray(string content)
        {
            return Encoding.UTF8.GetBytes(content);
        }

        public static string EncryptContent(byte[] content)
        {
            using (Aes aes = Aes.Create())
            {
                byte[] key = Encoding.UTF8.GetBytes(EncryptionKey);
                aes.Key = key;
                aes.IV = IV; // Inicijalizacijski vektor (IV) postavljen na nule

                using (MemoryStream memoryStream = new MemoryStream())
                using (CryptoStream cryptoStream = new CryptoStream(memoryStream, aes.CreateEncryptor(), CryptoStreamMode.Write))
                {
                    byte[] byteArray = content;
                    cryptoStream.Write(byteArray,0, byteArray.Length);
                    cryptoStream.FlushFinalBlock();

                    return Encoding.UTF8.GetString(memoryStream.ToArray());
                }
            }
        }

    }
}
