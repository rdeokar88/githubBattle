import * as React from 'react';
import PlayerInput from './PlayerInput';
import { PlayerPreview } from './PlayerPreview';
import { Link } from 'react-router-dom';

function Instruction() {
    return (
        <section className='instructions-container'>
            <h2>Instructions</h2>
            <ol>
                <li>Enter 2 playes</li>
                <li>CLick Battle</li>
                <li>See the Winner</li>
            </ol>
        </section>
    );
}


export default class Battle extends React.Component {
    state = {
            playerOne: null,
            playerTwo: null
        };

    handleSubmit = (id, player) => {
        this.setState({
            [id]: player
        })
    }

    handleReset = (id) => {
        this.setState({
            [id]: null
        })
    }

    render() {
        const { playerOne, playerTwo } = this.state;
        const disabled = !playerOne || !playerTwo;
        return (
            <main className="stack main-stack animate-in">
                <div className="split">
                    <h1>Players</h1>
                    <Link
                     to={{
                        pathname: '/results',
                        search: `?playerOne=${playerOne}&playerTwo=${playerTwo}`
                     }}
                     className={`btn primary ${disabled ? "disabled" : ""}`}>
                        Battle
                     </Link>
                </div>
                <section className="grid">
                    { playerOne === null ? 
                        <PlayerInput label="Player One" onSubmit={(player) => this.handleSubmit('playerOne', player)}/> :
                        <PlayerPreview label="Player one" onReset={() => this.handleReset("playerOne")} username={playerOne}/>
                    }
                    { playerTwo === null ? 
                        <PlayerInput label='Player Two' onSubmit={(player) => this.handleSubmit('playerTwo', player)}/> :
                        <PlayerPreview label="Player Two" onReset={() => this.handleReset("playerTwo")} username={playerTwo}/>
                    }
                </section>
                <section>
                    <Instruction />
                </section>
            </main>
        );
    }
}