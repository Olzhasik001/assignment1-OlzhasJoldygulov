const FIELDS = ['name', 'cuisine', 'difficulty', 'cookingTime'];
const REQUIRED_FIELDS = ['name', 'cuisine', 'difficulty', 'cookingTime'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];

const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;

const rules = {
  name: (v) => (isNonEmptyString(v) ? null : 'name must be a non-empty string'),
  cuisine: (v) => (isNonEmptyString(v) ? null : 'cuisine must be a non-empty string'),
  difficulty: (v) =>
    DIFFICULTIES.includes(v) ? null : `difficulty must be one of: ${DIFFICULTIES.join(', ')}`,
  cookingTime: (v) =>
    Number.isInteger(v) && v > 0 ? null : 'cookingTime must be an integer greater than 0',
};

// partial = true for PATCH: only the fields that were sent are checked
function validateRecipe(body, { partial = false } = {}) {
  const errors = [];
  for (const field of FIELDS) {
    if (!Object.hasOwn(body, field)) {
      if (!partial && REQUIRED_FIELDS.includes(field)) errors.push(`${field} is required`);
      continue;
    }
    const error = rules[field](body[field]);
    if (error) errors.push(error);
  }
  return errors;
}

// keeps only known fields, so id/createdAt/updatedAt from the client are ignored
function pickFields(body) {
  const result = {};
  for (const field of FIELDS) {
    if (Object.hasOwn(body, field)) result[field] = body[field];
  }
  return result;
}

module.exports = { validateRecipe, pickFields };