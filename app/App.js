/*
  Instructions
    Utilize the props passed to Badge to finish the Badge component.
    You'll also need to pass props down another level to the child Components.
*/

/* import * as React from "react";

class Avatar extends React.Component {
  render() {
    const { name, img } = this.props;
    return <img alt={`Avatar for ${name}`} src={img} />;
  }
}

class Name extends React.Component {
  render() {
    const name = this.props.name;
    return <h1>{name}</h1>;
  }
}

class Handle extends React.Component {
  render() {
    const handle = this.props.handle;
    return <h3>@{handle}</h3>;
  }
}

class Badge extends React.Component {
  render() {
    const { user, style , addFriend} = this.props; 
    return (
      <div style={style}>
        <Avatar name={user.name} img={user.img}/>
        <div>
          <Name name={user.name}/>
          <Handle handle={user.handle}/>
          <button onClick={addFriend}>Add Friend</button>
        </div>
      </div>
    );
  }
}

export default class App extends React.Component {
  render() {
    return (
      <Badge
        user={{
          name: "Rohan Deokar",
          img: "https://avatars.githubusercontent.com/u/13358130?v=4",
          handle: "rdeokar88"
        }}
        style={{
          width: 300,
          margin: "0 auto",
          border: "1px solid var(--biege-10)",
          borderRadius: 8,
          backgroundColor: "var(--charcoal)",
          padding: 24,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          textAlign: "center"
        }}
        addFriend={() => alert("Added!")}
      />
    );
  }
} */

  /*
  Instructions
    See the comment in List
*/

import * as React from "react";

class List extends React.Component {
  render() {
    return (<ul>
        {this.props.friends.map((friend, index) => (
            <li key={index}>
                {friend}
            </li>
        ))}
    </ul>);
  }
}

export default function App() {
  return <List friends={["Mikenzi", "Cash", "Steven", "Kimmy", "Doug"]} />;
}
