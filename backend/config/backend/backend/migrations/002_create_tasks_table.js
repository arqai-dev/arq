// Migration: Create Tasks Table
// STAGE 1.2: Database Setup

exports.up = function(knex) {
  return knex.schema.createTable('tasks', table => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').notNullable().references('id').inTable('users');
    table.string('title', 255).notNullable();
    table.text('description').nullable();
    table.enum('status', ['todo', 'in_progress', 'done']).defaultTo('todo');
    table.enum('priority', ['low', 'medium', 'high']).defaultTo('medium');
    table.date('due_date').nullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    table.index('user_id');
    table.index('status');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('tasks');
};
