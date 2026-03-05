function Token() {

  const tokenNumber = Math.floor(Math.random() * 1000);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>🎉 Order Confirmed</h2>
      <h1>Token No: {tokenNumber}</h1>
      <p>Please wait for your order...</p>
    </div>
  );
}

export default Token;