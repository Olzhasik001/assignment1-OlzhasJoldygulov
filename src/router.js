const handlers = require('./handlers');
const { sendError } = require('./utils');

const routes = [
  { pattern: [], methods: { GET: handlers.getInfo } },
  {
    pattern: ['api', 'recipes'],
    methods: { GET: handlers.listRecipes, POST: handlers.createRecipe },
  },
  {
    pattern: ['api', 'recipes', ':id'],
    methods: {
      GET: handlers.getRecipe,
      PUT: handlers.replaceRecipe,
      PATCH: handlers.patchRecipe,
      DELETE: handlers.deleteRecipe,
    },
  },
];

// returns params object if the path matches the pattern, otherwise null
function matchPath(pattern, segments) {
  if (pattern.length !== segments.length) return null;
  const params = {};
  for (let i = 0; i < pattern.length; i++) {
    if (pattern[i].startsWith(':')) {
      params[pattern[i].slice(1)] = segments[i];
    } else if (pattern[i] !== segments[i]) {
      return null;
    }
  }
  return params;
}

async function route(req, res, url) {
  const segments = url.pathname.split('/').filter(Boolean);

  for (const { pattern, methods } of routes) {
    const params = matchPath(pattern, segments);
    if (!params) continue;

    if (!Object.hasOwn(methods, req.method)) {
      return sendError(res, 405, 'Method not allowed', undefined, {
        Allow: Object.keys(methods).join(', '),
      });
    }
    return methods[req.method](req, res, { params, query: url.searchParams });
  }

  sendError(res, 404, 'Route not found');
}

module.exports = { route };