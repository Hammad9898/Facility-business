import CryptoJS from "crypto-js";

const secretKey = "E6kVnX9zWp7uBQZL2dT9EPZApAKiSTAn";

export const encryptPayload = (payload) => {
  const jsonStr = JSON.stringify(payload);
  const key = CryptoJS.enc.Utf8.parse(secretKey);

  const encrypted = CryptoJS.AES.encrypt(jsonStr, key, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7,
  });

  // ONLY return ciphertext in Base64
  return encrypted.ciphertext.toString(CryptoJS.enc.Base64);
};

export const decryptPayload = (encryptedData) => {
  try {
    // If it's already an object, return it directly
    if (typeof encryptedData === "object" && encryptedData !== null) {
      console.log("📦 Data is already an object, skipping decryption");
      return encryptedData;
    }

    // If it's not a string, convert to string or return as is
    if (typeof encryptedData !== "string") {
      console.warn(
        "⚠️ Expected string but got:",
        typeof encryptedData,
        encryptedData
      );
      return encryptedData;
    }

    // Check if it looks like a Base64 string
    if (!isValidBase64(encryptedData)) {
      console.warn("⚠️ Data does not appear to be Base64, returning as string");
      try {
        // Try to parse as JSON in case it's a JSON string
        return JSON.parse(encryptedData);
      } catch {
        return encryptedData;
      }
    }

    const key = CryptoJS.enc.Utf8.parse(secretKey);
    const cipherParams = CryptoJS.lib.CipherParams.create({
      ciphertext: CryptoJS.enc.Base64.parse(encryptedData),
    });

    const decrypted = CryptoJS.AES.decrypt(cipherParams, key, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    });

    const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);

    if (!decryptedText) {
      console.warn("🔓 Decryption returned empty result");
      return encryptedData; // Return original data if decryption fails
    }

    return JSON.parse(decryptedText);
  } catch (error) {
    console.error("🚨 Decryption error:", error);
    // Return the original data if anything fails
    return encryptedData;
  }
};

export const resolvePayloadData = (payload) => {
  const resolvedPayload = decryptPayload(payload);
  return resolvedPayload?.data ?? resolvedPayload;
};

// Helper function to check if string is valid Base64
const isValidBase64 = (str) => {
  try {
    return btoa(atob(str)) === str;
  } catch (err) {
    return false;
  }
};
