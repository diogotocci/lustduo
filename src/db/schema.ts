import { boolean, pgTable, primaryKey, text, timestamp } from 'drizzle-orm/pg-core';

// Exactly two people ever live here. There is no sign-up: rows are created by scripts/add-user.mjs.
export const users = pgTable('users', {
  id: text('id').primaryKey(),
  username: text('username').notNull().unique(),
  displayName: text('display_name').notNull(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const sessions = pgTable('sessions', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
});

// One row per person per card. Answers are overwritten, never appended: the current answer is the truth.
export const answers = pgTable(
  'answers',
  {
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    cardId: text('card_id').notNull(),
    want: boolean('want').notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.cardId] })],
);

// A match that the two of them actually did. Shared, not personal: either account marks it,
// both see it. One row per card, so unmarking is a delete.
export const completions = pgTable('completions', {
  cardId: text('card_id').primaryKey(),
  completedBy: text('completed_by')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  completedAt: timestamp('completed_at', { withTimezone: true }).notNull().defaultNow(),
});
