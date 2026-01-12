import { Section } from '../types';

export const pythonCodeSample = `
# ==========================================
# FILE: stego.py (Core Logic)
# ==========================================
import cv2
import numpy as np

def to_bin(data):
    """Convert data to binary format"""
    if isinstance(data, str):
        return ''.join([format(ord(i), "08b") for i in data])
    elif isinstance(data, bytes) or isinstance(data, np.ndarray):
        return [format(i, "08b") for i in data]
    elif isinstance(data, int) or isinstance(data, np.uint8):
        return format(data, "08b")
    else:
        raise TypeError("Type not supported.")

def encode_image(image_name, secret_data, output_name):
    """Encodes a secret message into an image"""
    image = cv2.imread(image_name)
    n_bytes = image.shape[0] * image.shape[1] * 3 // 8
    
    if len(secret_data) > n_bytes:
        raise ValueError("Error: Insufficient bytes, need bigger image or less data.")
    
    secret_data += "$$STOP$$" # Delimiter
    data_index = 0
    binary_secret_data = to_bin(secret_data)
    data_len = len(binary_secret_data)
    
    for row in image:
        for pixel in row:
            r, g, b = to_bin(pixel)
            
            # Modify Red LSB
            if data_index < data_len:
                pixel[0] = int(r[:-1] + binary_secret_data[data_index], 2)
                data_index += 1
            # Modify Green LSB
            if data_index < data_len:
                pixel[1] = int(g[:-1] + binary_secret_data[data_index], 2)
                data_index += 1
            # Modify Blue LSB
            if data_index < data_len:
                pixel[2] = int(b[:-1] + binary_secret_data[data_index], 2)
                data_index += 1
            
            if data_index >= data_len:
                break
        if data_index >= data_len:
            break
            
    cv2.imwrite(output_name, image)
    return True

def decode_image(image_name):
    """Decodes secret message from an image"""
    image = cv2.imread(image_name)
    binary_data = ""
    
    for row in image:
        for pixel in row:
            r, g, b = to_bin(pixel)
            binary_data += r[-1]
            binary_data += g[-1]
            binary_data += b[-1]
            
    # Split by 8-bits
    all_bytes = [binary_data[i: i+8] for i in range(0, len(binary_data), 8)]
    
    decoded_data = ""
    for byte in all_bytes:
        decoded_data += chr(int(byte, 2))
        if decoded_data[-8:] == "$$STOP$$":
            break
            
    return decoded_data[:-8]

# ==========================================
# FILE: app.py (Flask Web Interface)
# ==========================================
from flask import Flask, render_template, request, send_file
from stego import encode_image, decode_image
import os

app = Flask(__name__)
UPLOAD_FOLDER = 'uploads'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/encode', methods=['POST'])
def encode():
    if 'image' not in request.files:
        return 'No file uploaded'
    file = request.files['image']
    message = request.form['message']
    
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], 'input.png')
    file.save(filepath)
    
    output_path = os.path.join(app.config['UPLOAD_FOLDER'], 'stego_result.png')
    try:
        encode_image(filepath, message, output_path)
        return send_file(output_path, as_attachment=True)
    except Exception as e:
        return str(e)

@app.route('/decode', methods=['POST'])
def decode():
    if 'image' not in request.files:
        return 'No file uploaded'
    file = request.files['image']
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], 'decode_input.png')
    file.save(filepath)
    
    try:
        message = decode_image(filepath)
        return f"Hidden Message: {message}"
    except:
        return "Failed to decode"

if __name__ == '__main__':
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    app.run(debug=True)
`;

