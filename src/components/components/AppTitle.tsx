export function AppTitle({ text = 'Rick and Morty App' }: { text: string }) {
  return <h2 className="text-2xl font-bold text-gray-800 mb-4">{text}</h2>;
}
