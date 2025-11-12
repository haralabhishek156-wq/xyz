import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const seedBlogPosts = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if posts already exist
    const existingPosts = await ctx.db.query("posts").collect();
    if (existingPosts.length > 0) {
      return "Posts already exist";
    }

    // Create a demo user for the blog posts
    const demoUserId = await ctx.db.insert("users", {
      name: "Blog Admin",
      email: "admin@blog.com",
    });

    const samplePosts = [
      {
        title: "Welcome to Our Blog",
        content: `# Welcome to Our Blog

We're excited to launch this new platform where we'll be sharing insights, tutorials, and thoughts on web development, technology, and more.

## What You Can Expect

- **Technical Tutorials**: Step-by-step guides on modern web development
- **Industry Insights**: Analysis of the latest trends in technology
- **Best Practices**: Tips and tricks we've learned along the way
- **Community Stories**: Highlighting amazing projects from our community

## Getting Started

Feel free to browse our posts, leave comments, and engage with our content. If you're a developer yourself, we'd love to hear about your experiences and projects.

Thank you for joining us on this journey!`,
        excerpt: "Welcome to our new blog! We're excited to share insights, tutorials, and thoughts on web development and technology.",
        tags: ["welcome", "announcement", "blog"],
        published: true,
      },
      {
        title: "Building Modern Web Applications with React and Convex",
        content: `# Building Modern Web Applications with React and Convex

In today's fast-paced development environment, choosing the right stack is crucial for building scalable and maintainable applications.

## Why React?

React has become the go-to library for building user interfaces because of:

- **Component-based architecture**: Reusable and maintainable code
- **Virtual DOM**: Efficient updates and rendering
- **Rich ecosystem**: Vast library of tools and components
- **Strong community**: Excellent support and resources

## Enter Convex

Convex is a revolutionary backend platform that simplifies full-stack development:

### Real-time by Default
Every query in Convex is automatically real-time. When data changes, your UI updates instantly without any additional code.

### Type Safety
Convex provides end-to-end type safety from your database to your frontend, catching errors at compile time.

### Serverless Functions
Write your backend logic as simple functions that scale automatically.

## Getting Started

\`\`\`bash
npm create convex@latest my-app
cd my-app
npm run dev
\`\`\`

## Building Your First Component

\`\`\`jsx
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

function PostList() {
  const posts = useQuery(api.posts.list);
  
  return (
    <div>
      {posts?.map(post => (
        <article key={post._id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}
\`\`\`

This simple component automatically updates when new posts are added, without any additional real-time setup!

## Conclusion

The combination of React and Convex provides a powerful foundation for building modern web applications. The real-time capabilities and type safety make development both faster and more reliable.`,
        excerpt: "Learn how to build modern web applications using React and Convex, with real-time capabilities and end-to-end type safety.",
        tags: ["react", "convex", "web-development", "tutorial"],
        published: true,
      },
      {
        title: "The Future of Full-Stack Development",
        content: `# The Future of Full-Stack Development

The landscape of web development is constantly evolving, and we're seeing some exciting trends that are shaping the future of how we build applications.

## Serverless-First Architecture

The move towards serverless computing is accelerating:

- **Reduced operational overhead**: No servers to manage
- **Automatic scaling**: Handle traffic spikes effortlessly  
- **Pay-per-use pricing**: Cost-effective for most applications
- **Global distribution**: Deploy closer to your users

## Real-time Everything

Users now expect real-time experiences:

- **Collaborative editing**: Multiple users working together
- **Live updates**: Data changes reflected immediately
- **Real-time notifications**: Instant communication
- **Live dashboards**: Always up-to-date metrics

## Type Safety Across the Stack

TypeScript adoption continues to grow:

- **Catch errors early**: Find bugs at compile time
- **Better developer experience**: Excellent IDE support
- **Self-documenting code**: Types serve as documentation
- **Refactoring confidence**: Make changes safely

## Edge Computing

Moving computation closer to users:

- **Reduced latency**: Faster response times
- **Better user experience**: Smoother interactions
- **Global reach**: Serve users worldwide efficiently
- **Improved reliability**: Distributed infrastructure

## AI Integration

AI is becoming a standard part of development:

- **Code generation**: AI-assisted development
- **Smart features**: Intelligent user experiences
- **Automated testing**: AI-powered quality assurance
- **Content creation**: Dynamic, personalized content

## What This Means for Developers

To stay relevant in this evolving landscape:

1. **Embrace new paradigms**: Learn serverless and edge computing
2. **Focus on user experience**: Real-time and responsive applications
3. **Invest in type safety**: Use TypeScript and typed APIs
4. **Experiment with AI**: Integrate AI features into your applications
5. **Stay curious**: The field is changing rapidly

## Conclusion

The future of full-stack development is exciting and full of opportunities. By staying informed about these trends and continuously learning, developers can build better applications and advance their careers.

The tools and platforms that embrace these trends will be the ones that succeed in the coming years.`,
        excerpt: "Exploring the key trends shaping the future of full-stack development, from serverless architecture to AI integration.",
        tags: ["future", "full-stack", "trends", "serverless", "ai"],
        published: true,
      },
      {
        title: "CSS Grid vs Flexbox: When to Use Which",
        content: `# CSS Grid vs Flexbox: When to Use Which

Two of the most powerful layout systems in CSS are Flexbox and CSS Grid. While they can sometimes achieve similar results, they're designed for different purposes.

## Understanding Flexbox

Flexbox is designed for **one-dimensional layouts** - either a row or a column.

### When to Use Flexbox

- **Navigation bars**: Horizontal or vertical navigation
- **Card layouts**: Flexible card containers
- **Centering content**: Both horizontally and vertically
- **Space distribution**: Equal spacing between items

### Flexbox Example

\`\`\`css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 300px; /* grow, shrink, basis */
}
\`\`\`

## Understanding CSS Grid

CSS Grid is designed for **two-dimensional layouts** - both rows and columns simultaneously.

### When to Use CSS Grid

- **Page layouts**: Header, sidebar, main, footer
- **Complex grids**: Magazine-style layouts
- **Overlapping content**: Items that span multiple cells
- **Responsive design**: Different layouts for different screen sizes

### CSS Grid Example

\`\`\`css
.page-layout {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
\`\`\`

## Combining Both

Often, the best approach is to use both:

\`\`\`css
/* Grid for overall page layout */
.page {
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 2rem;
}

/* Flexbox for component layouts */
.article-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

## Decision Framework

Ask yourself these questions:

1. **Am I laying out in one dimension?** → Use Flexbox
2. **Do I need precise control over both rows and columns?** → Use CSS Grid
3. **Am I working with a component's internal layout?** → Probably Flexbox
4. **Am I creating the overall page structure?** → Probably CSS Grid

## Browser Support

Both Flexbox and CSS Grid have excellent browser support:

- **Flexbox**: Supported in all modern browsers
- **CSS Grid**: Supported in all modern browsers (IE 11 has partial support)

## Conclusion

Don't think of Flexbox and CSS Grid as competing technologies. They're complementary tools that solve different problems:

- **Flexbox**: Perfect for component-level layouts and one-dimensional arrangements
- **CSS Grid**: Ideal for page-level layouts and complex two-dimensional grids

Master both, and you'll be able to create any layout with confidence!`,
        excerpt: "A comprehensive guide to understanding when to use CSS Grid versus Flexbox for your layout needs.",
        tags: ["css", "flexbox", "grid", "layout", "frontend"],
        published: true,
      },
      {
        title: "JavaScript ES2024: New Features You Should Know",
        content: `# JavaScript ES2024: New Features You Should Know

JavaScript continues to evolve with each annual release. ES2024 (ES15) brings several exciting new features that can improve your code quality and developer experience.

## Array Grouping

One of the most anticipated features is native array grouping:

\`\`\`javascript
const products = [
  { name: 'Laptop', category: 'Electronics', price: 999 },
  { name: 'Shirt', category: 'Clothing', price: 29 },
  { name: 'Phone', category: 'Electronics', price: 699 },
  { name: 'Jeans', category: 'Clothing', price: 79 }
];

// Group by category
const grouped = Object.groupBy(products, item => item.category);
console.log(grouped);
// {
//   Electronics: [{ name: 'Laptop', ... }, { name: 'Phone', ... }],
//   Clothing: [{ name: 'Shirt', ... }, { name: 'Jeans', ... }]
// }
\`\`\`

## Promise.withResolvers()

A new static method that provides more control over Promise creation:

\`\`\`javascript
function createDelayedPromise() {
  const { promise, resolve, reject } = Promise.withResolvers();
  
  setTimeout(() => {
    resolve('Operation completed!');
  }, 2000);
  
  return { promise, resolve, reject };
}

const { promise } = createDelayedPromise();
promise.then(result => console.log(result));
\`\`\`

## Temporal API (Stage 3)

While not yet in ES2024, the Temporal API is making progress and will revolutionize date/time handling:

\`\`\`javascript
// Current Date API issues
const date = new Date('2024-03-15');
console.log(date.getMonth()); // 2 (March is month 2?!)

// Future Temporal API
const plainDate = Temporal.PlainDate.from('2024-03-15');
console.log(plainDate.month); // 3 (March is month 3!)
\`\`\`

## Improved Error Handling

New error cause chaining:

\`\`\`javascript
async function fetchUserData(userId) {
  try {
    const response = await fetch(\`/api/users/\${userId}\`);
    if (!response.ok) {
      throw new Error('Failed to fetch user', { 
        cause: response.statusText 
      });
    }
    return response.json();
  } catch (error) {
    throw new Error('User data retrieval failed', { 
      cause: error 
    });
  }
}
\`\`\`

## Regular Expression Improvements

New regex features for better pattern matching:

\`\`\`javascript
// Named capture groups with duplicate names
const regex = /(?<year>\\d{4})-(?<month>\\d{2})|(?<month>\\d{2})\\/(?<year>\\d{4})/;
const match = '2024-03'.match(regex);
console.log(match.groups); // { year: '2024', month: '03' }
\`\`\`

## Top-Level Await Improvements

Better support for top-level await in more contexts:

\`\`\`javascript
// In modules
const config = await import('./config.json', { assert: { type: 'json' } });
const apiData = await fetch('/api/initial-data').then(r => r.json());

export { config, apiData };
\`\`\`

## Performance Improvements

Several under-the-hood improvements:

- **Faster array methods**: Improved performance for map, filter, reduce
- **Better memory management**: Reduced garbage collection overhead
- **Optimized string operations**: Faster string manipulation

## Migration Tips

To start using these features:

1. **Update your environment**: Use Node.js 20+ or modern browsers
2. **Configure your bundler**: Ensure your build tools support ES2024
3. **Update TypeScript**: Use TypeScript 5.0+ for proper type support
4. **Gradual adoption**: Start with non-critical code paths

## Browser Support

Check compatibility before using:

- **Chrome 120+**: Full support
- **Firefox 121+**: Most features supported
- **Safari 17+**: Partial support
- **Node.js 20+**: Good support

## Conclusion

ES2024 brings practical improvements that can make your JavaScript code more readable and maintainable. While not every feature is groundbreaking, the cumulative effect of these improvements continues to make JavaScript a more pleasant language to work with.

Start experimenting with these features in your projects, and stay tuned for future ECMAScript releases!`,
        excerpt: "Discover the latest JavaScript ES2024 features including array grouping, Promise.withResolvers(), and improved error handling.",
        tags: ["javascript", "es2024", "features", "programming"],
        published: true,
      }
    ];

    // Insert all sample posts
    for (const post of samplePosts) {
      const slug = post.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      const wordCount = post.content.split(/\s+/).length;
      const readTime = Math.ceil(wordCount / 200);

      await ctx.db.insert("posts", {
        ...post,
        authorId: demoUserId,
        authorName: "Blog Admin",
        slug,
        readTime,
      });
    }

    return "Sample blog posts created successfully!";
  },
});
