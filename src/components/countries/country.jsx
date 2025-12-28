import React, { useState } from "react";
import './country.css';

const Country = ({country, handleVisitedCountry, handleVisitedFlag}) => {
    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        setVisited(!visited);
        handleVisitedCountry(country);
    }
    const handleVisitedFlagM = () => {
        handleVisitedFlag(country);
    }

    return (
    <>
        <li className={`country ${visited ? 'visited' : ''}`}>
            <img src={country.flags.flags.png} alt="" />
            <h3> {country.name.common} </h3> 
            <p>{country.area.area} {country.area.area > 300000 ? "Big Country": "Small Country"}</p>
            <button onClick={handleVisited}>{visited? "Visited" : "Not Visited"}</button>
            <button onClick={()=> handleVisitedFlagM()}>Add Visited Flag</button>
        </li>
    </>
  ) 
}

export default Country;