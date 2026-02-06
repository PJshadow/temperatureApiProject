# Temperature API Project

A simple Node.js application that fetches real-time temperature data for Palma de Mallorca Airport (Aemet Station) and displays it on a web page.

## Features

- Fetches live weather data from the OceanDrivers API.
- Renders the temperature using EJS templates.
- Built with Express.js for a lightweight server.

## Prerequisites

Before you begin, ensure you have met the following requirements:

- **Node.js**: You need to have Node.js installed on your machine.

## Installation

1.  **Clone the repository** or download the source code.

2.  **Install dependencies**:
    Navigate to the project directory in your terminal and run:

    ```bash
    npm install
    ```

## Usage

1.  **Start the server**:

    ```bash
    node index.js
    ```

    *Note: The server runs on port 3000 by default.*

2.  **Access the application**:
    Open your web browser and execute the following URL:

    ```
    http://localhost:3000
    ```

    You should see the current temperature displayed on the page.

## API Reference

This project uses the OceanDrivers API to fetch weather data.

-   **Endpoint**: `https://api.oceandrivers.com:443/v1.0/getAemetStation/aeropuertopalma/lastdata/`
-   **Method**: `GET`
-   **Data Point**: `TEMPERATURE`

## Technologies Used

-   [Node.js](https://nodejs.org/) - JavaScript runtime environment.
-   [Express](https://expressjs.com/) - Web framework for Node.js.
-   [Axios](https://axios-http.com/) - Promise based HTTP client for the browser and node.js.
-   [EJS](https://ejs.co/) - Embedded JavaScript templating.
