import memeLogo from '../assets/meme-logo.png'

export default function Header() {
  return (
    <header className='header'>
      <nav className="header__nav">
        <img src={memeLogo} alt="funny image" className="header__img" />
        <span className="header__logo-text">Fun Meme Generator</span>
      </nav>
    </header>
  )
}