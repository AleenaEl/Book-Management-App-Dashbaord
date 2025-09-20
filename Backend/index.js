const jsonServer = require("json-server")
const bookServer = jsonServer.create()
const router = jsonServer.router('db.json')
const middleware = jsonServer.defaults()

const PORT = 4000 

bookServer.use(middleware)
bookServer.use(router)
bookServer.listen(PORT, () => {
    console.log(`JSON Server is running on http://localhost:${PORT}`);
})