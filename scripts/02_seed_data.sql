-- Sample projects data
INSERT INTO projects (title, description, technologies, featured, order_index, image_url, link, github_link) VALUES
(
  'E-Commerce Platform',
  'Full-stack Next.js e-commerce solution with Stripe integration, real-time inventory management, and admin dashboard.',
  ARRAY['Next.js', 'React', 'TypeScript', 'Stripe', 'Supabase', 'Tailwind CSS'],
  TRUE,
  1,
  '/placeholder.svg?height=400&width=600',
  'https://example.com/ecommerce',
  'https://github.com/user/ecommerce'
),
(
  'AI Chat Application',
  'Real-time chat application powered by AI, featuring message history, user authentication, and WebSocket integration.',
  ARRAY['Next.js', 'AI SDK', 'Vercel', 'PostgreSQL', 'WebSocket', 'React'],
  TRUE,
  2,
  '/placeholder.svg?height=400&width=600',
  'https://example.com/chat',
  'https://github.com/user/ai-chat'
),
(
  'Project Management Tool',
  'Collaborative project management platform with real-time updates, team workspaces, and task automation.',
  ARRAY['React', 'Node.js', 'MongoDB', 'Socket.io', 'Figma'],
  TRUE,
  3,
  '/placeholder.svg?height=400&width=600',
  'https://example.com/projects',
  'https://github.com/user/pm-tool'
),
(
  'Portfolio Optimizer',
  'Performance monitoring and optimization service for web applications with detailed analytics dashboard.',
  ARRAY['Vue.js', 'Express.js', 'PostgreSQL', 'Chart.js', 'Docker'],
  FALSE,
  4,
  '/placeholder.svg?height=400&width=600',
  NULL,
  'https://github.com/user/portfolio-optimizer'
);

-- Sample admin user (password: admin123 - CHANGE THIS IN PRODUCTION!)
-- Using bcrypt hash for security
INSERT INTO admin_users (email, password_hash) VALUES
('admin@example.com', '$2b$10$YWJjZWYxZGYxZWYxZWYxZWYxZWYxZWYxZWYxZWYxZWYxZWYxZWYxZQ==');
-- WARNING: In production, never store plain passwords. Update this hash after deployment!
