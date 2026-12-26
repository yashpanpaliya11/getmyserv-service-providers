-- Use a fresh SQLite database. The names and businesses are fictional.
CREATE TABLE providers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  city TEXT NOT NULL,
  description TEXT NOT NULL
);

INSERT INTO providers (id, name, category, city, description) VALUES
  (1, 'Arjun Mehta', 'Plumbing', 'Mumbai', 'Fixes leaking taps, clears blocked drains and installs bathroom fittings.'),
  (2, 'Priya Nair', 'Cleaning', 'Bengaluru', 'Deep cleans kitchens, bathrooms and entire homes before a move.'),
  (3, 'Ravi Kumar', 'Electrical', 'Delhi', 'Repairs faulty wiring and installs ceiling fans, lights and switches.'),
  (4, 'Kabir Shah', 'Carpentry', 'Pune', 'Builds fitted shelves and cabinets, and repairs wooden furniture.'),
  (5, 'Ananya Rao', 'Painting', 'Hyderabad', 'Paints interiors, creates accent walls and touches up chipped trim.'),
  (6, 'Imran Sheikh', 'Cleaning', 'Mumbai', 'Steam cleans sofas, rugs and mattresses to lift stains and odours.'),
  (7, 'Kavya Menon', 'Electrical', 'Bengaluru', 'Finds electrical faults and fits new sockets and outdoor lighting.'),
  (8, 'Mohan Joshi', 'Plumbing', 'Pune', 'Replaces damaged pipes and restores water pressure in kitchens and baths.'),
  (9, 'Tara Kapoor', 'Carpentry', 'Delhi', 'Assembles flat-pack furniture and fixes sticking doors and drawers.'),
  (10, 'Harjit Singh', 'Painting', 'Mumbai', 'Prepares and paints exterior walls, balconies and window frames.');

SELECT city, COUNT(*) AS provider_count
FROM providers
GROUP BY city
ORDER BY provider_count DESC, city ASC;

-- Expected output
-- city        provider_count
-- Mumbai      3
-- Bengaluru   2
-- Delhi       2
-- Pune        2
-- Hyderabad   1