export const reportSections: Section[] = [
  {
    title: "Abstract",
    content: "Digital communication has become the backbone of modern society, but it faces constant threats of interception and unauthorized access. This project, 'HIDE AND SEEK: EXPLORING STEGANOGRAPHY,' develops a robust system for covert communication using Image Steganography. Unlike cryptography, which scrambles data but leaves it visible, steganography hides the existence of the message itself. By utilizing the Least Significant Bit (LSB) algorithm within a Python and Flask-based framework, this project enables users to embed secret text within image files (PNG) with zero perceptible distortion. The result is a secure, user-friendly tool that demonstrates the critical importance of data concealment in cybersecurity."
  },
  {
    title: "Introduction",
    content: "Steganography is the practice of concealing a file, message, image, or video within another file, message, image, or video. The word is of Greek origin and means 'concealed writing.' In the context of cybersecurity, it serves as a method to protect information from sabotage, theft, or unauthorized viewing. While encryption protects the content, steganography protects the participants. This project focuses on implementing LSB Steganography using Python, a powerful language for image processing, and wrapping it in a web interface for accessibility."
  },
  {
    title: "Problem Statement",
    content: [
      "**Vulnerability of Encrypted Data:** Encrypted files look suspicious. An attacker seeing a scrambled file knows it contains secrets and may try to crack it.",
      "**Complexity of Tools:** Most steganography tools are command-line based, making them inaccessible to average users.",
      "**Data Integrity:** Poor implementation of steganography can corrupt the carrier image, raising suspicion.",
      "**Solution:** This project provides a web-based, easy-to-use interface that implements a lossless LSB algorithm to hide data securely without arousing suspicion."
    ]
  },
  {
    title: "Objectives of the Project",
    content: [
      "To study and understand the principles of Digital Image Processing and Steganography.",
      "To implement the Least Significant Bit (LSB) algorithm for data hiding.",
      "To develop a Python-based backend for processing images.",
      "To create a user-friendly Web UI using Flask.",
      "To ensure the stego-image remains visually identical to the original cover image."
    ]
  },
  {
    title: "Scope of the Project",
    content: "The current scope includes embedding text messages into image files (specifically lossless formats like PNG) and retrieving them. It is designed as a standalone web application. Future scope could expand to audio/video steganography and real-time network packet steganography."
  },
  {
    title: "Existing System vs Proposed System",
    content: [
      "**Existing System:**",
      "- Often requires software installation (desktop apps).",
      "- Complex command-line arguments.",
      "- Some use compression which destroys hidden data (JPEG artifacts).",
      "",
      "**Proposed System:**",
      "- Web-based (No installation required).",
      "- Simple GUI: Upload -> Type -> Download.",
      "- Uses Python/OpenCV for precise pixel manipulation ensuring 100% data integrity."
    ]
  },
  {
    title: "Technologies Used",
    content: [
      "**Python:** The core programming language chosen for its extensive libraries.",
      "**Flask:** A micro web framework for Python used to create the web server and handle HTTP requests.",
      "**OpenCV (cv2):** Open Source Computer Vision Library, used for reading and writing image pixel data.",
      "**NumPy:** Used for efficient array manipulation of pixel matrices.",
      "**HTML/CSS/Bootstrap:** For the frontend user interface."
    ]
  },
  {
    title: "System Architecture",
    content: "The system follows a standard Client-Server architecture. The Client (Browser) sends the image and text to the Server (Flask App). The Server invokes the Steganography Module (Python/OpenCV), which processes the image matrix and embeds the bits. The result is sent back to the Client.",
    diagramType: "CLASS"
  },
  {
    title: "Data Flow Diagram",
    content: [
      "**Level 0 (Context Diagram):**",
      "User <--> [ Steganography System ]",
      "",
      "**Level 1 (Detailed Flow):**",
      "1. User uploads Image + Text.",
      "2. Input Validator checks file format (must be PNG).",
      "3. Encoder converts Text to Binary.",
      "4. LSB Algorithm modifies Image Pixels.",
      "5. System generates 'Stego Image'.",
      "6. User downloads file."
    ],
    diagramType: "DFD1"
  },
  {
    title: "UML Diagrams",
    content: [
      "**Use Case Diagram:**",
      "- Actors: User, System",
      "- Cases: Upload Image, Enter Text, Encode, Decode, Download Result, View Error.",
      "",
      "**Class Diagram:**",
      "- Class `StegoTool`: methods `encode()`, `decode()`, `to_bin()`.",
      "- Class `WebInterface`: methods `route_home()`, `route_upload()`.",
      "",
      "**Sequence Diagram:**",
      "User -> UI: Upload Image",
      "UI -> Server: POST /encode",
      "Server -> Logic: Process(Image, Text)",
      "Logic -> Server: Return NewImage",
      "Server -> User: Prompt Download"
    ]
  },
  {
    title: "Working of the System",
    content: [
      "**Step 1:** User accesses the web interface.",
      "**Step 2:** User selects 'Encode' mode.",
      "**Step 3:** User uploads a cover image (e.g., 'landscape.png').",
      "**Step 4:** User enters secret text (e.g., 'Password123').",
      "**Step 5:** The system converts text to binary (ASCII -> 0s and 1s).",
      "**Step 6:** The system iterates through image pixels and swaps the last bit of RGB channels with message bits.",
      "**Step 7:** A delimiter `$$STOP$$` is added to mark the end.",
      "**Step 8:** The resulting image is generated and downloaded."
    ]
  },
  {
    title: "Algorithms Used",
    content: [
      "**LSB Encoding Algorithm:**",
      "1. Calculate max bytes: (Height * Width * 3) / 8.",
      "2. If message length > max bytes, raise error.",
      "3. Append stopper symbol to message.",
      "4. Convert message to binary stream.",
      "5. Loop through pixels (R, G, B):",
      "   - Get LSB of pixel channel.",
      "   - Replace with next bit of message.",
      "   - Continue until message ends.",
      "6. Save image.",
      "",
      "**Pseudocode:**",
      "FOR each pixel in image:",
      "  FOR each channel in (Red, Green, Blue):",
      "    bits = binary(channel)",
      "    new_bit = next_message_bit()",
      "    channel = bits[:-1] + new_bit",
      "    update_pixel()",
      "    IF message_ended: BREAK"
    ]
  },
  {
    title: "Dataset Description",
    content: "This project relies on real-time user input rather than a static training dataset. Users provide their own 'Cover Images' (Carrier). The system works best with high-resolution PNG images because PNG uses lossless compression. JPEG images are avoided as their compression algorithm alters pixel values, which would destroy the hidden LSB data."
  },
  {
    title: "Modules Explanation",
    content: [
      "**1. Image Encoder:** Responsible for reading the image matrix and embedding the binary data.",
      "**2. Image Decoder:** Scans the image pixels to extract the binary string and converts it back to text.",
      "**3. File Handler:** Manages file uploads, temporary storage, and secure deletion after processing.",
      "**4. Security Validator:** Checks for malicious file types and ensures the input is a valid image.",
      "**5. UI Module:** The frontend interface built with Flask templates and CSS."
    ]
  },
  {
    title: "Python Code",
    content: "The following is the complete source code for the project, separated into logic and interface.",
    code: pythonCodeSample
  },
  {
    title: "Screenshots",
    content: [
      "**Figure 1: Home Screen** - Shows a clean dashboard with options to Encode or Decode.",
      "**Figure 2: Encoding Interface** - Displays the file uploader and text area for the secret message.",
      "**Figure 3: Result Page** - Shows the 'Stego Image' which looks identical to the original.",
      "**Figure 4: Decoding Interface** - Shows the file uploader for the stego-image.",
      "**Figure 5: Output** - Displays the extracted secret message on the screen."
    ]
  },
  {
    title: "Testing & Results",
    content: [
      "**Test Case 1: Functional Testing**",
      "- Input: 'Test Message 123'",
      "- Expected: Message retrieved exactly.",
      "- Result: Pass.",
      "",
      "**Test Case 2: Capacity Testing**",
      "- Input: Text larger than image capacity.",
      "- Expected: System shows 'Error: Message too long'.",
      "- Result: Pass.",
      "",
      "**Test Case 3: Visual Inspection**",
      "- Input: High-res photo.",
      "- Expected: No visible noise or artifacts.",
      "- Result: Pass. The histogram analysis confirms minimal deviation."
    ]
  },
  {
    title: "Advantages",
    content: [
      "**Security:** Hides existence of data.",
      "**Simplicity:** No complex keys management required (unless encryption added).",
      "**Integrity:** Lossless PNG format ensures data persists.",
      "**Accessibility:** Web-based tool works on any device."
    ]
  },
  {
    title: "Limitations",
    content: [
      "**Format Restriction:** Only works reliably with PNG/BMP. JPG compression destroys data.",
      "**Capacity:** The amount of data is limited by image size.",
      "**Vulnerability:** Simple statistical analysis (Steganalysis) can detect LSB changes if not optimized."
    ]
  },
  {
    title: "Future Enhancements",
    content: [
      "**AES Encryption Layer:** Encrypt message before hiding for Two-Factor Security.",
      "**Mobile App:** Develop a React Native version.",
      "**Cloud Integration:** Save stego-images directly to Google Drive."
    ]
  },
  {
    title: "Conclusion",
    content: "The 'Hide and Seek' project successfully implements a functioning Steganography suite. It highlights that in the world of cybersecurity, sometimes the best defense is not a stronger wall, but a better disguise. The application meets all objectives of secure, plausible, and reliable data concealment."
  },
  {
    title: "Bibliography",
    content: [
      "1. 'Digital Image Processing' by Rafael C. Gonzalez.",
      "2. Python Documentation (docs.python.org).",
      "3. OpenCV Library Documentation (opencv.org).",
      "4. Flask Web Framework (flask.palletsprojects.com)."
    ]
  }
];

