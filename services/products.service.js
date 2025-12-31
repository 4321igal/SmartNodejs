let products = [];
let nextId = 1;

// ---------- helpers ----------
const nowIso = () => new Date().toISOString();

// ---------- queries ----------
exports.getProducts = async (searchTerm = '', status = 'all') => {
  const s = String(searchTerm || '');

  return products.filter(p => {
    const name = p.rawName || '';
    const matchName = name.includes(s);
    const matchStatus = status === 'all' ? true : p.status === status;
    return matchName && matchStatus;
  });
};

exports.getProductById = async (id) =>
  products.find(p => p.id === id);

// ---------- commands ----------
exports.createProduct = async (dto) => {
  const p = {
    id: nextId++,
    rawName: dto.rawName ?? '',
    rawDescription: dto.rawDescription ?? '',
    barcode: dto.barcode ?? '',
    category: dto.category ?? '',
    image: dto.image ?? '',

    // domain fields
    status: 'pending',           // ✔ תואם Swagger
    aiDescription: null,
    aiTags: [],
    aiSEO: null,
    confidence: 0,
    targetAudience: null,
    createdAt: nowIso(),
    isOverridden: false
  };

  products.push(p);
  return p;
};

exports.updateProduct = async (id, dto) => {
  const p = products.find(x => x.id === id);
  if (!p) return null;

  if (typeof dto.rawName === 'string') p.rawName = dto.rawName;
  if (typeof dto.rawDescription === 'string') p.rawDescription = dto.rawDescription;
  if (typeof dto.category === 'string') p.category = dto.category;
  if (typeof dto.aiDescription === 'string') p.aiDescription = dto.aiDescription;
  if (Array.isArray(dto.aiTags)) p.aiTags = dto.aiTags;
  if (typeof dto.aiSEO === 'string') p.aiSEO = dto.aiSEO;
  if (typeof dto.targetAudience === 'string') p.targetAudience = dto.targetAudience;

  p.isOverridden = true;
  return p;
};

exports.deleteProduct = async (id) => {
  const idx = products.findIndex(p => p.id === id);
  if (idx < 0) return false;
  products.splice(idx, 1);
  return true;
};

exports.runAIAnalysis = async (id) => {
  const p = products.find(p => p.id === id);
  if (!p) return null;

  // dummy AI
  p.aiDescription ??= `AI description for ${p.rawName}`;
  p.aiTags = p.aiTags.length ? p.aiTags : ['ai', 'auto'];
  p.aiSEO ??= `${p.rawName} מחיר | קנייה`;
  p.confidence = Math.max(p.confidence, 0.75);
  p.status = 'ready';

  return p;
};

exports.importProducts = async (items) => {
  const created = [];
  for (const dto of items) {
    if (!dto?.rawName) continue;
    created.push(await exports.createProduct(dto));
  }
  return created;
};

exports.getStats = async () => ({
  total: products.length,
  analyzed: products.filter(p => p.confidence > 0).length,
  ready: products.filter(p => p.status === 'ready').length,
  pending: products.filter(p => p.status === 'pending').length
});
