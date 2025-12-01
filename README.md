# Electron Notizblock

A simple notepad application developed with Electron.

## 📝 Description

Electron Notizblock is a cross-platform desktop application for creating and editing notes. The app was built with Electron and offers a modern, user-friendly interface.

## 🚀 Features

- Simple and intuitive user interface
- Cross-platform (Windows, macOS, Linux)
- Modern Electron architecture
- Automatic packaging and distribution

## 🛠️ Installation

### Prerequisites

- Node.js (Version 16 or higher)
- npm (installed with Node.js)
- Electron CLI (install globally with `npm install -g electron`)

### Setting up Development Environment

1. Clone or download the repository
2. Navigate to the project directory:
   ```bash
   cd electron_notizblock
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## 🎮 Usage

### Development

Start the application in development mode:
```bash
npm start
```

### Build

Create an executable version of the app:
```bash
npm run make
```

The created files are located in the `out/make` folder.

### Additional Commands

- **Package:** `npm run package` - Creates a package without installer
- **Lint:** `npm run lint` - Code quality check (not yet configured)
- **Publish:** `npm run publish` - Publish the app

## 📁 Project Structure

```
electron_notizblock/
├── src/
│   ├── index.html      # Main HTML file
│   ├── index.js        # Main Electron process
│   ├── index.css       # Styling
│   └── preload.js      # Preload script for secure communication
├── package.json        # Project configuration
├── forge.config.js     # Electron Forge configuration
└── README.md          # This file
```

## 🔧 Technologies

- **Electron** (v39.2.4) - Desktop app framework
- **Electron Forge** (v7.10.2) - Build tools and packaging
- **Node.js** - JavaScript runtime
- **HTML/CSS/JavaScript** - Frontend technologies

## 👨‍💻 Author

**b-rich-dev**
- Email: eugen.birich@gmail.com

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please create a pull request or open an issue for suggestions.

## 📝 Notes

- The app uses Electron Forge for the build system
- Squirrel is used as the default installer for Windows
- DevTools are disabled in the production version