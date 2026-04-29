import Product from "../model/productSchema.ts";

export const addProductRoutes = async (req: any, res: any) => {
  const data = req.body;
  try {
    await Product.create(data);
    return res.status(200).json({
      message: "SuccesssFully Created the Product",
      success: true,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: `Error Creating the Product ${error.message}`,
      success: false,
    });
  }
};

export const getProduct = async (req: any, res: any) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  try {
    const product = await Product.find()
      .skip((page - 1) * limit) // Skip documents for previous pages
      .limit(limit); // Limit the number of documents

    const totalProducts = await Product.countDocuments();

    return res.status(200).json({
      message: "SuccessFully Fetched the Products",
      success: true,
      page,
      limit,
      totalProducts,
      totalPages: Math.ceil(totalProducts / limit),
      product,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: `Error Fetching the Product ${error.message}`,
      success: false,
    });
  }
};

export const editProduct = async (req: any, res: any) => {
  const data = req.body;
  try {
    await Product.updateOne({ _id: data._id }, { $set: data });
    return res.status(200).json({
      message: "SuccesssFully Updated the Product",
      success: true,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: `Error Updating the Product ${error.message}`,
      success: false,
    });
  }
};
