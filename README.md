# NovaWell Hub – Productive and Wellness WeChat Mini Program

NovaWell Hub is a WeChat Mini Program developed as an academic project to demonstrate interactive user interfaces and native WeChat Mini Program components. It combines productivity and wellness-related interface elements, including environment-control sliders, progress indicators, wellness tips, activity displays, and custom interactive buttons.

The project is also shared as an educational reference for students who want to explore WeChat Mini Program development, understand its page structure, and learn how different interface components can be implemented.

## Table of Contents

- [Project Overview](#project-overview)
- [Project Objectives](#project-objectives)
- [Features](#features)
- [WeChat Mini Program Components Demonstrated](#wechat-mini-program-components-demonstrated)
- [Technology Stack](#technology-stack)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Application Pages](#application-pages)
- [Data Storage and Authentication](#data-storage-and-authentication)
- [Permissions and External Services](#permissions-and-external-services)
- [Known Limitations](#known-limitations)
- [Educational Use](#educational-use)
- [Author](#author)

## Project Overview

NovaWell Hub provides a simple interface for exploring productivity and wellness-related features within a WeChat Mini Program.

The application includes a welcome screen, a login and registration interface, a dashboard, a controls page, an actions page, and a user profile page.

The Dashboard presents environment-control sliders and wellness progress indicators. The Controls page demonstrates interactive WeChat components such as swiper, scroll-view, and movable-view. The Actions page demonstrates different button styles and touch effects.

The project uses native WeChat Mini Program technologies and is organized into separate page and component directories.

## Project Objectives

The main objectives of this project are:

- To develop a functional WeChat Mini Program interface.
- To demonstrate the use of native WeChat Mini Program components.
- To implement different slider and progress indicator styles.
- To create interactive buttons with different visual effects.
- To demonstrate page navigation and tab-bar configuration.
- To implement a basic local registration and login demonstration.
- To provide an example project for students learning Mini Program development.

## Features

### 1. Welcome and User Authentication

- Welcome screen with automatic navigation.
- Login interface.
- Registration interface.
- Basic input validation.
- Local storage of demonstration account information.
- Login and logout functionality.

### 2. Dashboard

The Dashboard provides the main application interface.

It includes:

- Personalized welcome message.
- Custom navigation bar.
- Hamburger menu drawer.
- User profile navigation.
- Logout option.
- Environment-control section.
- Wellness progress section.

**Environment-control sliders:**

1. Default brightness slider.
2. Custom-color warmth slider.
3. Stepped slider with a step value of 10.
4. Disabled slider.

**Wellness progress indicators:**

1. Daily steps progress bar.
2. Focus time progress bar.
3. Calories progress bar with percentage information.
4. Hydration progress bar with a thicker appearance.

### 3. Controls

The Controls page demonstrates additional interactive Mini Program components.

- **Swiper:** Displays rotating wellness tips.
- **Scroll-view:** Displays a vertically scrollable recent-activity list.
- **Movable-view:** Provides a draggable interface element inside a movable area.

The wellness tips include hydration, taking breaks, and daily stretching.

### 4. Actions

The Actions page demonstrates three custom button styles:

- Solid button with a hover effect.
- Outline button with a JavaScript-controlled touch effect.
- Gradient button with a hover effect.

The buttons display the project author's student information as part of the academic interface demonstration.

### 5. User Profile

- Displays the currently stored username.
- Generates a profile initial from the username.
- Provides a logout option.
- Returns the user to the login page after logout.

## WeChat Mini Program Components Demonstrated

| Component | Purpose |
|---|---|
| `view` | Creates page layout containers. |
| `text` | Displays text content. |
| `button` | Creates interactive buttons. |
| `slider` | Demonstrates different slider configurations. |
| `progress` | Displays wellness progress indicators. |
| `swiper` | Displays rotating wellness tips. |
| `swiper-item` | Defines individual swiper slides. |
| `scroll-view` | Provides scrollable content. |
| `movable-area` | Defines the movement boundary. |
| `movable-view` | Creates a draggable element. |

Other Mini Program features demonstrated include page navigation, tab-bar configuration, event handling, local storage, and reusable components.

## Technology Stack

| Technology | Purpose |
|---|---|
| WXML | Page structure and UI elements. |
| WXSS | Styling and layout. |
| JavaScript | Application logic and event handling. |
| JSON | Page and application configuration. |
| WeChat Mini Program APIs | Navigation, local storage, and device information. |
| WeChat Developer Tools | Development, compilation, and testing. |

## Requirements

Install the following software separately before running the project:

1. **WeChat Developer Tools** – Required to open, compile, preview, and debug the Mini Program.
2. **A Windows, macOS, or supported development environment** – To run WeChat Developer Tools.
3. **A WeChat account** – Useful for testing and previewing the Mini Program on a mobile device.

Download WeChat Developer Tools from the official website:

https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html

No separate Node.js installation or external database server is required for the current project implementation.

## Getting Started

### Step 1: Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/abheetha-isuru/NovaWell-Hub-WeChat-Mini-Program.git
```

Alternatively, download the repository as a ZIP file from GitHub and extract it.

### Step 2: Open WeChat Developer Tools

1. Install and launch WeChat Developer Tools.
2. Select the option to open an existing Mini Program project.
3. Select the project folder containing `app.js`, `app.json`, and `project.config.json`.
4. Allow the development tools to load the project.

### Step 3: Configure the AppID

The included project configuration uses:

```json
"appid": "touristappid"
```

This is a development placeholder.

For personal testing, use the development options supported by your WeChat Developer Tools installation. For official preview, upload, or deployment, configure an eligible Mini Program AppID that you are authorized to use.

Do not publish personal AppIDs, private configuration values, or account credentials in a public repository.

### Step 4: Compile and Run

1. Open the project in WeChat Developer Tools.
2. Wait for the project to load.
3. Click **Compile**.
4. Use the simulator to explore the application.
5. Test the different pages and interactive components.

For mobile testing, use the preview functionality in WeChat Developer Tools where supported.

## Project Structure

```text
NovaWell-Hub-WeChat-Mini-Program/
│
├── components/
│   └── navigation-bar/
│       ├── navigation-bar.js
│       ├── navigation-bar.json
│       ├── navigation-bar.wxml
│       └── navigation-bar.wxss
│
├── images/
│   ├── buttons.png
│   ├── buttons-active.png
│   ├── home.png
│   ├── home-active.png
│   ├── views.png
│   └── views-active.png
│
├── pages/
│   ├── welcome/
│   │   ├── welcome.js
│   │   ├── welcome.json
│   │   ├── welcome.wxml
│   │   └── welcome.wxss
│   │
│   ├── login/
│   │   ├── login.js
│   │   ├── login.json
│   │   ├── login.wxml
│   │   └── login.wxss
│   │
│   ├── home-karandana/
│   │   ├── home-karandana.js
│   │   ├── home-karandana.json
│   │   ├── home-karandana.wxml
│   │   └── home-karandana.wxss
│   │
│   ├── views-karandana/
│   │   ├── views-karandana.js
│   │   ├── views-karandana.json
│   │   ├── views-karandana.wxml
│   │   └── views-karandana.wxss
│   │
│   ├── buttons-karandana/
│   │   ├── buttons-karandana.js
│   │   ├── buttons-karandana.json
│   │   ├── buttons-karandana.wxml
│   │   └── buttons-karandana.wxss
│   │
│   └── profile/
│       ├── profile.js
│       ├── profile.json
│       ├── profile.wxml
│       └── profile.wxss
│
├── .eslintrc.js
├── app.js
├── app.json
├── app.wxss
├── project.config.json
├── project.private.config.json
├── sitemap.json
└── README.md
```

## Application Pages

| Page | Description |
|---|---|
| Welcome | Initial screen and automatic navigation. |
| Login | Login and registration interface. |
| Dashboard | Sliders, progress indicators, and navigation drawer. |
| Controls | Wellness swiper, activity list, and draggable component. |
| Actions | Solid, outline, and gradient button demonstrations. |
| Profile | Displays the current username and logout functionality. |

The application uses three main tab-bar sections:

- **Dashboard**
- **Controls**
- **Actions**

## Data Storage and Authentication

The current project uses the WeChat Mini Program local storage API.

The registration page stores demonstration account information using `wx.setStorageSync()`. The login page checks the entered credentials against the locally stored account information.

The current user session is also stored locally and can be removed during logout.

**Important:** This is a basic educational authentication demonstration, not a secure production authentication system. The current implementation stores the demonstration password in local storage and does not use a backend authentication service, server-side password hashing, or a remote database.

Do not use real or sensitive passwords with this demonstration implementation.

## Permissions and External Services

The current project does not require a remote database, third-party API credentials, or an external authentication service to run its main demonstration features.

The application uses built-in WeChat Mini Program APIs for:

- Local data storage.
- Page navigation.
- Window and device information.
- User-interface interactions.

The project does not currently implement a production backend or external service integration.

## Known Limitations

- Authentication is implemented locally for demonstration purposes.
- User information is not synchronized with a remote server.
- Dashboard sliders demonstrate interface interaction and do not control actual physical devices.
- Wellness progress values are demonstration values rather than measurements from real sensors or health devices.
- The recent-activity list contains sample content.
- The draggable control is a UI demonstration and is not connected to a real smart-home device.
- A valid authorized Mini Program AppID may be required for official preview, upload, and deployment.
- The project is an academic demonstration and is not intended to be treated as a production-ready wellness or authentication platform.

## Educational Use

This repository is shared to help students learn and explore native WeChat Mini Program development.

Students are welcome to:

- Download and study the source code.
- Explore the WXML, WXSS, JavaScript, and JSON files.
- Learn how the different Mini Program components work.
- Modify the interface and experiment with additional features.
- Use the project as a learning reference when developing their own applications.

**Academic integrity:** Students should understand the implementation, make their own contributions, and follow their institution's academic rules. This project should not be submitted as someone else's work or presented as an independently developed project without meaningful changes and proper acknowledgment.

## Author

**Abheetha Isuru**

GitHub: https://github.com/abheetha-isuru

Project Repository: https://github.com/abheetha-isuru/NovaWell-Hub-WeChat-Mini-Program

---

*Developed as an academic project and shared as an educational reference for WeChat Mini Program development.*