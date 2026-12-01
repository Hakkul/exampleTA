import { Hono } from 'hono'

const app = new Hono()

app.get('/api/hello', (c) => {
  return c.json({ pesan: 'Halo dari Backend Hono!' })
})

export default app
