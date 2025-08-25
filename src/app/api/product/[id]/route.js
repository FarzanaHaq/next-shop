import { NextResponse } from "next/server";
import { dbConnect } from "../../../../lib/mongo";
import { Product } from "../../../../model/product-model";

export const GET = async (request, { params }) => {
  const { id } = await params;
  await dbConnect();

  try {
    const product = await Product.findOne({
      _id: id,
    });
    return new NextResponse(JSON.stringify(product), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    return new NextResponse(
      JSON.stringify({
        message: "Error fetching products",
        error: err.message,
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
};
