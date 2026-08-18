import { createClient } from 'next-sanity'

export const client = createClient({
  projectId: '4y7nptrh',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false, // Set to true in production for better performance
})
