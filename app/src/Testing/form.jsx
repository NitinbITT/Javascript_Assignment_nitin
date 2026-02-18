const Form = ({ uid, password }) => {
  return (
    <>
      <form>
        <input type="text" value={uid}  />
        <input type="text" value={password}  />
      </form>

      <div data-testid="uid">{uid}</div>
      <div data-testid="password">{password}</div>
    </>
  );
};

export default Form;
