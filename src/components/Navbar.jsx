import { useState } from 'react'
import { IoSettings } from 'react-icons/io5'

const Navbar = ({ onCopyReport, onDownloadCode, theme, onToggleTheme }) => {
  const [showSettings, setShowSettings] = useState(false);
  const [compactMode, setCompactMode] = useState(false);

  return (
    <div className='navbar relative'>
      <div className='logo'>
        <h3 className='text-[18px] font-[70px] text-[var(--blue)]'>Review My Code</h3>
      </div>
      <div className='links'>
        <a href='#'>History</a>
        <a href='#'>Documentation</a>
        <a href='#'>Account</a>
      </div>
      <div className='right'>
        <button className="trans" onClick={onCopyReport}>Copy Report</button>
        <button className="blue-btn" onClick={onDownloadCode}>Download Code</button>
        <div className='relative'>
          <button className='icon' onClick={() => setShowSettings((value) => !value)} aria-label='Open settings'>
            <IoSettings />
          </button>
          {showSettings ? (
            <div className='absolute right-0 top-12 w-64 rounded-lg border border-[var(--border-color)] bg-[#101019] p-3 shadow-lg z-20'>
              <p className='text-sm font-semibold text-white'>Settings</p>
              <label className='mt-3 flex items-center justify-between text-sm text-gray-300'>
                <span>Compact view</span>
                <input
                  type='checkbox'
                  checked={compactMode}
                  onChange={() => setCompactMode((value) => !value)}
                  className='h-4 w-4 rounded border-gray-500 bg-transparent'
                />
              </label>
              <button
                className='mt-3 flex w-full items-center justify-between rounded-md border border-[var(--border-color)] px-3 py-2 text-sm text-gray-300'
                onClick={onToggleTheme}
              >
                <span>Theme</span>
                <span className='font-semibold text-[var(--blue)]'>{theme === 'dark' ? 'Dark' : 'Light'}</span>
              </button>
              <p className='mt-3 text-xs text-gray-400'>Current mode: {compactMode ? 'Compact' : 'Default'}</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default Navbar
