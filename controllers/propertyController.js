const Property = require("../models/Property");

exports.create = async (req, res) => {
  res.json(await Property.create(req.body));
};

exports.getAll = async (req, res) => {
  res.json(await Property.find());
};

exports.update = async (req, res) => {
  res.json(await Property.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

exports.remove = async (req, res) => {
  await Property.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
