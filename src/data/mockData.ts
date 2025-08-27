import { User, Blog, Comment } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    bio: 'Tech enthusiast and full-stack developer. Passionate about React, TypeScript, and modern web development.',
    joinDate: new Date('2023-01-15'),
    followers: 1250,
    following: 180
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael@example.com',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    bio: 'Design systems advocate and UX researcher. Creating better digital experiences for everyone.',
    joinDate: new Date('2023-03-22'),
    followers: 890,
    following: 320
  },
  {
    id: '3',
    name: 'Emma Davis',
    email: 'emma@example.com',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    bio: 'Product manager and startup mentor. Helping teams build products that users love.',
    joinDate: new Date('2023-02-08'),
    followers: 2100,
    following: 150
  }
];

export const mockComments: Comment[] = [
  {
    id: '1',
    content: 'Great article! Really helped me understand the concepts better.',
    author: mockUsers[1],
    createdAt: new Date('2024-01-20T10:30:00'),
    likes: 12,
    isLiked: false
  },
  {
    id: '2',
    content: 'Thanks for sharing this. The examples were particularly useful.',
    author: mockUsers[2],
    createdAt: new Date('2024-01-20T14:15:00'),
    likes: 8,
    isLiked: true
  }
];

export const mockBlogs: Blog[] = [
  {
    id: '1',
    title: 'Getting Started with React Hooks: A Comprehensive Guide',
    content: '<h2>Introduction to React Hooks</h2><p>React Hooks have revolutionized the way we write React applications. Introduced in React 16.8, hooks allow you to use state and other React features without writing a class component.</p><h3>The useState Hook</h3><p>The useState hook is the most commonly used hook. It allows you to add state to functional components:</p><pre>const [count, setCount] = useState(0);</pre><h3>The useEffect Hook</h3><p>The useEffect hook lets you perform side effects in functional components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined.</p><p>Here\'s a simple example of using useEffect to fetch data:</p><pre>useEffect(() => {\n  fetchData();\n}, []);</pre><h3>Best Practices</h3><ul><li>Always include dependencies in the dependency array</li><li>Use custom hooks to share logic between components</li><li>Keep your hooks simple and focused</li></ul><p>React Hooks provide a powerful way to write cleaner, more reusable code. Start incorporating them into your React applications today!</p>',
    excerpt: 'Learn how to leverage React Hooks to write cleaner, more efficient functional components with practical examples and best practices.',
    author: mockUsers[0],
    createdAt: new Date('2024-01-20T09:00:00'),
    updatedAt: new Date('2024-01-20T09:00:00'),
    likes: 245,
    comments: mockComments,
    tags: ['React', 'JavaScript', 'Frontend', 'Hooks'],
    readTime: 5,
    isLiked: false
  },
  {
    id: '2',
    title: 'Designing Better User Interfaces with Design Systems',
    content: '<h2>What is a Design System?</h2><p>A design system is a collection of reusable components, guided by clear standards, that can be assembled together to build any number of applications.</p><h3>Benefits of Design Systems</h3><ul><li><strong>Consistency:</strong> Ensures a unified look and feel across products</li><li><strong>Efficiency:</strong> Reduces design and development time</li><li><strong>Scalability:</strong> Makes it easier to maintain and scale products</li></ul><h3>Building Your First Design System</h3><p>Start small with these essential components:</p><ol><li>Typography scale</li><li>Color palette</li><li>Spacing system</li><li>Basic UI components (buttons, inputs, cards)</li></ol><h3>Tools and Technologies</h3><p>Popular tools for creating design systems include:</p><ul><li>Figma for design</li><li>Storybook for component documentation</li><li>Styled Components or CSS-in-JS for implementation</li></ul><p>Remember, a design system is not just about components – it\'s about creating a shared language between designers and developers.</p>',
    excerpt: 'Discover how design systems can improve consistency, efficiency, and collaboration in your product development process.',
    author: mockUsers[1],
    createdAt: new Date('2024-01-19T14:30:00'),
    updatedAt: new Date('2024-01-19T14:30:00'),
    likes: 189,
    comments: [],
    tags: ['Design', 'UI/UX', 'Design Systems', 'Frontend'],
    readTime: 4,
    isLiked: true
  },
  {
    id: '3',
    title: 'Product Management in the Age of Remote Work',
    content: '<h2>The Remote Revolution</h2><p>The shift to remote work has fundamentally changed how product teams operate. As a product manager, adapting to this new reality is crucial for success.</p><h3>Key Challenges</h3><p>Remote product management comes with unique challenges:</p><ul><li>Communication gaps between team members</li><li>Difficulty in conducting user research</li><li>Managing stakeholder expectations</li><li>Maintaining team alignment and culture</li></ul><h3>Strategies for Success</h3><h4>1. Over-communicate</h4><p>In a remote environment, it\'s better to over-communicate than under-communicate. Use multiple channels and be explicit about expectations.</p><h4>2. Leverage Digital Tools</h4><p>Make use of collaborative tools like:</p><ul><li>Miro for brainstorming and mapping</li><li>Notion for documentation</li><li>Slack for daily communication</li><li>Zoom for face-to-face meetings</li></ul><h4>3. Focus on Outcomes</h4><p>Shift from tracking hours to measuring results. Define clear KPIs and let your team work autonomously toward those goals.</p><h3>The Future of Remote Product Management</h3><p>Remote work isn\'t going away. The most successful product managers will be those who embrace this change and develop new skills for the remote-first world.</p>',
    excerpt: 'Learn how to effectively manage products and teams in a remote-first world with proven strategies and tools.',
    author: mockUsers[2],
    createdAt: new Date('2024-01-18T11:15:00'),
    updatedAt: new Date('2024-01-18T11:15:00'),
    likes: 156,
    comments: [],
    tags: ['Product Management', 'Remote Work', 'Leadership', 'Strategy'],
    readTime: 6,
    isLiked: false
  }
];

export const currentUser: User = mockUsers[0];