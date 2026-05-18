export function Indicator({ style }: { style: string }) {
  const statusIndicator = style.toLowerCase();
  return (
    <span
      className={`size-[20px] rounded-full p-0 self-center`}
      style={{
        backgroundColor:
          statusIndicator === 'dead'
            ? '#ef4444'
            : statusIndicator === 'alive'
              ? '#22c55e'
              : '#6b7280',
      }}
    ></span>
  );
}
