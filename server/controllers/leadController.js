const Lead = require('../models/Lead');

// @desc    Get all leads with filtering, sorting, pagination
// @route   GET /api/leads
exports.getLeads = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status, source, sort } = req.query;

    // 1. Build Query Object
    const query = {};

    // Search (Name or Email) - Case insensitive regex
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by Status
    if (status && status !== 'All') {
      query.status = status;
    }

    // Filter by Source
    if (source && source !== 'All') {
      query.source = source;
    }

    // 2. Build Sort Object
    let sortOptions = { createdAt: -1 }; // Default: Newest first
    if (sort === 'oldest') {
      sortOptions = { createdAt: 1 };
    } else if (sort === 'name_asc') {
      sortOptions = { name: 1 };
    } else if (sort === 'name_desc') {
      sortOptions = { name: -1 };
    }

    // 3. Execute Query with Pagination
    const leads = await Lead.find(query)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // 4. Get Total Count (for frontend pagination numbers)
    const count = await Lead.countDocuments(query);

    res.json({
      leads,
      totalPages: Math.ceil(count / limit),
      currentPage: Number(page),
      totalLeads: count
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single lead details
// @route   GET /api/leads/:id
exports.getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json(lead);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard analytics
// @route   GET /api/leads/analytics
exports.getAnalytics = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();

    // Aggregation: Group by Status
    const statusDistribution = await Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    // Aggregation: Group by Source
    const sourceDistribution = await Lead.aggregate([
      { $group: { _id: "$source", count: { $sum: 1 } } }
    ]);

    res.json({
      totalLeads,
      statusDistribution,
      sourceDistribution
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};