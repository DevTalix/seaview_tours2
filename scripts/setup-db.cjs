const { Client } = require("pg");
require("dotenv").config({ path: ".env.local" });

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();

  await client.query(`
    CREATE TABLE IF NOT EXISTS cars (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      image TEXT NOT NULL,
      description TEXT NOT NULL,
      seats INTEGER NOT NULL,
      transmission TEXT NOT NULL,
      price_usd INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS tours (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL,
      area TEXT NOT NULL,
      days INTEGER NOT NULL,
      description TEXT NOT NULL,
      price_usd INTEGER NOT NULL,
      image TEXT NOT NULL,
      itinerary TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      reference TEXT NOT NULL,
      item_type TEXT NOT NULL,
      item_name TEXT NOT NULL,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      travel_date TEXT NOT NULL,
      travellers INTEGER NOT NULL,
      requirements TEXT NOT NULL,
      status TEXT NOT NULL,
      amount_usd INTEGER NOT NULL,
      amount_paid_usd INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS quotes (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      destination TEXT NOT NULL,
      duration TEXT NOT NULL,
      group_size TEXT NOT NULL,
      details TEXT NOT NULL,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS blogs (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL,
      title TEXT NOT NULL,
      image TEXT NOT NULL,
      category TEXT NOT NULL,
      author TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      seo_title TEXT NOT NULL,
      seo_meta TEXT NOT NULL,
      status TEXT NOT NULL,
      publish_date TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      image TEXT NOT NULL,
      rating INTEGER NOT NULL,
      text TEXT NOT NULL,
      approved BOOLEAN NOT NULL
    );
    CREATE TABLE IF NOT EXISTS stats (
      id INTEGER PRIMARY KEY,
      clients_served INTEGER NOT NULL,
      years_of_care INTEGER NOT NULL,
      destinations INTEGER NOT NULL
    );
    INSERT INTO stats (id, clients_served, years_of_care, destinations)
    VALUES (1, 1250, 15, 50)
    ON CONFLICT (id) DO NOTHING;
  `);

  console.log("Database tables created successfully!");
  await client.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});