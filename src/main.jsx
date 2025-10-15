import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ThemContextProvider from './context/useTheme.jsx'
import LanguageContextProvider from './context/useLanguage.jsx'

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<ThemContextProvider>
			<LanguageContextProvider>
				<App />
			</LanguageContextProvider>
		</ThemContextProvider>
	</StrictMode>
)
