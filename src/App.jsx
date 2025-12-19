import React, { Component } from 'react';
import CompteurLifeCycle from './CompteurLifeCycle'; // On importe le fichier

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      montrerCompteur: true // Par défaut, le compteur est là
    };
  }

  basculerCompteur = () => {
    this.setState({ montrerCompteur: !this.state.montrerCompteur });
  };

  render() {
    return (
      <div className="App" style={{ textAlign: 'center', padding: '50px' }}>
        <h1>Démonstration Cycle de Vie</h1>
        
        {/* Le bouton pour Monter / Démonter */}
        <button 
          onClick={this.basculerCompteur}
          style={{ padding: '10px 20px', fontSize: '16px', marginBottom: '20px', cursor: 'pointer' }}
        >
          {this.state.montrerCompteur ? 'Cacher (Démonter)' : 'Afficher (Monter)'}
        </button>

        <hr />

        {/* Condition : Si true, on affiche le compteur (MOUNT). Si false, on l'enlève (UNMOUNT) */}
        {this.state.montrerCompteur && <CompteurLifeCycle />}
      
      </div>
    );
  
    
  }
}

export default App;