
import { Suspense } from 'react';
import './App.css'
import Countries from './components/countries/countries.jsx';

const countriesPromise = fetch('https://openapi.programming-hero.com/api/all').then(res => res.json());

function App() {

  const countryData = countriesPromise;
  return (
    
    <>
    sdf
      <Suspense fallback="Loading...">
        <Countries countryData={countryData}></Countries>
      </Suspense>
    </>
  )
}

export default App
