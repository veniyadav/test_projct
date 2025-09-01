const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    // Expecting fields: title, description, category, subcategory, price, unit, subunit
    // files: thumbnail (single), images (multiple)
    const body = req.body;
    const productData = {
      title: body.title,
      description: body.description,
      category: body.category,
      subcategory: body.subcategory,
      price: parseFloat(body.price),
      unit: body.unit,
      subunit: body.subunit,
      thumbnail: req.files?.thumbnail ? '/uploads/' + req.files.thumbnail[0].filename : undefined,
      images: req.files?.images ? req.files.images.map(f => '/uploads/' + f.filename) : [],
      createdBy: req.user._id
    };
    const p = new Product(productData);
    await p.save();
    res.json({ message: 'Product created', product: p });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.listProducts = async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
};

exports.getProduct = async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
};

exports.updateProduct = async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });

  const body = req.body;
  Object.assign(p, {
    title: body.title ?? p.title,
    description: body.description ?? p.description,
    category: body.category ?? p.category,
    subcategory: body.subcategory ?? p.subcategory,
    price: body.price ? parseFloat(body.price) : p.price,
    unit: body.unit ?? p.unit,
    subunit: body.subunit ?? p.subunit
  });

  if (req.files?.thumbnail) p.thumbnail = '/uploads/' + req.files.thumbnail[0].filename;
  if (req.files?.images) p.images = req.files.images.map(f => '/uploads/' + f.filename);

  await p.save();
  res.json({ message: 'Updated', product: p });
};

exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};