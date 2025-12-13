# Face Blur Privacy Tool

A modern, open-source web application designed to automatically blur faces in images and videos, protecting your privacy online with ease and efficiency.

## 🎯 Overview

Face Blur Privacy Tool is a user-friendly privacy protection solution that leverages advanced machine learning to detect and blur faces in your media files. Whether you're sharing personal photos or videos online, this tool ensures sensitive facial information remains protected without compromising image quality.

### Key Features

- **Image Processing**: Upload images (JPG, JPEG, PNG) and automatically blur detected faces
- **Video Processing**: Support for video files (MP4, WebM, MOV) with face blurring capabilities
- **Adjustable Blur Intensity**: Control the blur strength from 1-10 to match your privacy needs
- **Dual Mode Interface**: Seamlessly switch between image and video processing modes
- **Real-time Comparison**: Side-by-side comparison of original and processed media
- **Download Results**: Export your processed images and videos with a single click
- **Responsive Design**: Fully optimized for desktop and mobile devices
- **Dark Mode Support**: Built-in theme switching for comfortable usage
- **Drag & Drop Upload**: Intuitive file upload with drag-and-drop support

## 📸 Screenshots

### Image Mode - Face Blurring
Upload and blur faces in images with adjustable blur intensity and real-time comparison.

![Image Mode Screenshot](screenshot/image-mode.png/800x500?text=Image+Blurring+Mode)

*Image upload, blur adjustment, and side-by-side comparison interface*

### Video Mode - Video Processing
Process videos with face detection and blurring, complete with download capabilities.

![Video Mode Screenshot](screenshot/video-mode.png/800x500?text=Video+Processing+Mode)

*Video upload, processing, and comparison with playback controls*

## 🚀 Tech Stack

### Frontend Framework
- **Next.js 16** - React-based full-stack framework
- **React 19** - Modern UI library with latest features
- **TypeScript** - Type-safe development

### UI & Styling
- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Comprehensive component library with accessibility focus
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful, consistent icon library

### Form & Validation
- **React Hook Form** - Performant form state management
- **Zod** - TypeScript-first schema validation

### Utilities
- **clsx** - Conditional className combining
- **Tailwind Merge** - Smart Tailwind CSS class merging
- **Sonner** - Toast notifications
- **Date-fns** - Modern date utility library

## 📋 Prerequisites

Before getting started, ensure you have:
- **Node.js** 18.x or higher
- **npm** or **yarn** package manager
- A backend API server running on `http://localhost:8000` (for face blurring service)

## 💾 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blur-face/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment variables** (if needed)
   - Create a `.env.local` file in the project root
   - Add your API endpoint configuration:
     ```
     NEXT_PUBLIC_API_URL=http://localhost:8000
     ```

## 🏃 Getting Started

### Development Server
Start the development server to run the application locally:

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

### Build for Production
Create an optimized production build:

```bash
npm run build
npm start
# or
yarn build
yarn start
```

### Linting
Check code quality and style compliance:

```bash
npm run lint
# or
yarn lint
```

## 🎮 Usage Guide

### Blurring Images

1. **Switch to Image Mode**: Click the "Image" button in the mode switcher
2. **Upload an Image**: 
   - Click to browse or drag and drop an image (JPG, JPEG, PNG)
   - Maximum file size: 3MB
3. **Adjust Blur Intensity**: Use the slider to set blur strength (1-10)
4. **Process**: Click "Blur Faces Now" to start processing
5. **Download**: Download the processed image or reset for a new one

### Blurring Videos

1. **Switch to Video Mode**: Click the "Video" button in the mode switcher
2. **Upload a Video**:
   - Click to browse or drag and drop a video file (MP4, WebM, MOV)
   - Maximum file size: 30MB
3. **Adjust Blur Intensity**: Set your preferred blur level (1-10)
4. **Process**: The application will automatically process and blur detected faces
5. **Download**: Download the blurred video or reset for another upload

### Comparison View

- **Side-by-side Comparison**: View original and processed media in an interactive grid
- **Image Comparison Slider**: Drag the slider to compare original and blurred versions
- **Video Player**: Play both original and processed videos with standard controls

## 🔌 API Integration

The frontend communicates with a backend API for face detection and blurring:

### Endpoints

**Image Processing**
```
POST /upload?intensity={intensity}
```
- **Parameters**: `intensity` (number, 1-5)
- **Body**: FormData with image file
- **Response**: JSON with processed_image path

**Video Processing**
```
POST /upload-video?intensity={intensity}
```
- **Parameters**: `intensity` (number, 1-5)
- **Body**: FormData with video file
- **Response**: JSON with processed video path

## 🎨 Customization

### Theme Configuration
The application uses Radix UI's Theme system. Modify theme settings in:
- [app/layout.tsx](app/layout.tsx) - Theme wrapper and global settings
- Tailwind configuration for color customization

### Styling
- Global styles: [app/globals.css](app/globals.css)
- Tailwind CSS configuration: `tailwind.config.ts`
- Component-level styling uses Tailwind CSS utility classes

## 📊 Features in Detail

### Upload Components
- **Drag & Drop Support**: Intuitive file upload experience
- **File Validation**: Type checking and file size limits
- **Preview Display**: Visual confirmation before processing
- **Error Handling**: Clear error messages for invalid files

### Processing Components
- **Real-time Feedback**: Loading states with animations
- **Progress Indication**: Visual feedback during processing
- **Error Management**: Comprehensive error handling and user messages
- **Result Display**: Professional presentation of processed media

### UI/UX Features
- **Smooth Animations**: Framer Motion animations for engaging experience
- **Responsive Layout**: Fully responsive grid system
- **Accessible Design**: Radix UI components with ARIA support
- **Dark Mode**: Automatic theme switching support
- **Mode Switching**: Seamless toggle between image and video processing

## 🔒 Privacy & Security

- **Client-Side Processing**: Media files are sent to the backend for processing
- **No Data Retention**: Processed files are temporary and cleaned up
- **Secure Communication**: Use HTTPS in production environments
- **File Size Limits**: Prevents resource exhaustion attacks

## 🐛 Troubleshooting

### API Connection Issues
- Ensure the backend server is running on `http://localhost:8000`
- Check CORS settings in the backend configuration
- Verify network connectivity

### File Upload Problems
- Confirm file format is supported (JPG/PNG for images, MP4/WebM/MOV for videos)
- Check file size is within limits (3MB for images, 30MB for videos)
- Clear browser cache if upload fails

### Processing Errors
- Wait for previous processing to complete
- Try uploading a different file
- Check browser console for detailed error messages

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and enhancement requests.

### Development Tips
- Write TypeScript for type safety
- Follow existing code style and conventions
- Test components across different screen sizes
- Add proper error handling and user feedback

## 📄 License

This project is open-source and available for personal and commercial use.

## 👤 Author

**Ali Hamza**

## 🙏 Acknowledgments

- Radix UI for accessible component primitives
- Tailwind CSS for utility-first styling
- Next.js team for the excellent framework
- All contributors and users supporting this project

## 📞 Support

For issues, questions, or suggestions, please open an issue on the repository or contact with me.

- ✉️ Email: alihamzamashooq@gmail.com  

---

**Made with ❤️ for privacy protection**

Last Updated: December 2025
