# EY AI Use Case Submission App

A modern web application for EY employees to submit their AI use case ideas. Built with React and Vite.

![EY AI Use Case Form](https://img.shields.io/badge/EY-AI%20Use%20Cases-ffe600?style=for-the-badge)

## Features

- **Title Input**: Simple text field for use case title
- **Rich Text Editor**: Full formatting support for detailed use case descriptions
  - Bold, italic, underline, strikethrough
  - Headers (H1, H2, H3)
  - Ordered and unordered lists
  - Links
  - Minimum 100 words validation with live word count
- **Use Case Type Selector**: Visual selection between Internal and External use cases
  - Internal: For EY internal operations and employee productivity
  - External: For client-facing solutions and services
- **Form Validation**: Real-time validation with helpful error messages
- **Success State**: Confirmation screen after successful submission

## Tech Stack

- **React 19** - UI Framework
- **Vite** - Build tool and development server
- **React Quill** - Rich text editor
- **Lucide React** - Beautiful icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
cd ai-use-case-app

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
ai-use-case-app/
├── public/
│   └── ey-logo.svg        # EY favicon
├── src/
│   ├── App.jsx            # Main application component
│   ├── App.css            # Component styles
│   ├── index.css          # Global styles & Quill customization
│   └── main.jsx           # React entry point
├── index.html             # HTML template
└── package.json           # Dependencies and scripts
```

## Design

The app follows EY's brand guidelines:
- **Primary Yellow**: #ffe600
- **Primary Black**: #2e2e38
- **Clean, modern UI** with subtle animations
- **Fully responsive** design for all screen sizes

## Usage

1. Enter a descriptive title for your AI use case
2. Write a detailed description (minimum 100 words) using the rich text editor
3. Select whether the use case is Internal or External
4. Click "Submit Use Case"

## License

© 2024 EY. All rights reserved.
