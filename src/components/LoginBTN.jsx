function LoginBTN() {
  function handleLogin() {
    alert('Checked in Login !!');
  }
  return (
    <button
      class="px-4 py-2 bg-blue-500 text-white rounded"
      onClick={handleLogin}
    >
      Login
    </button>
  );
}

export default LoginBTN;
