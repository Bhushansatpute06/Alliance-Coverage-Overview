-- Seed data matching the Alliance Insurance product design mock

INSERT INTO users (id, full_name, email, phone, avatar_initials, member_since, address_line, city, state, postal_code)
SELECT 1, 'Ananya Rao', 'ananya.rao@email.com', '+91 98765 43210', 'AR', '2022-02-14',
       '4th Floor, Kunal Icon', 'Pimpri-Chinchwad', 'Maharashtra', '411018'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE id = 1);

INSERT INTO policies (id, policy_number, type, status, title, provider, premium_amount, renewal_date, user_id)
SELECT 1, 'POL-88213', 'AUTO', 'ACTIVE', 'Auto — Honda City ZX', 'Alliance General', 1240.00, '2027-03-14', 1
WHERE NOT EXISTS (SELECT 1 FROM policies WHERE id = 1);

INSERT INTO policies (id, policy_number, type, status, title, provider, premium_amount, renewal_date, user_id)
SELECT 2, 'POL-44120', 'HOME', 'ACTIVE', 'Home — Pimpri Residence', 'Alliance General', 980.00, '2027-01-05', 1
WHERE NOT EXISTS (SELECT 1 FROM policies WHERE id = 2);

INSERT INTO policies (id, policy_number, type, status, title, provider, premium_amount, renewal_date, user_id)
SELECT 3, 'POL-91004', 'HEALTH', 'ACTIVE', 'Health — Family Floater', 'Alliance Health', 1195.00, '2026-11-22', 1
WHERE NOT EXISTS (SELECT 1 FROM policies WHERE id = 3);

INSERT INTO coverage_items (id, label, value, policy_id)
SELECT 1, 'Third-party Liability', '15,00,000', 1 WHERE NOT EXISTS (SELECT 1 FROM coverage_items WHERE id = 1);
INSERT INTO coverage_items (id, label, value, policy_id)
SELECT 2, 'Own Damage / Collision', '6,80,000', 1 WHERE NOT EXISTS (SELECT 1 FROM coverage_items WHERE id = 2);
INSERT INTO coverage_items (id, label, value, policy_id)
SELECT 3, 'Comprehensive Add-on', 'Included', 1 WHERE NOT EXISTS (SELECT 1 FROM coverage_items WHERE id = 3);
INSERT INTO coverage_items (id, label, value, policy_id)
SELECT 4, 'Roadside Assistance', 'Included', 1 WHERE NOT EXISTS (SELECT 1 FROM coverage_items WHERE id = 4);

INSERT INTO coverage_items (id, label, value, policy_id)
SELECT 5, 'Structure Coverage', '45,00,000', 2 WHERE NOT EXISTS (SELECT 1 FROM coverage_items WHERE id = 5);
INSERT INTO coverage_items (id, label, value, policy_id)
SELECT 6, 'Contents Coverage', '8,00,000', 2 WHERE NOT EXISTS (SELECT 1 FROM coverage_items WHERE id = 6);
INSERT INTO coverage_items (id, label, value, policy_id)
SELECT 7, 'Water Damage', 'Included', 2 WHERE NOT EXISTS (SELECT 1 FROM coverage_items WHERE id = 7);

INSERT INTO coverage_items (id, label, value, policy_id)
SELECT 8, 'In-patient Treatment', '10,00,000', 3 WHERE NOT EXISTS (SELECT 1 FROM coverage_items WHERE id = 8);
INSERT INTO coverage_items (id, label, value, policy_id)
SELECT 9, 'Pre & Post Hospitalization', 'Included', 3 WHERE NOT EXISTS (SELECT 1 FROM coverage_items WHERE id = 9);
INSERT INTO coverage_items (id, label, value, policy_id)
SELECT 10, 'Annual Health Checkup', 'Included', 3 WHERE NOT EXISTS (SELECT 1 FROM coverage_items WHERE id = 10);
