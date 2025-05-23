# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## architecture used:
client/
├── public/                  # Static assets (favicon, etc.)
├── src/
│   ├── assets/              # Images, fonts, etc.
│   │   ├── images/
│   │   └── fonts/
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # Base/primitive components
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Button.test.js
│   │   │   │   ├── Button.stories.js
│   │   │   │   └── index.js
│   │   │   └── [other UI components]/
│   │   └── composite/       # Composed components
│   │       ├── DataTable/
│   │       ├── SearchForm/
│   │       └── [other composites]/
│   ├── features/            # Feature-based modules
│   │   ├── auth/            # Example feature
│   │   │   ├── components/  # Feature-specific components
│   │   │   ├── hooks/       # Feature-specific hooks
│   │   │   ├── services/    # Feature-specific API calls
│   │   │   ├── store/       # Feature-specific state
│   │   │   ├── utils/       # Feature-specific utilities
│   │   │   └── index.js     # Public API for this feature
│   │   └── [other features]/
│   ├── pages/               # Route-level page components
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Dashboard.test.js
│   │   │   └── index.js
│   │   └── [other pages]/
│   ├── routes/              # Routing configuration
│   │   ├── guards/          # Route protection components
│   │   ├── config.js        # Route definitions
│   │   └── index.js         # Router setup
│   ├── services/            # API and external services
│   │   ├── api/             # Core API setup
│   │   │   ├── client.js    # Axios/fetch instance & interceptors
│   │   │   ├── endpoints.js # API endpoints
│   │   │   └── index.js
│   │   └── [domain services]/
│   ├── store/               # Global state management (Zustand/Redux)
│   │   ├── slices/          # State domains
│   │   │   ├── auth.js
│   │   │   └── [other slices]/
│   │   ├── middleware/      # Store middleware
│   │   └── index.js         # Store setup
│   ├── hooks/               # Shared custom hooks
│   │   ├── useForm.js
│   │   ├── useFetch.js
│   │   └── [other hooks]/
│   ├── utils/               # Utility functions
│   │   ├── formatting.js    # Data formatting
│   │   ├── validation.js    # Form validation
│   │   ├── storage.js       # localStorage/sessionStorage
│   │   └── [other utils]/
│   ├── styles/              # Global styles and theming
│   │   ├── theme.js         # Theme variables
│   │   ├── globalStyles.js  # Global CSS
│   │   └── mixins.js        # Style mixins/utilities
│   ├── constants/           # App-wide constants
│   │   ├── routes.js        # Route paths
│   │   ├── errors.js        # Error messages
│   │   └── config.js        # App configuration
│   ├── App.jsx              # App component
│   └── main.jsx             # Entry point
├── mocks/                   # Mock API for development
│   ├── handlers.js
│   ├── server.js
│   └── data/
├── .eslintrc.js             # ESLint configuration
├── .prettierrc.js           # Prettier configuration
├── .storybook/              # Storybook configuration
├── index.html
├── vite.config.js
├── jest.config.js
└── package.json