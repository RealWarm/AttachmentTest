# Overview

This is a Korean attachment style psychology test web application that helps users identify their dominant attachment pattern among four types: secure, anxious-preoccupied, dismissive-avoidant, and fearful-avoidant. The application presents users with a series of questions, calculates scores based on their responses, and provides detailed results including characteristics, relationship behaviors, strengths, weaknesses, and compatibility information.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Pure JavaScript SPA**: Single-page application using vanilla JavaScript without frameworks
- **Progressive Display**: Three main screens (start, test, result) managed through DOM manipulation
- **Responsive Design**: Bootstrap-based styling with custom CSS for mobile-friendly interface
- **State Management**: Simple global variables to track test progress, answers, and scores

## Data Structure
- **Question-Based Scoring**: Each question maps to one of four attachment types (secure, anxious, avoidant, fearful)
- **JSON Data Files**: Questions and results stored in separate JSON files for easy content management
- **Score Calculation**: Accumulative scoring system that determines dominant attachment type
- **Detailed Results**: Comprehensive result profiles including characteristics, behaviors, and relationship advice

## User Interface Design
- **Multi-Step Process**: Start screen → Question sequence → Results display
- **Progress Tracking**: Visual progress bar and question counter
- **Interactive Elements**: Clickable answer buttons with hover effects and selection states
- **Pink Theme**: Consistent color scheme using CSS custom properties

## Content Management
- **Modular Data**: Questions and results separated into JSON files for easy updates
- **Korean Language**: All content localized for Korean users
- **Rich Result Profiles**: Detailed personality insights, strengths, weaknesses, and compatibility information
- **Educational Content**: Background information on attachment theory included in assets

# External Dependencies

## Frontend Libraries
- **Bootstrap**: CSS framework for responsive layout and styling components
- **Custom CSS**: Additional styling for animations, hover effects, and brand colors

## Data Sources
- **Local JSON Files**: All questions and results data stored locally in `/data/` directory
- **Static Assets**: Educational content and documentation stored in `/attached_assets/`

## Browser APIs
- **Fetch API**: Used for loading JSON data files asynchronously
- **DOM API**: For dynamic content manipulation and user interaction handling
- **Local Storage**: Potential for storing user progress (implementation pending)

Note: This is a client-side only application with no backend server, database, or external API dependencies. All functionality runs entirely in the browser using static files.