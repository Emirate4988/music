import React from 'react';
import Song from './components/Song';
import SongDetail from './components/SongDetail';
import HomePage from '../pages/home';
import MusicPage from '../pages/Music';
import { BrowserRouter, Route, Routes } from 'react-router-dom';




function App(){
  return(
    <>
      <Routes>
        <Route path='/home' element={<HomePage/>}/>
        <Route path ='/song/details/:id' element={<Song/>}/>
        <Route path='/music' element={<MusicPage/>}/>

        <Route path='/songdetail/details/:id' element={<SongDetail/>}/>

      </Routes>
    </>    
  )
}
export default App
