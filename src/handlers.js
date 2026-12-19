const crypto = require('node:crypto');
const { readAll, writeAll } = require('./storage');
const { validateRecipe, pickFields } = require('./validate');
const { HttpError, sendJson, parseBody } = require('./utils');

const BASE_PATH = '/api/recipes';

async function readValidBody(req, options) {
  const body = await parseBody(req);
  const errors = validateRecipe(body, options);
  if (errors.length > 0) throw new HttpError(400, 'Validation failed', errors);
  return pickFields(body);
}

async function findRecipe(id) {
  const records = await readAll();
  const index = records.findIndex((record) => record.id === id);
  if (index === -1) throw new HttpError(404, 'Recipe not found');
  return { records, index };
}

async function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Olzhas Joldygulov',
      group: 'SE-2533',
      variant: 3,
      resource: 'recipes',
      endpoints: [
        'GET /',
        'GET /api/recipes',
        'GET /api/recipes/:id',
        'POST /api/recipes',
        'PUT /api/recipes/:id',
        'PATCH /api/recipes/:id',
        'DELETE /api/recipes/:id',
      ],
    },
  });
}

async function listRecipes(req, res, { query }) {
  let records = await readAll();
  const difficulty = query.get('difficulty');
  if (difficulty !== null) {
    records = records.filter((r) => String(r.difficulty).toLowerCase() === difficulty.toLowerCase());
  }
  sendJson(res, 200, { count: records.length, data: records });
}

async function getRecipe(req, res, { params }) {
  const { records, index } = await findRecipe(params.id);
  sendJson(res, 200, { data: records[index] });
}

async function createRecipe(req, res) {
  const fields = await readValidBody(req);
  const now = new Date().toISOString();
  const recipe = { id: crypto.randomUUID(), ...fields, createdAt: now, updatedAt: now };

  const records = await readAll();
  records.push(recipe);
  await writeAll(records);

  sendJson(res, 201, { data: recipe }, { Location: `${BASE_PATH}/${recipe.id}` });
}

async function replaceRecipe(req, res, { params }) {
  const { records, index } = await findRecipe(params.id); // 404 first
  const fields = await readValidBody(req); // then 400
  const existing = records[index];

  records[index] = {
    id: existing.id,
    ...fields,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(records);
  sendJson(res, 200, { data: records[index] });
}

async function patchRecipe(req, res, { params }) {
  const { records, index } = await findRecipe(params.id); // 404 first
  const fields = await readValidBody(req, { partial: true }); // then 400

  records[index] = { ...records[index], ...fields, updatedAt: new Date().toISOString() };
  await writeAll(records);
  sendJson(res, 200, { data: records[index] });
}

async function deleteRecipe(req, res, { params }) {
  const { records, index } = await findRecipe(params.id);
  records.splice(index, 1);
  await writeAll(records);
  res.writeHead(204);
  res.end();
}

module.exports = {
  getInfo,
  listRecipes,
  getRecipe,
  createRecipe,
  replaceRecipe,
  patchRecipe,
  deleteRecipe,
};