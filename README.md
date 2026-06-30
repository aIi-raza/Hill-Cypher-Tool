# Hill Cipher Tool

A web-based encryption/decryption tool built around the Hill Cipher, a polygraphic substitution cipher from linear algebra. The interface is styled as a chat-style assistant — you type a message, pick Encrypt or Decrypt, and the result appears as a response.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Hill Cipher Algorithm](#hill-cipher-algorithm)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [How It Works](#how-it-works)
- [Example](#example)
- [Deployment](#deployment)
- [License](#license)

## 📖 Overview

This project provides an interactive web interface for the Hill Cipher encryption algorithm. The Hill Cipher encrypts text in blocks using matrix multiplication, making it a practical way to see linear algebra applied directly to cryptography. The UI presents encryption and decryption as a conversation: each message you send gets a corresponding encrypted or decrypted reply.

## ✨ Features

- **Encrypt & Decrypt**: Convert plaintext to ciphertext and back, using a fixed 3×3 key matrix
- **Chat-style interface**: Messages and results appear as a conversation thread, with the input bar pinned to the bottom of the screen
- **Mode switcher**: Toggle between Encrypt and Decrypt directly from the composer
- **Automatic padding**: Messages are padded to fit clean 3-letter blocks and unpadded automatically on decryption
- **Space-preserving**: Original spacing in your message is restored in the output
- **No dependencies**: Pure HTML, CSS, and JavaScript — nothing to install or build

## 🔐 Hill Cipher Algorithm

The Hill Cipher is a polygraphic substitution cipher where:

- **Encryption Formula**: C = (K × P) mod 26
  - C: Ciphertext vector
  - K: Key matrix
  - P: Plaintext block (as a vector)
  - mod 26: Operations performed modulo 26 (for the 26 letters of the English alphabet)

- **Decryption Formula**: P = (K⁻¹ × C) mod 26
  - Requires computing the modular inverse of the key matrix

### Characteristics

- Block-based encryption (this project uses a 3×3 matrix)
- Requires the key matrix to be invertible mod 26 (its determinant must be coprime with 26)
- Provides stronger diffusion than simple substitution ciphers
- Vulnerable to known-plaintext attacks, so it's a teaching tool, not a security tool

## 🚀 Getting Started

### Installation

```bash
git clone https://github.com/aIi-raza/Hill-Cypher-Tool.git
cd Hill-Cypher-Tool
```

No build step or dependencies — just open `index.html` in a browser.

## 🖱 Usage

1. Type your message into the input bar at the bottom of the screen.
2. Pick **Encrypt** or **Decrypt** from the mode dropdown next to the input.
3. Press Enter (or tap the send button).
4. Your message appears as a sent prompt, and the result appears below it as a response.

## 📁 Project Structure

```
Hill-Cypher-Tool/
├── index.html      # Page structure and composer/thread markup
├── style.css        # All styling — colors, layout, chat UI
├── script.js        # Hill cipher math + UI wiring
├── logo.svg          # Brand mark shown on the landing screen
├── favicon.svg        # Browser tab icon
└── README.md           # Documentation (this file)
```

## 🛠 Technology Stack

- **Frontend**: HTML, CSS, vanilla JavaScript
- **Algorithm**: Linear algebra-based Hill Cipher implementation (3×3 matrix, mod 26 arithmetic)
- **Browser Compatibility**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Deployment**: Static site — deployable as-is on Vercel, Netlify, GitHub Pages, etc.

## 🔄 How It Works

### Encryption Process
1. Clean the input to uppercase letters and spaces only.
2. Split the letters (excluding spaces) into 3-letter blocks, padding the final block with `X` if needed.
3. Convert each block to numbers (A=0 … Z=25) and multiply by the key matrix.
4. Apply modulo 26 to the result and convert back to letters.
5. Reinsert the original spacing and append a digit marking how much padding was added.

### Decryption Process
1. Read the trailing digit to know how many padding characters to strip.
2. Compute the modular inverse of the key matrix mod 26.
3. Split the ciphertext into 3-letter blocks and multiply each by the inverse matrix.
4. Apply modulo 26, convert back to letters, restore spacing, and trim the padding.

## 📝 Example

**Plaintext**: `HELLO`

**Key Matrix** (3×3, fixed in `script.js`):
```
[ 6 24  1]
[13 16 10]
[20 17 15]
```

**Encrypted output**: result is shown directly in the chat thread after submitting in Encrypt mode.

## 🚢 Deployment

This is a static site with no build step, so it deploys directly as-is:

- **Vercel**: import the repo (or run `vercel` from the project root) — no config needed.
- **GitHub Pages**: enable Pages on the `main` branch, root folder.
- **Netlify**: drag-and-drop the folder, or connect the repo with build command left empty.

## ⚠️ Disclaimer

This implementation is for **educational purposes only**. The Hill Cipher is a classical cipher and is not secure for protecting sensitive information. For real-world security needs, use modern cryptographic standards like AES.

## 📚 Learning Resources

- [Hill Cipher on Wikipedia](https://en.wikipedia.org/wiki/Hill_cipher)
- Linear algebra basics: matrix multiplication, determinants, modular inverses

## 📧 Contact

For questions or issues, open a GitHub issue on this repository.

---

**Happy Encrypting! 🎓**
