function LoginPage() {
  return (
    <section>
      <h1>Login</h1>

      <form className="form">
        <div>
          <label>Email</label>
          <input type="email" placeholder="Masukkan email" />
        </div>

        <div>
          <label>Password</label>
          <input type="password" placeholder="Masukkan password" />
        </div>

        <button type="button">Login</button>
      </form>
    </section>
  );
}

export default LoginPage;