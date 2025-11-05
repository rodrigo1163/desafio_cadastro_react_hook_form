import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
    :root {
        --white: #FFFFFF;
    --primary: #1E88E5;
    --primary-dark: #1565C0;
    --secondary: #F9A825;
    --background: #F5F7FA;
    --surface: #FFFFFF;
    --text-main: #212121;
    --text-light: #757575;
    --error: #D32F2F;
    --success: #388E3C;
    --border: #E0E0E0;
    }

    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body, input, textarea, button {
        font-family: '', sans-serif;
        font-weight: 400;
        font-size: 1rem;
    }
    body {
        background: var(--background);
    }

`;
