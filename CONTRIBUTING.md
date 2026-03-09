# Contributing to Community Time Banking System

Thank you for your interest in contributing! Here's how you can help.

## Getting Started

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/YOUR-USERNAME/community-time-banking-system.git`
3. **Create a branch**: `git checkout -b feature/your-feature-name`
4. **Make changes** and commit
5. **Push** to your fork
6. **Create a Pull Request**

## Development Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm start
```

### Frontend

```bash
cd frontend
python -m http.server 8000
```

## Commit Messages

Write clear, descriptive commit messages:

```
Add feature: describe what you added

- More details if needed
- Explain why this change
```

❌ Bad: `fixed stuff`
✅ Good: `Add service search by category functionality`

## Pull Request Process

1. Ensure code follows the existing style
2. Update documentation if needed
3. Add comments for complex logic
4. Test thoroughly
5. Describe changes in PR description
6. Link any related issues (#123)

## Code Style

### Backend (Node.js)

```javascript
// Use camelCase for variables
const userName = "John";

// Use arrow functions
const handleLogin = (email, password) => {
  // code
};

// Use const/let, not var
const config = { port: 5000 };
```

### Frontend (JavaScript)

```javascript
// Use consistent naming
const loadUserProfile = () => {
  // code
};

// Use clear function names
function showMessage(msg, type) {}

// Add comments for complex logic
// Calculate credits needed for transaction
const credits = hours * ratePerHour;
```

## Reporting Issues

Before creating an issue, check if it already exists.

**Include:**

- Clear title
- Step-by-step reproduction
- Expected behavior
- Actual behavior
- Environment (OS, Node version, etc.)

## Areas for Contribution

- 🐛 Bug fixes
- ✨ New features
- 📚 Documentation improvements
- 🎨 UI/UX improvements
- ⚡ Performance optimization
- 🧪 Tests
- 🔒 Security improvements

## Feature Request

1. Open an Issue with title: `[FEATURE] Your idea`
2. Explain the problem it solves
3. Describe proposed solution
4. Provide examples if possible

## Bug Reports

1. Open an Issue with title: `[BUG] Brief description`
2. Provide minimal reproduction
3. Include error messages
4. Share your environment details

## Questions?

Open a **Discussion** or create an **Issue** with tag `[QUESTION]`

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Happy contributing!** 🎉
