import React, { use } from "react";
import Country from "./country.jsx";
import { useState } from "react";

export default function Countries({countryData}) {
    const countries = use(countryData);
    const countryList = countries.countries;
    console.log(countryList);

    const [visitedCountries, setVisitedCountries] = useState([]); 
    const [visitedFlag, setVisitedFlag] = useState([]);

    const handleVisitedCountry = (country) => {
      console.log('Handle Visited Country', country);
      setVisitedCountries([...visitedCountries, country]);
    }

    const handleVisitedFlag = (country) => {
      setVisitedFlag([...visitedFlag, country]);
    }

  return (
    <>
        <h1>Countries Loaded: {countryList.length}</h1>
        <h5>Visited Countries: {visitedCountries.length}</h5>
        <h5>Visited Flags: {visitedFlag.length}</h5>
        <div>
          {visitedFlag.map((flag, index) => (
            <img key={index} src={flag.flags.flags.png} alt={flag.name.common} width="50" />
          ) )}
        </div>
        <ul className="country_hd">
            {countryList.map(country => 
              <Country key={country.cca3.cca3} country={country} handleVisitedCountry={handleVisitedCountry} handleVisitedFlag={handleVisitedFlag}></Country>
              
              )
            }
        </ul>
    </>
  )
}