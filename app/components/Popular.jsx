import * as React from 'react';
import PropTypes from 'prop-types';
import { fetchPopularRepos } from '../util/api';
import Table from './Table';

LanguagesNav.propTypes = {
    selected: PropTypes.string.isRequired,
    onUpdateSelected: PropTypes.func.isRequired
}
/*
    Above code is deprecated since React 19
*/

function LanguagesNav({ selected, onUpdateSelected }) {
    const langs = ['All', 'Ruby', 'Javascript', 'Python', 'CSS', 'Java'];
    return <select onChange={(event) => onUpdateSelected(event.target.value)}
        selected={selected}>
        {langs.map((lang) => (
            <option key={lang} value={lang}>{lang}</option>
        ))}
    </select>;
}
export default class Popular extends React.Component {
    state = {
        selectedLang: 'All',
        repos: null,
        errors: null
    };

    updateLang = (lang) => {
        this.setState({
            selectedLang: lang,
            errors: null
        })

        fetchPopularRepos(lang)
            .then((data) => {
                this.setState({
                    repos: data,
                    errors: null
                })
            }).catch((error) => {
                console.warn("Error fetching repos: ", error);
                this.setState({
                    errors: error,
                    repos: null
                })
            })
    };

    componentDidMount() {
        this.updateLang(this.state.selectedLang);
    }

    render() {
        let { selectedLang, repos, errors } = this.state;
        return (
            <main className="stack main-stack animate-in">
                <div className="split">
                    <h1>Popular</h1>
                    <LanguagesNav
                        selected={selectedLang}
                        onUpdateSelected={this.updateLang}
                    />
                </div>

                {errors && <p className="text-center error">{errors}</p>}

                {repos && <Table repos={repos} />}
            </main>
        );
    }
}