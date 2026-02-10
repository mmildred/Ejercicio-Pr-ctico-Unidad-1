function CounterButton({ count, incrementar }) {
  return (
    <button onClick={incrementar}>
      Contador: {count}
    </button>
  );
}

export default CounterButton;
