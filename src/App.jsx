import React, { useContext } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Player from './components/Player'
import Display from './components/Display'
import { PlayerContext } from './context/PlayerContext'

const App = () => {

  const {audioRef,track} = useContext(PlayerContext);

  return (
    <Router>
      <div className='h-screen bg-black flex flex-col'>
        {/* Main content area */}
        <div className='flex flex-1 min-h-0'>
          <Sidebar />
          {/* Scrollable content container */}
          <div className='flex-1 flex flex-col min-w-0'>
            <div className='flex-1 overflow-y-auto'>
              <Display />
            </div>
          </div>
        </div>
        {/* Fixed player at bottom */}
        <Player />
        <audio ref={audioRef} src={track.file} preload='auto'></audio>
      </div>
    </Router>
  )
}

export default App