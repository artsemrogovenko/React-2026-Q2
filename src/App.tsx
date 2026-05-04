import './App.css';
import React from 'react';
import { Controls } from './controls/Controls';
import { Results } from './results/Results';
import { type ApiResponse, type Character, type Info } from 'rickmortyapi';
import { getPrevQuery, requestCharacters } from './api/utils';

type AppProps = Record<string, never>;

interface AppState {
  results: ApiResponse<Info<Character[]>> | null;
  isLoading: boolean;
  error: string | null;
  query: string;
  fall: boolean;
}

class App extends React.Component<AppProps, AppState> {
  state: AppState = {
    results: null,
    isLoading: false,
    error: null,
    query: '',
    fall: false,
  };

  async componentDidMount() {
    await this.requestCharacter(getPrevQuery().trim());
  }

  async requestCharacter(query: string): Promise<void> {
    this.resetError();
    await requestCharacters(query, this.setState.bind(this));
  }

  resetError() {
    this.setState({ error: null });
  }

  render() {
    const { results, isLoading, error } = this.state;
    if (this.state.fall) {
      throw new Error('Return to home page?');
    }
    return (
      <div className="flex flex-col p-4 max-w-2xl mx-auto border-2 border-b-blue-900 gap-[20px]">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Rick and Morty App
        </h2>
        <Controls onSubmit={this.requestCharacter.bind(this)} />
        <Results
          data={results && results.data}
          error={error}
          loading={isLoading}
        />
        <button
          onClick={() => {
            this.setState({ fall: true });
          }}
          className="mt-4 px-4 py-2 rounded"
        >
          Error Button
        </button>
      </div>
    );
  }
}

export default App;
