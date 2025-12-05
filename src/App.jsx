import React, { useState } from 'react';
import './App.css';

function App() {
  const opcoes = ['✊', '🤚', '✌️']; // Emojis para pedra, papel e tesoura
  const [escolhaJogador, setEscolhaJogador] = useState(null);
  const [escolhaPC, setEscolhaPC] = useState(null);
  const [resultado, setResultado] = useState('');

  const regras = {
    '✊': '✌️', // Pedra ganha de Tesoura
    '✌️': '🤚', // Tesoura ganha de Papel
    '🤚': '✊', // Papel ganha de Pedra
  };

  const jogar = (escolha) => {
    const escolhaComputador = opcoes[Math.floor(Math.random() * 3)];
    setEscolhaJogador(escolha);
    setEscolhaPC(escolhaComputador);

    // Determina o resultado da partida
    if (escolha === escolhaComputador) {
      setResultado('Empate!');
    } else if (regras[escolha] === escolhaComputador) {
      setResultado('Você ganhou!');
    } else {
      setResultado('Você perdeu!');
    }
  };

  const reiniciar = () => {
    setEscolhaJogador(null);
    setEscolhaPC(null);
    setResultado('');
  };

  return (
    <div className="App">
      <h1>Jogo Jokenpô</h1>
      <div>
        <button onClick={() => jogar('✊')}>Pedra ✊</button>
        <button onClick={() => jogar('🤚')}>Papel 🤚</button>
        <button onClick={() => jogar('✌️')}>Tesoura ✌️</button>
      </div>
      <div>
        <h2>Escolha do Jogador: {escolhaJogador}</h2>
        <h2>Escolha do PC: {escolhaPC}</h2>
        <h2>Resultado: {resultado}</h2>
      </div>
      <button onClick={reiniciar}>Reiniciar Partida</button>
    </div>
  );
}

export default App;
