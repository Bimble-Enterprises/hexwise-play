self.addEventListener('push', (event) => {
  const message = event.data?.json() ?? {}
  event.waitUntil(self.registration.showNotification(message.title ?? 'Hexwise', {
    body: message.body ?? 'Your game has an update.',
    icon: '/hex-icon-192.png',
    badge: '/favicon-32.png',
    tag: message.tag,
    data: { url: message.url ?? '/online' },
  }))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const destination = new URL(event.notification.data?.url ?? '/online', self.location.origin).href
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    const existing = windows.find((client) => new URL(client.url).origin === self.location.origin)
    if (existing) {
      await existing.navigate(destination)
      return existing.focus()
    }
    return self.clients.openWindow(destination)
  })())
})
