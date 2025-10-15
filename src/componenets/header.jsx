// import { useContext } from 'react'
// import { ThemeContext } from '../context/useTheme'
// import './header.css'
// import { LanguageContext } from '../context/useLanguage'

// const Header = () => {
// 	const { theme, toggleTheme } = useContext(ThemeContext)
// 	const { lang, toggleLanguage } = useContext(LanguageContext)

// 	let backgroundColor = theme === 'light' ? '#fff' : '#333'
// 	// let color = theme === 'light' ? '#000' : '#fff'

// 	let language = lang === 'uz' ? "Salom do'stim" : 'Привет друг'

// 	return (
// 		<header style={{ backgroundColor: backgroundColor }}>
// 			<div className='container'>
// 				<div className='content'>
// 					<a href='' className='logo'>
// 						logo
// 					</a>

// 					<nav>
// 						<a href=''>{language}</a>
// 						<a href=''>Salom do'stim</a>
// 					</nav>
// 					<select onClick={toggleLanguage}>
// 						<option value='rus'>Русский</option>
// 						<option value='en'>English</option>
// 					</select>
// 				</div>
// 				<button onClick={toggleTheme}>{theme}</button>
// 				{/* <button onClick={toggleLanguage}>{lang}</button> */}
// 			</div>
// 		</header>
// 	)
// }

// export default Header

import { useContext } from 'react'
import { ThemeContext } from '../context/useTheme'
import { LanguageContext } from '../context/useLanguage'
import './header.css'

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { lang, setLang } = useContext(LanguageContext)

  const backgroundColor = theme === 'light' ? '#fff' : '#333'
  const color = theme === 'light' ? '#000' : '#fff'

  const text =
    lang === 'rus' ? 'Привет друг' :
    lang === 'en' ? 'Hello friend' :
    'Salom do\'stim'

  const handleLanguageChange = (e) => {
    setLang(e.target.value)
  }

  return (
    <header style={{ backgroundColor, color, padding: '10px' }}>
      <div className='container'>
        <div className='content'>
          <a href='#' className='logo'>logo</a>

          <nav>
            <a href='#'>{text}</a>
          </nav>

          <select value={lang} onChange={handleLanguageChange}>
            <option value='rus'>Русский</option>
            <option value='en'>English</option>
            <option value='uz'>O'zbekcha</option>
          </select>

          <button onClick={toggleTheme}>{theme}</button>
        </div>
      </div>
    </header>
  )
}

export default Header
