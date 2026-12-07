import { CONFIG } from '../config.js'
import Logo from './Logo.jsx'

const LINKS = [['LAUNCH', '#launch'], ['LORE', '#lore'], ['TOKENOMICS', '#tokenomics'], ['ROADMAP', '#roadmap'], ['COMMUNITY', '#community']]

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <a href="#hero"><Logo /></a>
        <ul>{LINKS.map(([n, h]) => <li key={h}><a href={h}>{n}</a></li>)}</ul>
        <a className="btn main" href={CONFIG.x} target="_blank" rel="noopener noreferrer" style={{ padding: '10px 20px' }}>JOIN</a>
      </div>
    </nav>
  )
}
