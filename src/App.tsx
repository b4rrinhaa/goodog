import { useState } from 'react';
import './App.css'
import PhotosCard from './components/PhotosCard';
import SearchBar from './components/SearchBar';

function App() {
  const[image, setImage] =useState<string>("");

  return (
    <div>
      <h1>GooDog</h1>
      <SearchBar setImage={setImage}/>

      <section>
        <PhotosCard  image={image} />
      </section>
    </div>
  )
}

export default App