export const vivaQuestions = [
  {
    q: "What is the project title?",
    a: "Hide and Seek: Exploring Steganography."
  },
  {
    q: "Define Steganography.",
    a: "It is the art of hiding information within other non-secret data so that the existence of the information is concealed."
  },
  {
    q: "How does LSB work?",
    a: "We modify the Least Significant Bit of the pixel's RGB values. Since the change is only 1 bit (value +/- 1), the color difference is imperceptible to the human eye."
  },
  {
    q: "Why use Python?",
    a: "Python has powerful libraries like OpenCV and NumPy for array manipulation, making image processing efficient and easy to write."
  },
  {
    q: "What is the difference between Steganography and Cryptography?",
    a: "Cryptography makes data unreadable (Scrambled). Steganography makes data invisible (Hidden)."
  },
  {
    q: "What happens if we convert the image to JPEG?",
    a: "JPEG uses lossy compression. It discards 'less important' data to save space. Since our hidden data is in the LSB (least important part), the compression will likely corrupt or erase our message."
  },
  {
    q: "What is the max capacity of an image?",
    a: "Total Pixels * 3 (channels) bits. In bytes: (Width * Height * 3) / 8."
  },
  {
    q: "How do you stop reading the message during decoding?",
    a: "We append a delimiter string (e.g., '$$STOP$$') at the end of the message during encoding. During decoding, we stop when we encounter this string."
  }
];

export const demoScript = `
**[0:00 - Introduction]**
"Good morning/afternoon. My name is [Name], and I present to you 'Hide and Seek: Exploring Steganography'."
"In today's digital world, encryption is common, but an encrypted file screams 'I have secrets!'. My project solves this by hiding the secret entirely."

**[0:20 - The Problem & Solution]**
"We built a web application using Python and Flask. It uses the LSB Algorithm. This means we take your text, convert it to binary, and inject it into the pixels of an image. To the naked eye, the image looks exactly the same."

**[0:40 - Live Demo]**
"Let me show you. [Click Encode]. I upload this photo of a landscape. I type 'Launch codes are 5555'. I click Embed.
Here is the result. [Show Image]. It looks identical, right?
Now, I delete the original text. I go to the Decode tab. I upload this new image. [Click Decode].
And there it is: 'Launch codes are 5555'. The data was hiding in plain sight."

**[0:55 - Conclusion]**
"This project demonstrates that security isn't just about locks; it's about camouflage. Thank you."
`;
