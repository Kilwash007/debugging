import React, { Component } from "react";
import Details from "./Details";

class Profile extends Component {
  constructor() {
    super();
    this.state = {
      fullName: "Joshua Kilwanda",
      age: 30,
      profession: "Software Engineer",
    };
  }

  render() {
    return (
      <div>
        <Details
          name={this.state.fullName}
          age={this.state.age}
          profession={this.state.profession}
        />
      </div>
    );
  }
}

export default Profile;

//Buggy code//

//import React, { Component } from 'react';
//import Details from './Details';

//class Profile extends Component {
//constructor() {
//super();
// this.state = {
//fullName: "", // Should have a default
//age: 0,
// profession: undefined, // Bad default
//  };
// }

//render() {
// return (
//<div>
//<Details
// name={this.state.fullName}
// age={this.state.age}
// Forgot to pass profession
//  />
//</div>
//  );
// }
//}

//export default Profile;//
