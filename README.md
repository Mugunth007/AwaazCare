# AwaazCare

**Healthcare that speaks your language.**

AwaazCare is a voice-first healthcare interface designed to bridge the gap between high-tech utility and human empathy. It empowers elderly patients, low-literacy users, and healthcare providers to interact with medical systems using natural voice commands in their native languages.

![AwaazCare Hero](/public/hero-preview.png) *Note: Add a screenshot here if available*

## 🌟 Features

*   **Voice-First Interface**: No typing required. Just speak to book appointments, check prescriptions, or get medical advice.
*   **Raycast-Inspired Dark Mode**: A premium, high-contrast aesthetic designed for clarity and visual comfort (`#050505` background).
*   **Multilingual Support**: Fluent in 12+ Indian languages including Hindi, Tamil, and Punjabi.
*   **Accessibility First**: Designed for 70+ age groups with large touch targets, clear typography (Inter), and high contrast.
*   **Instant Prescriptions**: Automated prescription generation and delivery via WhatsApp.
*   **Family Updates**: Automatically keep family members informed about patient status.
*   **Bank-Grade Privacy**: HIPAA compliant encryption and data handling.

## 🛠️ Tech Stack

*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v4 alpha / PostCSS)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Phosphor Icons](https://phosphoricons.com/)
*   **Font**: [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts)

## 🚀 Getting Started

### Prerequisites

*   Node.js 18.17 or later
*   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/awaazcare.git
    cd awaazcare
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
├── app/
│   ├── book-demo/      # Book a Demo page
│   ├── doctors/        # For Doctors page
│   ├── patients/       # For Patients page
│   ├── tech/           # Our Tech page
│   ├── globals.css     # Global styles & Tailwind theme
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Landing page
├── components/
│   ├── Footer.tsx      # Global footer
│   ├── Hero.tsx        # Hero section with voice interaction demo
│   ├── InteractiveDemo.tsx # Scroll-triggered voice-to-UI animation
│   ├── Navbar.tsx      # Sticky glassmorphism navigation
│   ├── SocialProof.tsx # Partner hospital ticker
│   └── TrustGrid.tsx   # Feature showcase (Bento grid)
└── public/             # Static assets
```

## 🎨 Design System

*   **Colors**:
    *   Background: `#050505` (Deep Black)
    *   Surface: `#121212` (Dark Grey)
    *   Accent Primary: `#FF6363` (Coral Red)
    *   Accent Secondary: `#8B5CF6` (Violet)
*   **Typography**: `Inter` for all text, ensuring readability and a modern feel.
*   **Visuals**: Glassmorphism, subtle noise textures, and ambient glow effects.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
