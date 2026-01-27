import './App.css'
import { List } from "./Components/CharacterList";
import { Card } from "./Components/CharacterCard";
import { Info } from "./Components/CharacterInfo";
import React from 'react';

const characters = [
  {
    id: 1,
    name: "Люк",
    age: 18,
    power: "Сила"
  },
  {
    id: 2,
    name: "Лея",
    age: 19,
    power: "Лідерство"
  },
  {
    id: 3,
    name: "Хан",
    age: 25,
    power: "Хитрість"
  }
];

class App extends React.Component {
  state = {
    activeCharacterId: ''
  }
  render(){
    return (
    <>
      <List data={characters}/>
    </>
  )
  }
}

export default App
