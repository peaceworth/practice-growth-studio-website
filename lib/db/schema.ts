import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const leads = pgTable('leads', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  city: text('city').notNull(),
  region: text('region').notNull(),
  country: text('country').notNull(),
  service: text('service').notNull(),
  message: text('message'),
  source: text('source').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})
