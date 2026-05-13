export const getPrevQuery = (): string => {
  const stored = localStorage.getItem('previous');
  return stored ? stored : '';
};

export const setSearchQuery = (text: string): void => {
  localStorage.setItem('previous', text.trim());
};

export async function requestCharacters(
  query: string,
  setState: React.Component['setState']
) {
  setState({ isLoading: true });

  try {
    await fetch(
      `https://rickandmortyapi.com/api/character/?name=${query.trim()}`
    ).then(async (res) => {
      const value = await res.json();
      if (!res.ok) {
        if (value.error) {
          throw new Error(`Bad request - ${value.error} "${query.trim()}"`);
        } else throw new Error(`Oops ${res.statusText}`);
      }

      setState({
        results: {
          data: value,
          status: res.status,
          statusMessage: res.statusText,
        },
        error: null,
      });
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'Failed to fetch') {
      setState({
        error: 'NO INTERNET CONNECTION',
      });
    } else {
      setState({
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
    setState({
      isLoading: false,
    });
  } finally {
    setState({ query: query.trim(), isLoading: false });
  }
}
