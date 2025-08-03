import React from "react";

function Details({ name, age, profession }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>
        Profession: {profession ? profession.toUpperCase() : "Unknown"}
      </p>{" "}
      {/* This will crash if undefined */}
    </div>
  );
}

export default Details;

/*bugged code*/

//import React from 'react';

//function Details({ name, age, profession }) {
// return (
//  <div>
//    <h2>{name}</h2>
//    <p>Age: {age}</p>
//    <p>Profession: {profession.toUpperCase()}</p> {/
//  </div>
// );
//}

//export default Details;
