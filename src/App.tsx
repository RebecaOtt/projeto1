import React from 'react';
import './App.css';
import { Container } from './components/container'
import { Text } from './components/Text'
import { Title } from './components/Title'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Container children={<Text />} />
        <Container children={<Title />} />

      </header>
    </div>
  );
}

export default App;
