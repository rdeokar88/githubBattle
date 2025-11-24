import * as React from 'react';
import { getProfile } from '../util/api';

export default class PlayerInput extends React.Component {
    state = {
        username: '',
        error: ''
    };

    handleSubmit = (event) => {
        event.preventDefault();

        getProfile(this.state.username).then((data) => {
            this.setState({
                error: ''
            })
            this.props.onSubmit(this.state.username);
        }).catch((error) => {
            this.setState({
                error: error.message
            })
        })
    }

    handleChange = (event) => {
        this.setState({
            username: event.target.value
        });
    }

    render() {
        return (
            <form className="card" onSubmit={this.handleSubmit}>
                <label htmlFor="username" className="player-label">
                    {this.props.label}
                </label>
                <div className="input-row">
                    <input
                        type="text"
                        id="username"
                        placeholder="Enter github username"
                        autoComplete="off"
                        value={this.state.username}
                        onChange={this.handleChange}
                    />
                    <button
                        className="btn link"
                        type="submit"
                        disabled={!this.state.username}>
                        Submit
                    </button>
                </div>
                <span>{this.state.error}</span>
            </form>
        )
    }
}