-- Seed data for Portfolio Database
-- Run this after schema.sql to populate initial data

-- Insert default profile
INSERT INTO profile (name, title, image_url) VALUES
('John Doe', 'Creative Director & Visual Designer', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80')
ON CONFLICT DO NOTHING;

-- Insert default contact
INSERT INTO contact (email, location, instagram_url, linkedin_url, behance_url, dribbble_url) VALUES
('hello@johndoe.com', 'Istanbul, Turkey', 'https://instagram.com/johndoe', 'https://linkedin.com/in/johndoe', 'https://behance.net/johndoe', 'https://dribbble.com/johndoe')
ON CONFLICT DO NOTHING;

-- Insert default about
INSERT INTO about (bio, years_experience, projects_completed, awards_won) VALUES
('A passionate architect and designer with over a decade of experience creating spaces that inspire. My work focuses on the intersection of functionality, aesthetics, and sustainability.', '10+', '150+', '25+')
ON CONFLICT DO NOTHING;

-- Insert sample projects
INSERT INTO projects (title, cover_image, year, location, category, area, description, details, gallery, is_active, sort_order) VALUES
(
  'AZURE RESIDENCE',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
  '2024',
  'Istanbul, Turkey',
  'Residential',
  '450 m²',
  'A contemporary residential project that seamlessly blends modern architecture with the natural landscape. The design emphasizes open spaces, natural light, and sustainable materials to create a harmonious living environment.',
  'The Azure Residence features floor-to-ceiling windows, a cantilevered upper floor, and an integrated garden system. The interior spaces flow naturally into outdoor terraces, creating a continuous living experience that celebrates the Mediterranean climate.',
  ARRAY['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80'],
  true,
  1
),
(
  'NOVA TOWER',
  'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
  '2024',
  'Dubai, UAE',
  'Commercial',
  '12,000 m²',
  'A landmark commercial tower that redefines the Dubai skyline. The building features a dynamic facade system that responds to solar conditions while creating a distinctive visual identity.',
  'Nova Tower incorporates advanced sustainability features including solar panels, rainwater harvesting, and a double-skin facade that reduces cooling loads by 40%. The ground floor features a public plaza with retail and cultural spaces.',
  ARRAY['https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80', 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80'],
  true,
  2
),
(
  'HORIZON PAVILION',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
  '2023',
  'Tokyo, Japan',
  'Cultural',
  '2,800 m²',
  'An exhibition pavilion that explores the intersection of traditional Japanese architecture and contemporary design. The structure appears to float above a reflecting pool, creating a meditative atmosphere.',
  'The Horizon Pavilion uses a innovative timber construction system inspired by traditional Japanese joinery. The interior spaces can be reconfigured using sliding screens to accommodate various exhibition formats.',
  ARRAY['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80', 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80', 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80'],
  true,
  3
),
(
  'TERRA MUSEUM',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80',
  '2023',
  'Berlin, Germany',
  'Cultural',
  '8,500 m²',
  'A natural history museum that celebrates the relationship between architecture and earth. The building is partially embedded into the landscape, with green roofs that blend into the surrounding park.',
  'Terra Museum features a central atrium inspired by geological formations, with rammed earth walls that showcase local soil colors. The exhibition spaces are organized around a spiral circulation path that guides visitors through the narrative.',
  ARRAY['https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80'],
  true,
  4
),
(
  'PRISM OFFICES',
  'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80',
  '2022',
  'London, UK',
  'Commercial',
  '6,200 m²',
  'A workplace designed for the future of work. The building features flexible floor plates, abundant natural light, and biophilic design elements that promote wellbeing and productivity.',
  'Prism Offices achieved BREEAM Outstanding certification through its innovative approach to energy efficiency and occupant wellness. The facade features a kinetic shading system that creates ever-changing patterns of light and shadow.',
  ARRAY['https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80', 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80'],
  false,
  5
),
(
  'SOLACE RETREAT',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80',
  '2022',
  'Bali, Indonesia',
  'Hospitality',
  '1,200 m²',
  'A luxury wellness retreat nestled in the Balinese jungle. The design draws from traditional Balinese architecture while incorporating contemporary comfort and sustainability.',
  'Solace Retreat features six private villas connected by elevated walkways through the forest canopy. Each villa includes an infinity pool, open-air living spaces, and views of the surrounding rice terraces.',
  ARRAY['https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80'],
  false,
  6
),
(
  'VERTEX CENTER',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
  '2021',
  'Singapore',
  'Mixed Use',
  '15,000 m²',
  'A mixed-use development that creates a new urban node in Singapore. The project combines retail, office, and residential uses around a central public garden.',
  'Vertex Center features a dramatic canopy structure that provides shade and rain protection for the public spaces below. The residential towers are oriented to capture prevailing breezes and minimize solar gain.',
  ARRAY['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80', 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80', 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80'],
  false,
  7
),
(
  'ECHO GALLERY',
  'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80',
  '2021',
  'Paris, France',
  'Cultural',
  '3,400 m²',
  'A contemporary art gallery in the heart of Paris. The design creates a dialogue between historic and contemporary architecture while providing optimal conditions for displaying art.',
  'Echo Gallery features a series of interconnected volumes with varying ceiling heights and natural lighting conditions. The facade incorporates historic elements salvaged from the previous building on the site.',
  ARRAY['https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&q=80', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80'],
  false,
  8
),
(
  'LUNAR COMPLEX',
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80',
  '2020',
  'Seoul, Korea',
  'Residential',
  '22,000 m²',
  'A residential complex that reimagines urban living in Seoul. The design prioritizes community spaces and connection to nature in a dense urban context.',
  'Lunar Complex features staggered building volumes that create private terraces and shared gardens at multiple levels. The ground floor is entirely dedicated to community facilities and retail.',
  ARRAY['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80'],
  false,
  9
),
(
  'STONE VILLA',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
  '2020',
  'Athens, Greece',
  'Residential',
  '380 m²',
  'A private villa overlooking the Aegean Sea. The design draws from the local vernacular while creating contemporary living spaces that embrace the Mediterranean lifestyle.',
  'Stone Villa is built entirely from local limestone, with thick walls that provide natural insulation. The interior spaces open onto a series of terraces and a courtyard with an ancient olive tree.',
  ARRAY['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80', 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80'],
  false,
  10
);
