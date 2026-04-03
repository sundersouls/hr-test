import jsonServer from 'json-server'

const server = jsonServer.create()
const router = jsonServer.router('./db.json')
const middlewares = jsonServer.defaults()

server.use(middlewares)

server.use((req, res, next) => {
  if (Math.random() < 0.5) {
    return res.status(500).jsonp({ error: 'Random server error' })
  }

  setTimeout(next, 1200)
})

server.use(router)

server.listen(3001, () => {
  console.log('Server running on http://localhost:3001')
})
