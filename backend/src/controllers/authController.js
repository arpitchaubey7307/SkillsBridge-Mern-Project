async function register(req, res) {}
async function login(req, res) {}
async function logout(req, res) {}
async function getme(req, res) {
  res.send("running");
}

export { register, login, logout, getme };
