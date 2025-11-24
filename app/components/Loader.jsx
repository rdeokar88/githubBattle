import * as React from 'react';

const styles = {
    fontSize: "14px",
    position: "absolute",
    left: "0",
    right: "0",
    marginTop: "20px",
    textAlign: "center"
}

class Delayed extends React.Component {
    state = {
        show: false
    }

    static defaultProps = {
        wait: 300
    };
    componentDidMount() {
        this.timeout = window.setTimeout(() => {
            this.setState({
                show: true
            })
        }, this.props.wait)
    }

    componentWillUnmount() {
        window.clearTimeout(this.timeout);
    }

    render() {
        return this.state.show ? this.props.children : null;
    }
}


export default class Loader extends React.Component {
    state = {
        content: this.props.text
    };

    static defaultProps = {
        content: 'Loading',
        speed: 300
    }

    componentDidMount() {
        const { speed, text } = this.props;

        this.interval = window.setInterval(() => {
            this.state.content === text + ' ...'
                ? this.setState({ content: text })
                : this.setState(({ content }) => ({ content: content + '.' }))
        }, speed);
    }

    componentWillUnmount() {
        window.clearInterval(this.interval);
    }

    render() {
        return (
            <Delayed>
                <p style={styles}>{this.state.content}</p>
            </Delayed>
        )
    }
}