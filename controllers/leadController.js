const Lead = require("../models/Lead");

exports.create = async (req, res) => {
  res.json(await Lead.create(req.body));
};

exports.getAll = async (req, res) => {
  res.json(await Lead.find().populate("propertyId"));
};
