import React, { Component, useEffect } from 'react';

class CompteurLifeCycle extends Component {
  constructor(props) {
    super(props);
    this.state = {
      secondes: 0
    };
  }

  // 1. MOUNT : DÉMARRAGE
  // Dès que le composant apparaît, on lance le chrono (setInterval)
  componentDidMount() {
    console.log("🟢 Le composant est Monté : Démarrage du chrono.");
    
    // On stocke l'ID du timer dans "this.timerID" pour pouvoir l'arrêter plus tard
    this.timerID = setInterval(() => {
      this.setState({ secondes: this.state.secondes + 1 });
    }, 1000);
  }

  // 2. UPDATE : RÉACTION
  // À chaque fois que le state change, on fait une action visible (ici, changer le titre de l'onglet)
  componentDidUpdate(prevProps, prevState) {
    console.log("🟠 Le composant s'est mis à jour : " + this.state.secondes);
    
    // Exemple d'effet secondaire : on change le titre de la page web
    document.title = `Compteur : ${this.state.secondes}`;
  }

  // 3. UNMOUNT : NETTOYAGE
  // Très important ! Si on supprime le composant, il faut arrêter le chrono.
  // Sinon, il continue de tourner en mémoire et provoque des erreurs.
  componentWillUnmount() {
    console.log("🔴 Le composant va être démonté : Arrêt du chrono.");
    
    // On arrête le timer créé dans le componentDidMount
    clearInterval(this.timerID);
    
    // On remet le titre de la page à la normale
    document.title = "React App"; 
  }

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '20px', border: '2px solid #333', padding: '20px' }}>
        <h2>Chronomètre</h2>
        <p style={{ fontSize: '40px', fontWeight: 'bold', color: 'blue' }}>
          {this.state.secondes}
        </p>
        <p>Regardez l'onglet de votre navigateur ! ⬆️</p>
      </div>
    );
  }
}

export default CompteurLifeCycle;

