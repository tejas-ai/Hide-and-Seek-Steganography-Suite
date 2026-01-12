import { TERMINATOR } from '../types';

// Convert string to binary string
const textToBinary = (text: string): string => {
  return text.split('').map(char => 
    char.charCodeAt(0).toString(2).padStart(8, '0')
  ).join('');
};

// Convert binary string to text
const binaryToText = (binary: string): string => {
  const bytes = binary.match(/.{1,8}/g) || [];
  return bytes.map(byte => String.fromCharCode(parseInt(byte, 2))).join('');
};

export const encodeMessage = async (file: File, message: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          reject(new Error("Canvas context not available"));
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        const fullMessage = message + TERMINATOR;
        const binaryMessage = textToBinary(fullMessage);
        
        // Check capacity (3 channels per pixel: R, G, B)
        // We avoid Alpha to prevent transparency issues
        const capacity = (data.length / 4) * 3;
        if (binaryMessage.length > capacity) {
          reject(new Error(`Message too long. Image can hold ${Math.floor(capacity/8)} characters.`));
          return;
        }

        let binaryIndex = 0;
        
        for (let i = 0; i < data.length; i += 4) {
          if (binaryIndex >= binaryMessage.length) break;

          // Modify R, G, B channels
          for (let j = 0; j < 3; j++) {
            if (binaryIndex < binaryMessage.length) {
              // Clear LSB and set new bit
              data[i + j] = (data[i + j] & 0xFE) | parseInt(binaryMessage[binaryIndex]);
              binaryIndex++;
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = () => reject(new Error("Failed to load image"));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
};

export const decodeMessage = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          reject(new Error("Canvas context not available"));
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        let binaryMessage = '';
        
        // Extract bits
        for (let i = 0; i < data.length; i += 4) {
          for (let j = 0; j < 3; j++) {
            binaryMessage += (data[i + j] & 1).toString();
          }
        }

        // Convert to text and look for terminator
        // Optimization: Convert in chunks or just look for binary pattern of terminator could be faster,
        // but for this demo, we check text content.
        
        // However, extracting ALL bits then converting is slow for big images.
        // Let's optimize: extract bytes until we find the terminator.
        
        let extractedText = "";
        let currentByte = "";
        
        // Reset and do byte-by-byte extraction
        binaryMessage = ""; // unused, logic below
        
        let bitCount = 0;
        
        outerLoop:
        for (let i = 0; i < data.length; i += 4) {
          for (let j = 0; j < 3; j++) {
            currentByte += (data[i + j] & 1).toString();
            if (currentByte.length === 8) {
              const char = String.fromCharCode(parseInt(currentByte, 2));
              extractedText += char;
              currentByte = "";
              
              if (extractedText.endsWith(TERMINATOR)) {
                break outerLoop;
              }
              
              // Safety break for very large images with no message
              if (extractedText.length > 50000) { 
                 break outerLoop; 
              }
            }
          }
        }

        if (extractedText.includes(TERMINATOR)) {
          resolve(extractedText.split(TERMINATOR)[0]);
        } else {
          // If no terminator found, it might not be a stego image or is corrupted
          resolve("No hidden message found or invalid format.");
        }
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
};